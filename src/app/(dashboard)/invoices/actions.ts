"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentShop } from "@/lib/shop";
import { fromPaisa, toPaisa } from "@/lib/money";
import {
  applyReturn,
  remainingReturnable,
  returnAmountPaisa,
} from "@/lib/returns";

export type InvoicePaymentState = { error?: string; success?: boolean };

/**
 * Records a payment against an invoice: increases paidAmount,
 * updates the status, and reduces the customer's due (বাকি) balance
 * by the same amount.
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

  // The invoice is read INSIDE the transaction: two payments arriving
  // at the same time each see the fresh paidAmount, so the total can
  // never be overpaid.
  const result = await db.$transaction(async (tx) => {
    const invoice = await tx.invoice.findFirst({
      where: { id: invoiceId, shopId: shop.id },
    });
    if (!invoice) {
      return { error: "Invoice not found." } as const;
    }

    const total = Number(invoice.total);
    const alreadyPaid = Number(invoice.paidAmount);
    const remaining = total - alreadyPaid;
    if (remaining <= 0) {
      return { error: "This invoice is already fully paid." } as const;
    }

    const payment = Math.min(amount.data, remaining);
    const newPaid = alreadyPaid + payment;

    await tx.invoice.update({
      where: { id: invoice.id },
      data: {
        paidAmount: newPaid,
        status: newPaid >= total ? "PAID" : "PARTIAL",
      },
    });

    if (invoice.customerId) {
      const customer = await tx.customer.findUnique({
        where: { id: invoice.customerId },
      });
      if (customer) {
        await tx.customer.update({
          where: { id: customer.id },
          data: {
            dueAmount: Math.max(0, Number(customer.dueAmount) - payment),
          },
        });
      }
    }

    return { success: true } as const;
  });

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
 * The invoice, its items and prior returns are read INSIDE the
 * transaction, so two returns at the same time cannot together
 * exceed the sold quantity.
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

  const result = await db.$transaction(async (tx) => {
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

    const returnPaisa = returnAmountPaisa(invoice.items[0].price, quantity);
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
      const customer = await tx.customer.findUnique({
        where: { id: invoice.customerId },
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
  });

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
