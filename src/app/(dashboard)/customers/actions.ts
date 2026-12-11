"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentShop } from "@/lib/shop";
import { normalizePhone } from "@/lib/phone";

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

function parseCustomerForm(formData: FormData) {
  return customerSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone") ?? undefined,
    address: formData.get("address") ?? undefined,
    dueAmount: formData.get("dueAmount") || 0,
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
  const parsed = parseCustomerForm(formData);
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

export async function deleteCustomer(customerId: string) {
  const shop = await getCurrentShop();

  await db.customer.deleteMany({
    where: { id: customerId, shopId: shop.id },
  });

  revalidatePath("/customers");
}

/**
 * Records a due (বাকি) collection: reduces the customer's outstanding
 * balance by the collected amount, never below zero.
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

  const customer = await db.customer.findFirst({
    where: { id: customerId, shopId: shop.id },
  });
  if (!customer) {
    return { error: "Customer not found." };
  }

  const remaining = Math.max(0, Number(customer.dueAmount) - amount.data);
  await db.customer.update({
    where: { id: customer.id },
    data: { dueAmount: remaining },
  });

  revalidatePath("/customers");
  return { success: true };
}
