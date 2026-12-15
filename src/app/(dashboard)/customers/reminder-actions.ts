"use server";

import { db } from "@/lib/db";
import { getCurrentShop, getCurrentUserRole } from "@/lib/shop";
import { canSendReminders } from "@/lib/roles";
import { sendSms } from "@/lib/sms";
import { appUrl } from "@/lib/sslcommerz";
import { normalizePhone } from "@/lib/phone";
import { isRateLimited } from "@/lib/rate-limit";
import {
  buildDueReminderMessage,
  eligibleReminderRecipients,
  isProActive,
  isReminderOnCooldown,
  isValidBdMobile,
  MAX_BULK_REMINDERS,
  partitionByCooldown,
} from "@/lib/reminders";

/**
 * Pro due-recovery reminders (বাকি reminder).
 *
 * Only a shop with an ACTIVE Pro subscription can send — FREE and
 * expired-Pro shops get an upgrade message and nothing is sent.
 * Every attempt (single or bulk) is written to ReminderLog as SENT
 * or FAILED; a provider failure is recorded and reported in the
 * counts, never thrown at the owner as a crashed action.
 *
 * Rate limits (per shop, in-memory like the rest of rate-limit.ts):
 * single sends max 20/hour, bulk "সবাইকে পাঠান" max once per
 * 10 minutes, and one bulk run covers at most MAX_BULK_REMINDERS
 * (50) customers — the biggest বাকি first.
 */

export type ReminderResult = {
  error?: string;
  sent?: number;
  failed?: number;
  skipped?: number;
  skippedCooldown?: number;
  message?: string;
};

const OWNER_ONLY_ERROR =
  "শুধু shop owner বাকি reminder SMS পাঠাতে পারবেন, কারণ SMS-এর খরচ owner-এর।";

const PRO_REQUIRED_ERROR =
  "বাকি reminder পাঠানো Pro feature। Billing page থেকে Pro-তে upgrade করুন।";

type ReminderTarget = {
  id: string;
  name: string;
  phone: string | null;
  dueAmount: { toString(): string };
};

/** Portal payment link, or null when the app URL is not configured. */
function portalUrl(): string | null {
  try {
    return `${appUrl().replace(/\/+$/, "")}/portal`;
  } catch {
    return null;
  }
}

/**
 * Sends one reminder and logs the attempt. Returns true when the
 * provider accepted it. Never throws: SMS and log failures both
 * degrade to a FAILED row / a false return.
 */
async function sendOneReminder(
  shop: { id: string; name: string },
  customer: ReminderTarget,
  link: string
): Promise<boolean> {
  const message = buildDueReminderMessage({
    shopName: shop.name,
    customerName: customer.name,
    dueAmount: customer.dueAmount,
    portalUrl: link,
  });

  let sent = false;
  try {
    const result = await sendSms(normalizePhone(customer.phone ?? ""), message);
    sent = result.ok;
  } catch {
    sent = false;
  }

  try {
    await db.reminderLog.create({
      data: {
        shopId: shop.id,
        customerId: customer.id,
        channel: "SMS",
        status: sent ? "SENT" : "FAILED",
      },
    });
  } catch {
    // The SMS outcome above is still the truth we report; a failed
    // audit write must not turn a sent reminder into an error.
  }
  return sent;
}

function resultMessage(
  sent: number,
  failed: number,
  skipped: number,
  skippedCooldown: number
) {
  const parts = [`${sent}টি reminder পাঠানো হয়েছে`];
  if (failed > 0) parts.push(`${failed}টি পাঠানো যায়নি`);
  if (skipped > 0) parts.push(`${skipped}জন বাদ (সঠিক phone number নেই)`);
  if (skippedCooldown > 0)
    parts.push(`${skippedCooldown}জন বাদ (২৪ ঘণ্টার মধ্যে reminder পেয়েছেন)`);
  return `${parts.join(", ")}।`;
}

/** Last SENT reminder time per customer, for the 24h cooldown. */
async function lastSentAtByCustomer(
  shopId: string,
  customerIds: string[]
): Promise<Map<string, Date>> {
  if (customerIds.length === 0) return new Map();
  const logs = await db.reminderLog.findMany({
    where: { shopId, customerId: { in: customerIds }, status: "SENT" },
    orderBy: { sentAt: "desc" },
    select: { customerId: true, sentAt: true },
  });
  const map = new Map<string, Date>();
  for (const log of logs) {
    if (!map.has(log.customerId)) map.set(log.customerId, log.sentAt);
  }
  return map;
}

