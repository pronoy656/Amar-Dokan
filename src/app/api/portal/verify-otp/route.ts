import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import { normalizePhone } from "@/lib/phone";
import { OTP_MAX_ATTEMPTS, trustDevice } from "@/lib/portal-otp";
import { clientIp, isPortalRateLimited } from "@/lib/portal-rate-limit";

const bodySchema = z.object({
  phone: z.string().trim().min(1),
  code: z.string().trim().length(6, "Enter the 6-digit code."),
});

/**
 * Verifies the OTP for a phone number. On success the code is marked
 * used (it can never be replayed) and this browser is trusted for
 * 30 days via a signed httpOnly cookie — the next visit shows the
 * dues without another OTP.
 */
export async function POST(request: Request) {
  const ip = clientIp(request);
  if (isPortalRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input." },
      { status: 400 }
    );
  }
  const phone = normalizePhone(parsed.data.phone);
  const { code } = parsed.data;

  const otp = await db.portalOtp.findFirst({
    where: { phone, usedAt: null },
    orderBy: { createdAt: "desc" },
  });
  if (!otp) {
    return NextResponse.json(
      { error: "No valid code for this number. Request a new OTP." },
      { status: 400 }
    );
  }
  if (otp.expiresAt.getTime() < Date.now()) {
    await db.portalOtp.delete({ where: { id: otp.id } });
    return NextResponse.json(
      { error: "The code has expired. Request a new OTP." },
      { status: 400 }
    );
  }
  if (otp.attempts >= OTP_MAX_ATTEMPTS) {
    await db.portalOtp.delete({ where: { id: otp.id } });
    return NextResponse.json(
      { error: "Too many wrong attempts. Request a new OTP." },
      { status: 400 }
    );
  }

  const match = await bcrypt.compare(code, otp.codeHash);
  if (!match) {
    await db.portalOtp.update({
      where: { id: otp.id },
      data: { attempts: { increment: 1 } },
    });
    return NextResponse.json(
      { error: "Wrong code. Please try again." },
      { status: 400 }
    );
  }

  await db.portalOtp.update({
    where: { id: otp.id },
    data: { usedAt: new Date() },
  });
  await trustDevice(phone);

  return NextResponse.json({ ok: true });
}
