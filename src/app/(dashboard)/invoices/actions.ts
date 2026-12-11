"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentShop } from "@/lib/shop";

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