/** Reminder for one customer with outstanding বাকি. */
export async function sendDueReminder(
  customerId: string
): Promise<ReminderResult> {
  const shop = await getCurrentShop();
  if (!isProActive(shop)) {
    return { error: PRO_REQUIRED_ERROR };
  }
  if (!canSendReminders(await getCurrentUserRole())) {
    return { error: OWNER_ONLY_ERROR };
  }

  const customer = await db.customer.findFirst({
    where: { id: customerId, shopId: shop.id },
    select: { id: true, name: true, phone: true, dueAmount: true },
  });
  if (!customer) {
    return { error: "Customer not found." };
  }
  if (Number(customer.dueAmount) <= 0) {
    return { error: "এই customer-এর কোনো বাকি নেই।" };
  }
  if (!isValidBdMobile(customer.phone)) {
    return {
      error: "এই customer-এর সঠিক phone number নেই, reminder পাঠানো যাবে না।",
    };
  }

  const link = portalUrl();
  if (!link) {
    return {
      error: "App URL configure করা নেই, তাই payment link পাঠানো যাচ্ছে না।",
    };
  }

  const lastSent = await lastSentAtByCustomer(shop.id, [customer.id]);
  if (isReminderOnCooldown(lastSent.get(customer.id))) {
    return {
      sent: 0,
      failed: 0,
      skippedCooldown: 1,
      error:
        "এই customer ২৪ ঘণ্টার মধ্যে reminder পেয়েছেন। কাল আবার পাঠানো যাবে।",
    };
  }

  if (isRateLimited(`reminder-single:${shop.id}`, 20, 60 * 60_000)) {
    return {
      error: "এক ঘণ্টায় সর্বোচ্চ ২০টি reminder পাঠানো যাবে। পরে আবার চেষ্টা করুন।",
    };
  }

  const sent = await sendOneReminder(shop, customer, link);
  return sent
    ? { sent: 1, failed: 0, message: `${customer.name}-কে reminder পাঠানো হয়েছে।` }
    : {
        sent: 0,
        failed: 1,
        error: "SMS পাঠানো যায়নি। SMS provider configure করা আছে কিনা দেখুন।",
      };
}

/**
 * Reminder for every customer with বাকি, biggest due first, capped
 * at MAX_BULK_REMINDERS per run. Customers without a usable phone
 * are counted as skipped, not silently dropped.
 */
export async function sendAllDueReminders(): Promise<ReminderResult> {
  const shop = await getCurrentShop();
  if (!isProActive(shop)) {
    return { error: PRO_REQUIRED_ERROR };
  }
  if (!canSendReminders(await getCurrentUserRole())) {
    return { error: OWNER_ONLY_ERROR };
  }

  // Fetch past the cap so invalid-phone customers near the top do
  // not eat slots that reachable customers could have used.
  const candidates = await db.customer.findMany({
    where: { shopId: shop.id, dueAmount: { gt: 0 } },
    orderBy: { dueAmount: "desc" },
    take: MAX_BULK_REMINDERS * 4,
    select: { id: true, name: true, phone: true, dueAmount: true },
  });
  const eligible = eligibleReminderRecipients(candidates);
  const skipped = candidates.filter(
    (customer) => !isValidBdMobile(customer.phone)
  ).length;
  // 24h per-customer cooldown: nobody gets nagged twice in a day.
  const { sendable: recipients, onCooldown } = partitionByCooldown(
    eligible,
    await lastSentAtByCustomer(
      shop.id,
      eligible.map((customer) => customer.id)
    )
  );
  const skippedCooldown = onCooldown.length;

  if (recipients.length === 0) {
    return {
      sent: 0,
      failed: 0,
      skipped,
      skippedCooldown,
      message:
        skippedCooldown > 0
          ? "সবাই ২৪ ঘণ্টার মধ্যে reminder পেয়েছেন, এখন আর পাঠানো যাবে না।"
          : skipped > 0
            ? "বাকি আছে এমন কারো সঠিক phone number নেই, reminder পাঠানো যায়নি।"
            : "বাকি আছে এমন কোনো customer নেই।",
    };
  }

  const link = portalUrl();
  if (!link) {
    return {
      error: "App URL configure করা নেই, তাই payment link পাঠানো যাচ্ছে না।",
    };
  }

  if (isRateLimited(`reminder-bulk:${shop.id}`, 1, 10 * 60_000)) {
    return {
      error: "সবাইকে reminder ১০ মিনিটে একবারই পাঠানো যাবে। পরে আবার চেষ্টা করুন।",
    };
  }

  // Small parallel batches: 50 sequential provider calls would crawl,
  // 50 at once could trip the provider's own limits.
  let sent = 0;
  let failed = 0;
  const batchSize = 5;
  for (let i = 0; i < recipients.length; i += batchSize) {
    const batch = recipients.slice(i, i + batchSize);
    const outcomes = await Promise.all(
      batch.map((customer) => sendOneReminder(shop, customer, link))
    );
    sent += outcomes.filter(Boolean).length;
    failed += outcomes.filter((ok) => !ok).length;
  }

  return {
    sent,
    failed,
    skipped,
    skippedCooldown,
    message: resultMessage(sent, failed, skipped, skippedCooldown),
  };
}
