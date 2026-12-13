"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentShop } from "@/lib/shop";
import { applyInvoicePayment } from "@/lib/invoice-payment";
import { fromPaisa, toPaisa } from "@/lib/money";
import { withTxRetry } from "@/lib/tx-retry";
import {
  applyReturn,
  remainingReturnable,
  returnAmountPaisa,
} from "@/lib/returns";

export type InvoicePaymentState = { error?: string; success?: boolean };

/**
 * Records a payment against an invoice: increases paidAmount,
 * updates the status, and reduces the customer's due (বাকি) balance
 * by the same amount. Amounts are rounded to the paisa and clamped
 * to what is still owed, so an invoice can never be overpaid.
 */
export async function recordInvoicePayment(
  invoiceId: string,
  _prevState: InvoicePaymentState,
  formData: FormData
): Promise<InvoicePaymentState> {
  const shop = await getCurrentShop();

  const amount = z.coerce
    .number()
    .positive("Enter an amount greater than zero.")
    .safeParse(formData.get("amount"));
  if (!amount.success) {
    return { error: amount.error.issues[0]?.message ?? "Invalid amount." };
  }

  // Serializable + retry: reading the invoice inside a default
  // ReadCommitted transaction does not lock the row, so two
  // payments at the same moment could both read the same
  // paidAmount and one would overwrite the other (cash taken,
  // never recorded). Serializable aborts one of them; the retry
  // then sees the fresh paidAmount and clamps correctly.
  const amountPaisa = toPaisa(amount.data);
  const result = await withTxRetry(() =>
    db.$transaction(
      async (tx) => {
        const invoice = await tx.invoice.findFirst({
          where: { id: invoiceId, shopId: shop.id },
        });
        if (!invoice) {
          return { error: "Invoice not found." } as const;
        }

        const outcome = applyInvoicePayment({
          totalPaisa: toPaisa(invoice.total),
          paidPaisa: toPaisa(invoice.paidAmount),
          amountPaisa,
        });
        if (!outcome) {
          return {
            error:
              amountPaisa <= 0
                ? "Enter an amount greater than zero."
                : "This invoice is already fully paid.",
          } as const;
        }

        await tx.invoice.update({
          where: { id: invoice.id },
          data: {
            paidAmount: fromPaisa(outcome.newPaidPaisa),
            status: outcome.status,
          },
        });

        if (invoice.customerId) {
          const customer = await tx.customer.findFirst({
            where: { id: invoice.customerId, shopId: shop.id },
          });
          if (customer) {
            await tx.customer.update({
              where: { id: customer.id },
              data: {
                dueAmount: fromPaisa(
                  Math.max(
                    0,
                    toPaisa(customer.dueAmount) - outcome.dueReductionPaisa
                  )
                ),
              },
            });
          }
        }

        return { success: true } as const;
      },
      { isolationLevel: "Serializable" }
    )
  );

  if ("error" in result) {
    return result;
  }

  revalidatePath("/invoices");
  revalidatePath("/customers");
  revalidatePath("/dashboard");
  return { success: true };
}

export type InvoiceReturnState = { error?: string; success?: boolean };

const returnSchema = z.object({
  quantity: z.coerce
    .number()
    .int("Quantity must be a whole number.")
    .positive("Enter a quantity greater than zero."),
  reason: z
    .string()
    .trim()
    .max(200, "Reason is too long.")
    .optional()
    .transform((value) => (value ? value : undefined)),
});

/**
 * Returns (ফেরত) some quantity of one product from an invoice, in one
 * transaction: stock goes back up, the invoice total shrinks by the
 * return amount (unit price from the invoice item in the DB, never
 * the client), paidAmount is clamped to the new total, the status is
 * recomputed, and the customer's due (বাকি) drops by the unpaid
 * portion of the return. A SaleReturn row records the event.
 *
 * The invoice, its items and prior returns are read inside a
 * Serializable transaction (with retry): a plain ReadCommitted
 * read does not lock anything, so two returns at the same moment
 * could both see "nothing returned yet" and together return more
 * than was sold, inflating stock. Serializable aborts one; the
 * retry sees the other's return and refuses the excess.
 */
export async function returnInvoiceItem(
  invoiceId: string,
  productId: string,
  _prevState: InvoiceReturnState,
  formData: FormData
): Promise<InvoiceReturnState> {
  const shop = await getCurrentShop();

  const parsed = returnSchema.safeParse({
    quantity: formData.get("quantity"),
    reason: formData.get("reason") ?? undefined,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid return." };
  }
  const { quantity, reason } = parsed.data;

  const result = await withTxRetry(() =>
    db.$transaction(
      async (tx) => {
        const invoice = await tx.invoice.findFirst({
          where: { id: invoiceId, shopId: shop.id },
          include: { items: { where: { productId } } },
        });
        if (!invoice) {
          return { error: "Invoice not found." } as const;
        }
        if (invoice.items.length === 0) {
          return { error: "This product is not on the invoice." } as const;
        }

        // POS writes one line per product; summing keeps this correct
        // even if a product ever lands on two lines.
        const soldQuantity = invoice.items.reduce(
          (sum, item) => sum + item.quantity,
          0
        );
        const alreadyReturned = await tx.saleReturn.aggregate({
          where: { invoiceId: invoice.id, productId },
          _sum: { quantity: true },
        });
        const remaining = remainingReturnable(
          soldQuantity,
          alreadyReturned._sum.quantity ?? 0
        );
        if (quantity > remaining) {
          return {
            error:
              remaining === 0
                ? "All of this item has already been returned."
                : `Only ${remaining} can still be returned.`,
          } as const;
        }

        const returnPaisa = returnAmountPaisa(
          invoice.items[0].price,
          quantity
        );
        const outcome = applyReturn({
          totalPaisa: toPaisa(invoice.total),
          paidPaisa: toPaisa(invoice.paidAmount),
          returnPaisa,
        });

        await tx.saleReturn.create({
          data: {
            shopId: shop.id,
            invoiceId: invoice.id,
            productId,
            quantity,
            amount: fromPaisa(returnPaisa),
            reason: reason ?? null,
          },
        });

        await tx.product.update({
          where: { id: productId },
          data: { stock: { increment: quantity } },
        });

        await tx.invoice.update({
          where: { id: invoice.id },
          data: {
            total: fromPaisa(outcome.newTotalPaisa),
            paidAmount: fromPaisa(outcome.newPaidPaisa),
            status: outcome.status,
          },
        });

        if (invoice.customerId && outcome.dueReductionPaisa > 0) {
          const customer = await tx.customer.findFirst({
            where: { id: invoice.customerId, shopId: shop.id },
          });
          if (customer) {
            await tx.customer.update({
              where: { id: customer.id },
              data: {
                dueAmount: fromPaisa(
                  Math.max(
                    0,
                    toPaisa(customer.dueAmount) - outcome.dueReductionPaisa
                  )
                ),
              },
            });
          }
        }

        return { success: true } as const;
      },
      { isolationLevel: "Serializable" }
    )
  );

  if ("error" in result) {
    return result;
  }

  revalidatePath("/invoices");
  revalidatePath(`/invoices/${invoiceId}`);
  revalidatePath("/customers");
  revalidatePath("/products");
  revalidatePath("/dashboard");
  return { success: true };
}
