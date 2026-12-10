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

  const invoice = await db.invoice.findFirst({
    where: { id: invoiceId, shopId: shop.id },
  });
  if (!invoice) {
    return { error: "Invoice not found." };
  }

  const total = Number(invoice.total);
  const alreadyPaid = Number(invoice.paidAmount);
  const remaining = total - alreadyPaid;
  if (remaining <= 0) {
    return { error: "This invoice is already fully paid." };
  }

  const payment = Math.min(amount.data, remaining);
  const newPaid = alreadyPaid + payment;

  await db.$transaction(async (tx) => {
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
  });

  revalidatePath("/invoices");
  revalidatePath("/customers");
  revalidatePath("/dashboard");
  return { success: true };
}
