import { createHash } from "node:crypto";

/**
 * Staff invite tokens. The raw token is emailed in the accept link;
 * only its sha256 hash is stored (StaffInvite.tokenHash), so the
 * database alone can never be used to join a shop. Lookup is by hash,
 * which is why a fast hash is fine here — the token itself is 32
 * random bytes, not a guessable password.
 */

export const STAFF_INVITE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export function hashInviteToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function inviteExpiry(from: Date = new Date()): Date {
  return new Date(from.getTime() + STAFF_INVITE_TTL_MS);
}

export type InviteStatus = "usable" | "accepted" | "expired";

/** An invite can be accepted once, before it expires. */
export function inviteStatus(
  invite: { expiresAt: Date; acceptedAt: Date | null },
  now: Date = new Date()
): InviteStatus {
  if (invite.acceptedAt) return "accepted";
  if (invite.expiresAt.getTime() <= now.getTime()) return "expired";
  return "usable";
}
