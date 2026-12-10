"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentShop } from "@/lib/shop";

const productSchema = z.object({
  name: z.string().trim().min(1, "Product name is required."),
  sku: z
    .string()
    .trim()
    .optional()
    .transform((value) => (value ? value : null)),
  unit: z.string().trim().min(1).default("pcs"),
  purchasePrice: z.coerce.number().min(0, "Purchase price cannot be negative."),
  sellingPrice: z.coerce.number().min(0, "Selling price cannot be negative."),
  stock: z.coerce.number().int().min(0, "Stock cannot be negative."),
  lowStockAlert: z.coerce.number().int().min(0),
});

export type ProductFormState = { error?: string; success?: boolean };

function parseProductForm(formData: FormData) {
  return productSchema.safeParse({
    name: formData.get("name"),
    sku: formData.get("sku") ?? undefined,
    unit: formData.get("unit") || "pcs",
    purchasePrice: formData.get("purchasePrice"),
    sellingPrice: formData.get("sellingPrice"),
    stock: formData.get("stock") || 0,
    lowStockAlert: formData.get("lowStockAlert") || 5,
  });
}

export async function createProduct(
  _prevState: ProductFormState,
  formData: FormData
): Promise<ProductFormState> {
  const shop = await getCurrentShop();
  const parsed = parseProductForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  await db.product.create({
    data: { ...parsed.data, shopId: shop.id },
  });

  revalidatePath("/products");
  return { success: true };
}

export async function updateProduct(
  productId: string,
  _prevState: ProductFormState,
  formData: FormData
): Promise<ProductFormState> {
  const shop = await getCurrentShop();
  const parsed = parseProductForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const result = await db.product.updateMany({
    where: { id: productId, shopId: shop.id },
    data: parsed.data,
  });
  if (result.count === 0) {
    return { error: "Product not found." };
  }

  revalidatePath("/products");
  return { success: true };
}

export async function deleteProduct(productId: string) {
  const shop = await getCurrentShop();

  await db.product.deleteMany({
    where: { id: productId, shopId: shop.id },
  });

  revalidatePath("/products");
}
