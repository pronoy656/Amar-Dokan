"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { sendMail } from "@/lib/mail";
import { isRateLimited } from "@/lib/rate-limit";
import { canInviteStaff } from "@/lib/roles";
import { getCurrentShop, getCurrentUserRole } from "@/lib/shop";
import { appUrl } from "@/lib/sslcommerz";
import { hashInviteToken, inviteExpiry } from "@/lib/staff-invite";

const inviteSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email("Enter a valid email address.")),
  // Invites are for staff only — a shop has exactly one owner, so an
  // "OWNER invite" can never be honoured.
  role: z.literal("STAFF"),
});

export type InviteFormState = { error?: string; success?: boolean };

/** Shop names are owner-typed text — never raw HTML in an email. */
function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/**
 * Owner invites a staff member by email. Creates a 7-day invite
 * (only the token hash is stored) and emails the accept link. In
 * development without SMTP the link is printed to the server console
 * by sendMail; in production a failed send removes the invite and
 * tells the owner — nobody is told an email went out when it did not.
 */
export async function inviteStaff(
  _prevState: InviteFormState,
  formData: FormData
): Promise<InviteFormState> {
  const shop = await getCurrentShop();
  const role = await getCurrentUserRole();
  if (!canInviteStaff(role)) {
    return { error: "শুধু shop owner staff invite করতে পারবেন।" };
  }

  // Invite emails go out under the shop's name: cap them so a
  // compromised owner account cannot blast arbitrary inboxes.
  if (isRateLimited(`staff-invite:${shop.id}`, 10, 60 * 60_000)) {
    return {
      error: "এক ঘণ্টায় সর্বোচ্চ ১০টি invite পাঠানো যাবে। পরে আবার চেষ্টা করুন।",
    };
  }

  const parsed = inviteSchema.safeParse({
    email: formData.get("email"),
    role: formData.get("role") || "STAFF",
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }
  const { email } = parsed.data;

  const existingUser = await db.user.findUnique({
    where: { email },
    select: { id: true },
  });
  if (existingUser) {
    return {
      error:
        "এই email দিয়ে ইতিমধ্যে account আছে। Staff-এর জন্য অন্য email ব্যবহার করুন।",
    };
  }

  // Re-inviting the same email replaces the old pending invite, so
  // only the newest link works.
  await db.staffInvite.deleteMany({
    where: { shopId: shop.id, email, acceptedAt: null },
  });

  const token = randomBytes(32).toString("hex");
  const invite = await db.staffInvite.create({
    data: {
      shopId: shop.id,
      email,
      tokenHash: hashInviteToken(token),
      role: "STAFF",
      expiresAt: inviteExpiry(),
    },
    select: { id: true },
  });

  const acceptLink = `${appUrl()}/accept-invite?token=${token}`;
  const mail = await sendMail({
    to: email,
    subject: `Amar Dokan — ${shop.name}-এ staff হিসেবে যোগ দিন`,
    text: `আপনাকে ${shop.name} দোকানে staff হিসেবে Amar Dokan-এ যোগ দিতে invite করা হয়েছে।\n\nনিচের লিঙ্কে গিয়ে নাম আর password দিয়ে account তৈরি করুন (৭ দিন বৈধ): ${acceptLink}\n\nআপনি এই invite আশা না করে থাকলে লিঙ্কটি উপেক্ষা করুন।`,
    html: `<p>আপনাকে <strong>${escapeHtml(shop.name)}</strong> দোকানে staff হিসেবে Amar Dokan-এ যোগ দিতে invite করা হয়েছে।</p><p>নিচের লিঙ্কে গিয়ে নাম আর password দিয়ে account তৈরি করুন (৭ দিন বৈধ):</p><p><a href="${acceptLink}">${acceptLink}</a></p><p>আপনি এই invite আশা না করে থাকলে লিঙ্কটি উপেক্ষা করুন।</p>`,
  });
  if (!mail.ok) {
    await db.staffInvite.delete({ where: { id: invite.id } });
    return { error: mail.error };
  }

  revalidatePath("/admin");
  return { success: true };
}

export type StaffManageResult = { error?: string; success?: boolean };

/**
 * Owner removes a staff member. The staff account is deleted (not
 * just unlinked): an unlinked staff user would be stuck — no shop
 * to open, and their email would block any future re-invite.
 * Deleting frees the email, so the owner can invite them again
 * later if needed. Shop-scoped: only staff of THIS shop, and the
 * owner themself can never match (owner has no staffOfShopId).
 */
export async function removeStaff(
  userId: string
): Promise<StaffManageResult> {
  const shop = await getCurrentShop();
  const role = await getCurrentUserRole();
  if (!canInviteStaff(role)) {
    return { error: "শুধু shop owner staff remove করতে পারবেন।" };
  }

  const removed = await db.user.deleteMany({
    where: { id: userId, staffOfShopId: shop.id, role: "STAFF" },
  });
  if (removed.count === 0) {
    return { error: "Staff member not found." };
  }

  revalidatePath("/admin");
  return { success: true };
}

/**
 * Owner revokes a pending invite: the accept link dies at once
 * instead of staying valid for the rest of its 7 days.
 */
export async function revokeStaffInvite(
  inviteId: string
): Promise<StaffManageResult> {
  const shop = await getCurrentShop();
  const role = await getCurrentUserRole();
  if (!canInviteStaff(role)) {
    return { error: "শুধু shop owner invite revoke করতে পারবেন।" };
  }

  const revoked = await db.staffInvite.deleteMany({
    where: { id: inviteId, shopId: shop.id, acceptedAt: null },
  });
  if (revoked.count === 0) {
    return { error: "Invite not found." };
  }

  revalidatePath("/admin");
  return { success: true };
}
