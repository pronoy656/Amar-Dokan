import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { sendMail } from "@/lib/mail";
import { appUrl } from "@/lib/sslcommerz";

const bodySchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address."),
});

const TOKEN_TTL_MS = 60 * 60 * 1000; // 1 hour

/**
 * Starts a password reset. Always returns ok — whether or not the
 * email belongs to an account — so addresses cannot be probed.
 * The reset link is only emailed when the account exists.
 */
export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input." },
      { status: 400 }
    );
  }
  const email = parsed.data.email;

  const user = await db.user.findUnique({ where: { email } });
  if (user?.passwordHash) {
    const token = randomBytes(32).toString("hex");
    await db.verificationToken.deleteMany({ where: { identifier: email } });
    await db.verificationToken.create({
      data: {
        identifier: email,
        token,
        expires: new Date(Date.now() + TOKEN_TTL_MS),
      },
    });

    const resetLink = `${appUrl()}/reset-password?token=${token}`;
    const mail = await sendMail({
      to: email,
      subject: "Amar Dokan — পাসওয়ার্ড রিসেট করুন",
      text: `আপনার Amar Dokan অ্যাকাউন্টের পাসওয়ার্ড রিসেট করতে এই লিঙ্কে যান (১ ঘণ্টা বৈধ): ${resetLink}\n\nআপনি এই অনুরোধ না করে থাকলে লিঙ্কটি উপেক্ষা করুন — আপনার পাসওয়ার্ড বদলাবে না।`,
      html: `<p>আপনার Amar Dokan অ্যাকাউন্টের পাসওয়ার্ড রিসেট করতে নিচের লিঙ্কে যান (১ ঘণ্টা বৈধ):</p><p><a href="${resetLink}">${resetLink}</a></p><p>আপনি এই অনুরোধ না করে থাকলে লিঙ্কটি উপেক্ষা করুন — আপনার পাসওয়ার্ড বদলাবে না।</p>`,
    });
    if (!mail.ok) {
      // The token stays valid, but the user must know no mail went out.
      return NextResponse.json({ error: mail.error }, { status: 503 });
    }
  }

  return NextResponse.json({
    ok: true,
    message: "If an account exists for this email, a reset link has been sent.",
  });
}
