import { randomBytes } from "node:crypto";
import { db } from "@/lib/db";
import { fromPaisa, toPaisa } from "@/lib/money";
import { withTxRetry } from "@/lib/tx-retry";
import { validatePayment } from "@/lib/sslcommerz";
import { settleInvoicesOldestFirst } from "@/lib/due-settlement";

export const PRO_PLAN = {
  id: "PRO",
  name: "Pro",
  priceBdt: 499,
  durationDays: 30,
} as const;

/**
 * Marks a payment as PAID after gateway validation and applies its
 * effects exactly once (safe to call from both the browser callback
 * and the IPN webhook — whichever arrives second is a no-op).
 */
export async function confirmPayment(
  tranId: string,
  valId: string
): Promise<{ ok: boolean; type?: string }> {
  const payment = await db.payment.findUnique({ where: { tranId } });
  if (!payment) return { ok: false };
  if (payment.status === "PAID") return { ok: true, type: payment.type };

  const validation = await validatePayment(valId);
  if (!validation.valid || validation.tranId !== tranId) {
    return { ok: false };
  }
  if (
    validation.amount !== undefined &&
    Math.abs(validation.amount - Number(payment.amount)) > 0.01
  ) {
    return { ok: false };
  }

  // Serializable + retry: the subscription extension and the due
  // settlement below are read-modify-write, and a concurrent
  // confirmation/collection must not lose one of the updates.
  await withTxRetry(() =>
    db.$transaction(
      async (tx) => {
        // Claim the payment exactly once. FAILED/CANCELLED payments
        // are claimable too: the browser fail/cancel callback is
        // unauthenticated and can land before the IPN for a payment
        // the gateway actually took — gateway validation above is
        // the truth, so a validated payment must still be applied
        // instead of being silently dropped as "already handled".
        const updated = await tx.payment.updateMany({
          where: { id: payment.id, status: { not: "PAID" } },
          data: { status: "PAID", valId },
        });
        if (updated.count === 0) return; // already confirmed by the other channel

        if (payment.type === "SUBSCRIPTION") {
          const shop = await tx.shop.findUnique({
            where: { id: payment.shopId },
          });
          const now = new Date();
          const base =
            shop?.subscriptionEndsAt && shop.subscriptionEndsAt > now
              ? shop.subscriptionEndsAt
              : now;
          const endsAt = new Date(base);
          endsAt.setDate(endsAt.getDate() + PRO_PLAN.durationDays);
          await tx.shop.update({
            where: { id: payment.shopId },
            data: { plan: PRO_PLAN.id, subscriptionEndsAt: endsAt },
          });
        }

        if (payment.type === "DUE_PAYMENT" && payment.customerId) {
          // Settle oldest unpaid invoices first (pure math in
          // src/lib/due-settlement.ts; the DB writes stay in this txn).
          const openInvoices = await tx.invoice.findMany({
            where: {
              shopId: payment.shopId,
              customerId: payment.customerId,
              status: { in: ["DUE", "PARTIAL"] },
            },
            orderBy: { createdAt: "asc" },
          });
          const { settled } = settleInvoicesOldestFirst(
            openInvoices.map((invoice) => ({
              id: invoice.id,
              total: Number(invoice.total),
              paidAmount: Number(invoice.paidAmount),
              createdAt: invoice.createdAt,
            })),
            Number(payment.amount)
          );
          for (const row of settled) {
            await tx.invoice.update({
              where: { id: row.id },
              data: { paidAmount: row.newPaid, status: row.status },
            });
          }

          const customer = await tx.customer.findFirst({
            where: { id: payment.customerId, shopId: payment.shopId },
          });
          if (customer) {
            await tx.customer.update({
              where: { id: customer.id },
              data: {
                dueAmount: fromPaisa(
                  Math.max(
                    0,
                    toPaisa(customer.dueAmount) - toPaisa(payment.amount)
                  )
                ),
              },
            });
          }
        }
      },
      { isolationLevel: "Serializable" }
    )
  );

  return { ok: true, type: payment.type };
}

export async function markPaymentFailed(
  tranId: string,
  status: "FAILED" | "CANCELLED"
) {
  await db.payment.updateMany({
    where: { tranId, status: "PENDING" },
    data: { status },
  });
}

export function newTranId(prefix: string) {
  // Crypto-random suffix: tranIds appear in unauthenticated
  // callback/IPN requests, so they must not be guessable from the
  // timestamp (Math.random's 6 base36 chars were too weak).
  return `${prefix}-${Date.now()}-${randomBytes(8).toString("hex").toUpperCase()}`;
}
