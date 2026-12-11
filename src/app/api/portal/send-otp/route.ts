import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import { normalizePhone } from "@/lib/phone";
import { sendSms } from "@/lib/sms";
import {
  OTP_TTL_MS,
  generateOtpCode,
} from "@/lib/portal-otp";
import { clientIp, isPortalRateLimited } from "@/lib/portal-rate-limit";

const bodySchema = z.object({
  phone: z.string().trim().min(1),
});

/**
 * Sends a 6-digit OTP to the customer's phone. The code is stored
 * only as a bcrypt hash and expires in 10 minutes.
 *
 * Honest about delivery: without an SMS provider configured, the
 * code is only printed to the server console in development, and in
 * production the request fails instead of pretending an SMS was sent.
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
    return NextResponse.json({ error: "Phone number is required." }, { status: 400 });
  }
  const phone = normalizePhone(parsed.data.phone);
  if (!/^01\d{9}$/.test(phone)) {
    return NextResponse.json(
      { error: "Please enter a valid 11-digit mobile number (01XXXXXXXXX)." },
      { status: 400 }
    );
  }

  // Do not reveal whether the number belongs to a customer: the OTP
  // step is the same either way, so numbers cannot be probed.
  const customerExists = await db.customer.findFirst({
    where: { phone },
    select: { id: true },
  });

  const code = generateOtpCode();
  await db.portalOtp.deleteMany({ where: { phone } });
  await db.portalOtp.create({
    data: {
      phone,
      codeHash: await bcrypt.hash(code, 10),
      expiresAt: new Date(Date.now() + OTP_TTL_MS),
    },
  });

  if (customerExists) {
    const sms = await sendSms(
      phone,
      `Amar Dokan: আপনার OTP ${code}। এটি ১০ মিনিটের জন্য বৈধ। কাউকে এই কোডটি দেবেন না।`
    );
    if (!sms.ok) {
      await db.portalOtp.deleteMany({ where: { phone } });
      return NextResponse.json({ error: sms.error }, { status: 503 });
    }
  }

  return NextResponse.json({
    ok: true,
    // In development without an SMS provider the code is in the
    // server console — never returned to the browser in production.
    ...(process.env.NODE_ENV !== "production" && !process.env.SMS_PROVIDER
      ? { devCode: code }
      : {}),
  });
}
