"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import {
  canCreateCustomerWithOpeningDue,
  canDelete,
  STAFF_OPENING_DUE_CAP_TAKA,
} from "@/lib/roles";
import { getCurrentShop, getCurrentUserRole } from "@/lib/shop";
import { normalizePhone } from "@/lib/phone";
import {
  collectablePaisa,
  settleInvoicesOldestFirst,
} from "@/lib/due-settlement";
import { fromPaisa, toPaisa } from "@/lib/money";
import { withTxRetry } from "@/lib/tx-retry";

const customerSchema = z.object({
  name: z.string().trim().min(1, "Customer name is required."),
  phone: z
    .string()
    .trim()
    .optional()
    // Store one canonical form so portal lookups can use an exact match.
    .transform((value) => (value ? normalizePhone(value) : null)),
  address: z
    .string()
    .trim()
    .optional()
    .transform((value) => (value ? value : null)),
  dueAmount: z.coerce.number().min(0, "Due amount cannot be negative."),
});

export type CustomerFormState = { error?: string; success?: boolean };
export type DeleteResult = { error?: string; success?: boolean };

function isForeignKeyError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    (error as { code?: string }).code === "P2003"
  );
}

// Update must never touch dueAmount: it only changes through invoice
// payments and due collections, so it cannot drift from the invoices.
const updateCustomerSchema = customerSchema.omit({ dueAmount: true });

function parseCustomerForm(formData: FormData) {
  return customerSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone") ?? undefined,
    address: formData.get("address") ?? undefined,
    dueAmount: formData.get("dueAmount") || 0,
  });
}

function parseUpdateCustomerForm(formData: FormData) {
  return updateCustomerSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone") ?? undefined,
    address: formData.get("address") ?? undefined,
  });
}

export async function createCustomer(
  _prevState: CustomerFormState,
  formData: FormData
): Promise<CustomerFormState> {
  const shop = await getCurrentShop();
  const parsed = parseCustomerForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }
  if (
    !canCreateCustomerWithOpeningDue(
      await getCurrentUserRole(),
      parsed.data.dueAmount
    )
  ) {
    return {
      error: `Staff সর্বোচ্চ ৳${STAFF_OPENING_DUE_CAP_TAKA.toLocaleString("en-IN")} opening বাকি দিয়ে customer তৈরি করতে পারবেন। এর বেশি হলে shop owner-কে বলুন।`,
    };
  }

  await db.customer.create({
    data: { ...parsed.data, shopId: shop.id },
  });

  revalidatePath("/customers");
  return { success: true };
}

export async function updateCustomer(
  customerId: string,
  _prevState: CustomerFormState,
  formData: FormData
): Promise<CustomerFormState> {
  const shop = await getCurrentShop();
  const parsed = parseUpdateCustomerForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const result = await db.customer.updateMany({
    where: { id: customerId, shopId: shop.id },
    data: parsed.data,
  });
  if (result.count === 0) {
    return { error: "Customer not found." };
  }

  revalidatePath("/customers");
  return { success: true };
}

export async function deleteCustomer(customerId: string): Promise<DeleteResult> {
  const shop = await getCurrentShop();
  if (!canDelete(await getCurrentUserRole())) {
    throw new Error("শুধু shop owner customer delete করতে পারবেন।");
  }

  try {
    const customer = await db.customer.findFirst({
      where: { id: customerId, shopId: shop.id },
      select: { id: true },
    });
    if (!customer) {
      return { error: "Customer not found." };
    }

    // A customer with invoices cannot be deleted — the invoices
    // reference them. Tell the user instead of a 500.
    const invoiceCount = await db.invoice.count({
      where: { customerId, shopId: shop.id },
    });
    if (invoiceCount > 0) {
      return {
        error:
          "এই customer-এর invoice আছে, তাই delete করা যাবে না।",
      };
    }

    await db.customer.deleteMany({
      where: { id: customerId, shopId: shop.id },
    });
  } catch (error) {
    if (isForeignKeyError(error)) {
      return {
        error: "এই customer-এর invoice আছে, তাই delete করা যাবে না।",
      };
    }
    throw error;
  }

  revalidatePath("/customers");
  return { success: true };
}

/**
 * Records a due (বাকি) collection: settles the customer's oldest
 * unpaid invoices first, then reduces the outstanding balance by
 * the collected amount — all in one Serializable transaction (with
 * retry), so the invoice list and the customer due can never
 * disagree and two collections at the same moment cannot both take
 * the full due while recording it once. The customer row is read
 * inside the transaction for the same reason: clamping against a
 * due balance read beforehand would use a stale number.
 */
export async function collectDue(
  customerId: string,
  _prevState: CustomerFormState,
  formData: FormData
): Promise<CustomerFormState> {
  const shop = await getCurrentShop();

  const amount = z.coerce
    .number()
    .positive("Enter an amount greater than zero.")
    .safeParse(formData.get("amount"));
  if (!amount.success) {
    return { error: amount.error.issues[0]?.message ?? "Invalid amount." };
  }

  const result = await withTxRetry(() =>
    db.$transaction(
      async (tx) => {
        const customer = await tx.customer.findFirst({
          where: { id: customerId, shopId: shop.id },
        });
        if (!customer) {
          return { error: "Customer not found." } as const;
        }

        // Clamp to what is actually owed — never collect more than
        // the due, and round to the paisa.
        const collectedPaisa = collectablePaisa(
          amount.data,
          Number(customer.dueAmount)
        );
        if (collectedPaisa <= 0) {
          return {
            error: "This customer has no outstanding due.",
          } as const;
        }
        const collected = fromPaisa(collectedPaisa);

        // Settle oldest unpaid invoices first (pure math in
        // src/lib/due-settlement.ts; the DB writes stay in this txn).
        // Note the settled total can be less than `collected` when
        // part of the due is an opening balance with no invoice
        // behind it — the balance still drops by the full amount.
        const openInvoices = await tx.invoice.findMany({
          where: {
            shopId: shop.id,
            customerId: customer.id,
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
          collected
        );
        for (const row of settled) {
          await tx.invoice.update({
            where: { id: row.id },
            data: { paidAmount: row.newPaid, status: row.status },
          });
        }

        await tx.customer.update({
          where: { id: customer.id },
          data: {
            dueAmount: fromPaisa(
              Math.max(0, toPaisa(customer.dueAmount) - collectedPaisa)
            ),
          },
        });

        return { success: true } as const;
      },
      { isolationLevel: "Serializable" }
    )
  );

  if ("error" in result) {
    return result;
  }

  revalidatePath("/customers");
  revalidatePath("/invoices");
  revalidatePath("/dashboard");
  return { success: true };
}
