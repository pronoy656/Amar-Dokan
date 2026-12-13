import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import { clientIp, isRateLimited } from "@/lib/rate-limit";
import { hashInviteToken, inviteStatus } from "@/lib/staff-invite";

const acceptSchema = z.object({
  token: z.string().trim().min(1, "Invite link is missing its token.").max(200),
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  password: z.string().min(6, "Password must be at least 6 characters.").max(128),
});

/**
 * Accepts a staff invite: validates the token (hash, expiry, not
 * already accepted), then creates the STAFF user bound to the
 * inviting shop and marks the invite accepted — in one transaction,
 * so an invite can never be spent twice or leave a half-made user.
 */
export async function POST(request: Request) {
  // 10 attempts per IP per 15 minutes, same as register.
  if (isRateLimited(`accept-invite:${clientIp(request)}`)) {
    return NextResponse.json(
      { error: "Too many attempts. Please try again in 15 minutes." },
      { status: 429, headers: { "Retry-After": "900" } }
    );
  }

  const parsed = acceptSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input." },
      { status: 400 }
    );
  }
  const { token, name, password } = parsed.data;

  const invite = await db.staffInvite.findUnique({
    where: { tokenHash: hashInviteToken(token) },
    select: {
      id: true,
      shopId: true,
      email: true,
      role: true,
      expiresAt: true,
      acceptedAt: true,
    },
  });
  if (!invite) {
    return NextResponse.json(
      { error: "এই invite link-টি সঠিক নয়। Owner-এর কাছে নতুন invite চান।" },
      { status: 400 }
    );
  }

  const status = inviteStatus(invite);
  if (status === "accepted") {
    return NextResponse.json(
      { error: "এই invite ইতিমধ্যে ব্যবহার করা হয়েছে। লগইন করুন।" },
      { status: 409 }
    );
  }
  if (status === "expired") {
    return NextResponse.json(
      { error: "এই invite-এর মেয়াদ শেষ। Owner-এর কাছে নতুন invite চান।" },
      { status: 410 }
    );
  }

  const existingUser = await db.user.findUnique({
    where: { email: invite.email },
    select: { id: true },
  });
  if (existingUser) {
    return NextResponse.json(
      {
        error:
          "এই email দিয়ে ইতিমধ্যে account আছে, তাই invite accept করা যাবে না। লগইন করুন অথবা owner-কে অন্য email-এ invite করতে বলুন।",
      },
      { status: 409 }
    );
  }

  const passwordHash = await bcrypt.hash(password, 12);

  try {
    await db.$transaction(async (tx) => {
      // Claim the invite first: the acceptedAt guard makes a parallel
      // accept of the same link fail instead of creating two users.
      const claimed = await tx.staffInvite.updateMany({
        where: { id: invite.id, acceptedAt: null },
        data: { acceptedAt: new Date() },
      });
      if (claimed.count === 0) {
        throw new Error("INVITE_ALREADY_ACCEPTED");
      }

      await tx.user.create({
        data: {
          name,
          email: invite.email,
          passwordHash,
          // Always STAFF, whatever the invite row says: invites
          // must never be a path to an OWNER account.
          role: "STAFF",
          staffOfShopId: invite.shopId,
          emailVerified: new Date(),
        },
      });
    });
  } catch (error) {
    if (error instanceof Error && error.message === "INVITE_ALREADY_ACCEPTED") {
      return NextResponse.json(
        { error: "এই invite ইতিমধ্যে ব্যবহার করা হয়েছে। লগইন করুন।" },
        { status: 409 }
      );
    }
    // A parallel register for the same email raced us — the unique
    // constraint is the backstop, answer 409 instead of a 500. The
    // transaction rolled back, so the invite is unspent.
    if (
      typeof error === "object" &&
      error !== null &&
      (error as { code?: string }).code === "P2002"
    ) {
      return NextResponse.json(
        { error: "এই email দিয়ে account আছে। লগইন করুন।" },
        { status: 409 }
      );
    }
    throw error;
  }

  return NextResponse.json({ ok: true, email: invite.email }, { status: 201 });
}
