"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentShop } from "@/lib/shop";
import { newInvoiceNo } from "@/lib/invoice-no";
import { saleTotals } from "@/lib/money";

const saleSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.number().int().positive(),
      })
    )
    .min(1, "Add at least one product to the bill.")
    .max(200, "Too many items in one bill."),
  customerId: z.string().min(1).nullable(),
  paidAmount: z.number().min(0),
});

export type CompleteSaleResult =
  | { error: string }
  | { success: true; invoiceNo: string; total: number; due: number };

function isUniqueConstraintError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    (error as { code?: string }).code === "P2002"
  );
}

/**
 * Completes a POS sale in one transaction:
 * records the sale, generates an invoice, decrements stock,
 * and adds any unpaid remainder to the customer's due (বাকি).
 * Prices always come from the database, never from the client.
 */
export async function completeSale(
  input: z.infer<typeof saleSchema>
): Promise<CompleteSaleResult> {
  const shop = await getCurrentShop();
  const parsed = saleSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid sale." };
  }
  const { items, customerId, paidAmount } = parsed.data;

  const products = await db.product.findMany({
    where: { shopId: shop.id, id: { in: items.map((item) => item.productId) } },
  });
  const productById = new Map(products.map((product) => [product.id, product]));

  for (const item of items) {
    const product = productById.get(item.productId);
    if (!product) {
      return { error: "One of the products no longer exists. Refresh and try again." };
    }
    if (item.quantity > product.stock) {
      return {
        error: `Only ${product.stock} ${product.unit} of "${product.name}" in stock.`,
      };
    }
  }

  if (customerId) {
    const customer = await db.customer.findFirst({
      where: { id: customerId, shopId: shop.id },
    });
    if (!customer) {
      return { error: "Selected customer not found." };
    }
  }

  // Integer-paisa math: float multiplication (0.1 * 3) drifts by a paisa,
  // so totals are computed in paisa and converted back to exact 2 decimals.
  const { total, paid, due } = saleTotals(
    items.map((item) => ({
      price: productById.get(item.productId)!.sellingPrice.toString(),
      quantity: item.quantity,
    })),
    paidAmount
  );

  if (due > 0 && !customerId) {
    return {
      error: "Select a customer to keep the remaining amount as বাকি, or collect the full payment.",
    };
  }

  let invoiceNo = newInvoiceNo();

  // Retry once on an invoice-number collision (near-impossible with the
  // timestamp+random scheme, but the unique constraint is the backstop).
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      await db.$transaction(async (tx) => {
        // Conditional stock decrement, INSIDE the transaction: the row is
        // only updated when enough stock is left at this exact moment,
        // so two concurrent sales cannot both take the last unit.
        for (const item of items) {
          const updated = await tx.product.updateMany({
            where: {
              id: item.productId,
              shopId: shop.id,
              stock: { gte: item.quantity },
            },
            data: { stock: { decrement: item.quantity } },
          });
          if (updated.count === 0) {
            throw new Error(`INSUFFICIENT_STOCK:${item.productId}`);
          }
        }

        await tx.sale.create({
          data: {
            shopId: shop.id,
            total,
            items: {
              create: items.map((item) => ({
                productId: item.productId,
                quantity: item.quantity,
                price: productById.get(item.productId)!.sellingPrice,
              })),
            },
          },
        });

        await tx.invoice.create({
          data: {
            shopId: shop.id,
            customerId,
            invoiceNo,
            total,
            paidAmount: paid,
            status: due === 0 ? "PAID" : paid === 0 ? "DUE" : "PARTIAL",
            items: {
              create: items.map((item) => ({
                productId: item.productId,
                quantity: item.quantity,
                price: productById.get(item.productId)!.sellingPrice,
              })),
            },
          },
        });

        if (due > 0 && customerId) {
          await tx.customer.update({
            where: { id: customerId },
            data: { dueAmount: { increment: due } },
          });
        }
      });
      break;
    } catch (error) {
      if (error instanceof Error && error.message.startsWith("INSUFFICIENT_STOCK:")) {
        const productId = error.message.split(":")[1];
        const product = productById.get(productId);
        return {
          error: product
            ? `"${product.name}" does not have enough stock left. Refresh and try again.`
            : "One of the products does not have enough stock left. Refresh and try again.",
        };
      }
      if (isUniqueConstraintError(error) && attempt === 0) {
        invoiceNo = newInvoiceNo();
        continue;
      }
      throw error;
    }
  }

  revalidatePath("/sales");
  revalidatePath("/products");
  revalidatePath("/customers");
  revalidatePath("/invoices");
  revalidatePath("/dashboard");

  return { success: true, invoiceNo, total, due };
}
