import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { sendMail } from "@/lib/mail";
import {
  buildNightlyReport,
  formatNightlyReport,
} from "@/lib/nightly-report";
import { isProActive } from "@/lib/reminders";
import { isWhatsAppConfigured, sendWhatsApp } from "@/lib/whatsapp";

/**
 * POST /api/cron/nightly-report — the owner nightly report (Pro).
 *
 * A scheduler must call this once a night (e.g. 23:00 Asia/Dhaka)
 * with the shared secret:
 *
 *   POST /api/cron/nightly-report
 *   Authorization: Bearer <CRON_SECRET>
 *
 * (cron-job.org, GitHub Actions, or any scheduler that can send a
 * POST with a header. Note Vercel Cron only sends GET, so it cannot
 * call this route as-is.)
 *
 * For every shop whose Pro subscription is actually running, today's
 * report is emailed to the owner, and also sent on WhatsApp when a
 * provider is configured and the shop has a phone number. One shop's
 * failure is logged and counted, never stops the others. Returns
 * { shops, sent, failed }: a shop counts as sent only when every
 * attempted channel delivered.
 *
 * The endpoint is never open: without CRON_SECRET set it answers
 * 503, and a missing or wrong secret answers 401.
 */

function secretMatches(request: Request, expected: string): boolean {
  const header = request.headers.get("authorization") ?? "";
  const provided = header.startsWith("Bearer ")
    ? header.slice("Bearer ".length)
    : "";
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  // timingSafeEqual needs equal lengths; the length itself is not
  // secret, so checking it first leaks nothing useful.
  return a.length === b.length && timingSafeEqual(a, b);
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export async function POST(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    // Never run unauthenticated — a missing secret is a deployment
    // mistake to surface, not a reason to open the endpoint.
    console.error(
      "[nightly-report] CRON_SECRET is not set; refusing to run."
    );
    return NextResponse.json(
      { error: "Nightly report cron is not configured." },
      { status: 503 }
    );
  }
  if (!secretMatches(request, cronSecret)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const now = new Date();
  const candidates = await db.shop.findMany({
    where: { plan: "PRO", subscriptionEndsAt: { gt: now } },
    select: {
      id: true,
      name: true,
      phone: true,
      plan: true,
      subscriptionEndsAt: true,
      owner: { select: { email: true } },
    },
  });
  // The query already narrows to running Pro shops; isProActive is
  // the single source of truth for the gate, so check with it too.
  const shops = candidates.filter((shop) => isProActive(shop, now));
  const whatsappConfigured = isWhatsAppConfigured();

  let sent = 0;
  let failed = 0;

  for (const shop of shops) {
    try {
      const message = formatNightlyReport(
        await buildNightlyReport(shop.id, now)
      );

      const mail = await sendMail({
        to: shop.owner.email,
        subject: `${shop.name} — আজকের report`,
        text: message,
        html: `<pre style="font-family: sans-serif; white-space: pre-wrap;">${escapeHtml(message)}</pre>`,
      });
      if (!mail.ok) {
        console.error(
          `[nightly-report] shop ${shop.id} (${shop.name}): email failed — ${mail.error}`
        );
      }

      let whatsappOk = true;
      if (whatsappConfigured && shop.phone) {
        const whatsapp = await sendWhatsApp(shop.phone, message);
        whatsappOk = whatsapp.ok;
        if (!whatsapp.ok) {
          console.error(
            `[nightly-report] shop ${shop.id} (${shop.name}): WhatsApp failed — ${whatsapp.error}`
          );
        }
      } else if (whatsappConfigured) {
        console.log(
          `[nightly-report] shop ${shop.id} (${shop.name}): WhatsApp skipped, no shop phone.`
        );
      }

      if (mail.ok && whatsappOk) {
        sent += 1;
        console.log(
          `[nightly-report] shop ${shop.id} (${shop.name}): sent${
            whatsappConfigured && shop.phone ? " (email + WhatsApp)" : " (email)"
          }.`
        );
      } else {
        failed += 1;
      }
    } catch (error) {
      failed += 1;
      console.error(
        `[nightly-report] shop ${shop.id} (${shop.name}): failed — ${
          error instanceof Error ? error.message : "unknown error"
        }`
      );
    }
  }

  return NextResponse.json({ shops: shops.length, sent, failed });
}
