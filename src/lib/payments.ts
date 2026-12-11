import { db } from "@/lib/db";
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

  await db.$transaction(async (tx) => {
    const updated = await tx.payment.updateMany({
      where: { id: payment.id, status: "PENDING" },
      data: { status: "PAID", valId },
    });
    if (updated.count === 0) return; // already confirmed by the other channel

    if (payment.type === "SUBSCRIPTION") {
      const shop = await tx.shop.findUnique({ where: { id: payment.shopId } });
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

      const customer = await tx.customer.findUnique({
        where: { id: payment.customerId },
      });
      if (customer) {
        await tx.customer.update({
          where: { id: customer.id },
          data: {
            dueAmount: Math.max(
              0,
              Number(customer.dueAmount) - Number(payment.amount)
            ),
          },
        });
      }
    }
  });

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
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}
