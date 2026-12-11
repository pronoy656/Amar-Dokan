import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";

const bodySchema = z.object({
  token: z.string().trim().min(1, "Reset link is missing or invalid."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long."),
});

/**
 * Completes a password reset: validates the token, sets the new
 * (bcrypt-hashed) password, and deletes the token so the link can
 * never be used twice.
 */
export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input." },
      { status: 400 }
    );
  }
  const { token, password } = parsed.data;

  const record = await db.verificationToken.findUnique({
    where: { token },
  });
  if (!record || record.expires.getTime() < Date.now()) {
    if (record) {
      await db.verificationToken.delete({ where: { token } });
    }
    return NextResponse.json(
      { error: "This reset link is invalid or has expired. Request a new one." },
      { status: 400 }
    );
  }

  const user = await db.user.findUnique({
    where: { email: record.identifier },
  });
  if (!user) {
    await db.verificationToken.delete({ where: { token } });
    return NextResponse.json(
      { error: "This reset link is invalid or has expired. Request a new one." },
      { status: 400 }
    );
  }

  await db.$transaction([
    db.user.update({
      where: { id: user.id },
      data: { passwordHash: await bcrypt.hash(password, 12) },
    }),
    db.verificationToken.delete({ where: { token } }),
  ]);

  return NextResponse.json({ ok: true });
}
