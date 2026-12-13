"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { canDelete } from "@/lib/roles";
import { getCurrentShop, getCurrentUserRole } from "@/lib/shop";

const expenseSchema = z.object({
  title: z.string().trim().min(1, "Title is required."),
  amount: z.coerce.number().positive("Amount must be greater than zero."),
  note: z
    .string()
    .trim()
    .optional()
    .transform((value) => (value ? value : null)),
  date: z
    .string()
    .optional()
    .transform((value) => {
      if (!value) return undefined;
      const parsed = new Date(value);
      return Number.isNaN(parsed.getTime()) ? undefined : parsed;
    }),
});

export type ExpenseFormState = { error?: string; success?: boolean };

function parseExpenseForm(formData: FormData) {
  return expenseSchema.safeParse({
    title: formData.get("title"),
    amount: formData.get("amount"),
    note: formData.get("note") ?? undefined,
    date: formData.get("date") ?? undefined,
  });
}

export async function createExpense(
  _prevState: ExpenseFormState,
  formData: FormData
): Promise<ExpenseFormState> {
  const shop = await getCurrentShop();
  const parsed = parseExpenseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const { date, ...data } = parsed.data;
  await db.expense.create({
    data: { ...data, shopId: shop.id, ...(date ? { createdAt: date } : {}) },
  });

  revalidatePath("/expenses");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function updateExpense(
  expenseId: string,
  _prevState: ExpenseFormState,
  formData: FormData
): Promise<ExpenseFormState> {
  const shop = await getCurrentShop();
  const parsed = parseExpenseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const { date, ...data } = parsed.data;
  const result = await db.expense.updateMany({
    where: { id: expenseId, shopId: shop.id },
    data: { ...data, ...(date ? { createdAt: date } : {}) },
  });
  if (result.count === 0) {
    return { error: "Expense not found." };
  }

  revalidatePath("/expenses");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteExpense(expenseId: string) {
  const shop = await getCurrentShop();
  // Deletes are owner-only (src/lib/roles.ts): staff can record and
  // edit expenses, but erasing the record is the owner's call.
  if (!canDelete(await getCurrentUserRole())) {
    throw new Error("শুধু shop owner expense delete করতে পারবেন।");
  }

  await db.expense.deleteMany({
    where: { id: expenseId, shopId: shop.id },
  });

  revalidatePath("/expenses");
  revalidatePath("/dashboard");
}
