import { toPaisa } from "./money";
import { normalizePhone } from "./phone";

/**
 * Pure logic for Pro due-recovery reminders (বাকি reminder).
 *
 * Kept free of database / SMS / env access so the Pro gate, the
 * recipient filter and the message text can be unit-tested without
 * a shop row or a provider. The server action in
 * src/app/(dashboard)/customers/reminder-actions.ts does the I/O.
 */

/** Bulk send cap: at most this many customers per "সবাইকে পাঠান" run. */
export const MAX_BULK_REMINDERS = 50;

/**
 * Per-customer cooldown: the same customer cannot receive another
 * due reminder within 24 hours of the last SENT one. Repeated SMS
 * annoys the customer and burns the owner's SMS balance; a FAILED
 * attempt does not start the cooldown (nothing reached them).
 */
export const REMINDER_COOLDOWN_MS = 24 * 60 * 60_000;

export function isReminderOnCooldown(
  lastSentAt: Date | null | undefined,
  now: Date = new Date()
): boolean {
  if (!lastSentAt) return false;
  return now.getTime() - lastSentAt.getTime() < REMINDER_COOLDOWN_MS;
}

/**
 * Splits recipients into sendable vs on-cooldown, given each
 * customer's last SENT reminder time (missing = never sent).
 */
export function partitionByCooldown<T extends { id: string }>(
  recipients: T[],
  lastSentAtByCustomerId: ReadonlyMap<string, Date>,
  now: Date = new Date()
): { sendable: T[]; onCooldown: T[] } {
  const sendable: T[] = [];
  const onCooldown: T[] = [];
  for (const recipient of recipients) {
    if (isReminderOnCooldown(lastSentAtByCustomerId.get(recipient.id), now)) {
      onCooldown.push(recipient);
    } else {
      sendable.push(recipient);
    }
  }
  return { sendable, onCooldown };
}

/**
 * True only while a shop's Pro subscription is actually running:
 * plan is PRO (PRO_PLAN.id in src/lib/payments.ts) AND the paid
 * period has not ended. An expired Pro shop is treated as FREE —
 * the plan string alone is never enough.
 */
export function isProActive(
  shop: { plan: string; subscriptionEndsAt: Date | null },
  now: Date = new Date()
): boolean {
  return (
    shop.plan === "PRO" &&
    shop.subscriptionEndsAt !== null &&
    shop.subscriptionEndsAt > now
  );
}

/**
 * A Bangladeshi mobile number we can actually SMS: canonical
 * 01[3-9]xxxxxxxx form after normalization (+880 / 880 prefixes
 * and separators are folded by normalizePhone first).
 */
export function isValidBdMobile(phone: string | null | undefined): boolean {
  if (!phone) return false;
  return /^01[3-9]\d{8}$/.test(normalizePhone(phone));
}

/** ৳ amount for the SMS: whole taka grouped, paisa shown when present. */
export function formatTaka(
  amount: number | string | { toString(): string }
): string {
  const paisa = toPaisa(amount);
  // Sign first, then format the magnitude: truncating a negative
  // sub-taka amount (-50 paisa) gives -0 taka and would silently
  // drop the minus, printing ৳0.50 for a -৳0.50 balance.
  const sign = paisa < 0 ? "-" : "";
  const magnitude = Math.abs(paisa);
  const taka = Math.trunc(magnitude / 100);
  const rest = magnitude % 100;
  const grouped = taka.toLocaleString("en-IN");
  return rest === 0
    ? `${sign}৳${grouped}`
    : `${sign}৳${grouped}.${String(rest).padStart(2, "0")}`;
}

export type DueReminderInput = {
  shopName: string;
  customerName: string;
  dueAmount: number | string | { toString(): string };
  /** Full customer-portal URL, e.g. https://example.com/portal */
  portalUrl: string;
};

/**
 * The Bangla SMS a customer receives: who is asking, how much বাকি
 * is outstanding, and the portal link where they can pay online.
 * Kept short — Bangla SMS is billed per segment.
 */
export function buildDueReminderMessage(input: DueReminderInput): string {
  const portalUrl = input.portalUrl.replace(/\/+$/, "");
  return (
    `আসসালামু আলাইকুম ${input.customerName}, ` +
    `${input.shopName}-এ আপনার বাকি আছে ${formatTaka(input.dueAmount)}। ` +
    `অনলাইনে পরিশোধ করতে এই লিংকে যান: ${portalUrl} — ধন্যবাদ।`
  );
}

export type ReminderCandidate = {
  id: string;
  name: string;
  phone: string | null;
  dueAmount: number | string | { toString(): string };
};

/**
 * Who actually gets a reminder from a candidate list: only customers
 * who still owe money AND have an SMS-able phone, capped at `cap`
 * (the bulk limit) so one run can never blast the whole ledger.
 * Input order is preserved — callers sort by due desc so the
 * biggest বাকি are reminded first when the cap bites.
 */
export function eligibleReminderRecipients<T extends ReminderCandidate>(
  candidates: T[],
  cap: number = MAX_BULK_REMINDERS
): T[] {
  return candidates
    .filter(
      (customer) =>
        toPaisa(customer.dueAmount) > 0 && isValidBdMobile(customer.phone)
    )
    .slice(0, cap);
}
