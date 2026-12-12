"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { canDelete } from "@/lib/roles";
import { getCurrentShop, getCurrentUserRole } from "@/lib/shop";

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

export type DeleteResult = { error?: string; success?: boolean };

function isForeignKeyError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    (error as { code?: string }).code === "P2003"
  );
}

export async function deleteProduct(productId: string): Promise<DeleteResult> {
  const shop = await getCurrentShop();
  if (!canDelete(await getCurrentUserRole())) {
    throw new Error("শুধু shop owner product delete করতে পারবেন।");
  }

  try {
    const product = await db.product.findFirst({
      where: { id: productId, shopId: shop.id },
      select: { id: true },
    });
    if (!product) {
      return { error: "Product not found." };
    }

    // A product with sales history cannot be deleted — its sale and
    // invoice records reference it. Tell the user instead of a 500.
    const usedInSales = await db.saleItem.count({
      where: { productId },
    });
    const usedInInvoices = await db.invoiceItem.count({
      where: { productId },
    });
    if (usedInSales > 0 || usedInInvoices > 0) {
      return {
        error:
          "এই product-এর বিক্রি আছে, তাই delete করা যাবে না। Stock 0 করে রাখতে পারেন।",
      };
    }

    await db.product.deleteMany({
      where: { id: productId, shopId: shop.id },
    });
  } catch (error) {
    if (isForeignKeyError(error)) {
      return {
        error:
          "এই product-এর বিক্রি আছে, তাই delete করা যাবে না। Stock 0 করে রাখতে পারেন।",
      };
    }
    throw error;
  }

  revalidatePath("/products");
  return { success: true };
}
