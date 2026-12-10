"use client";

import { useActionState, useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  createProduct,
  updateProduct,
  type ProductFormState,
} from "@/app/(dashboard)/products/actions";

export type ProductFormValues = {
  id: string;
  name: string;
  sku: string | null;
  unit: string;
  purchasePrice: number;
  sellingPrice: number;
  stock: number;
  lowStockAlert: number;
};

const initialState: ProductFormState = {};

export function ProductFormDialog({
  product,
  trigger,
}: {
  product?: ProductFormValues;
  trigger?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const action = product
    ? updateProduct.bind(null, product.id)
    : createProduct;
  const [state, formAction, pending] = useActionState(action, initialState);

  useEffect(() => {
    if (state.success) {
      setOpen(false);
    }
  }, [state.success]);

  return (
    <>
      {trigger ? (
        <span onClick={() => setOpen(true)}>{trigger}</span>
      ) : (
        <Button onClick={() => setOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Add product
        </Button>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <Card className="w-full max-w-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{product ? "Edit product" : "Add a new product"}</CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <form action={formAction} className="space-y-4">
                {state.error && (
                  <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {state.error}
                  </p>
                )}
                <div className="space-y-2">
                  <Label htmlFor="product-name">Product name</Label>
                  <Input
                    id="product-name"
                    name="name"
                    placeholder="e.g. Miniket Rice 5kg"
                    defaultValue={product?.name}
                    required
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="product-sku">SKU (optional)</Label>
                    <Input
                      id="product-sku"
                      name="sku"
                      placeholder="RICE-5KG"
                      defaultValue={product?.sku ?? ""}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="product-unit">Unit</Label>
                    <Input
                      id="product-unit"
                      name="unit"
                      placeholder="pcs, kg, bag..."
                      defaultValue={product?.unit ?? "pcs"}
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="purchase-price">Purchase price (৳)</Label>
                    <Input
                      id="purchase-price"
                      name="purchasePrice"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="320"
                      defaultValue={product?.purchasePrice}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="selling-price">Selling price (৳)</Label>
                    <Input
                      id="selling-price"
                      name="sellingPrice"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="360"
                      defaultValue={product?.sellingPrice}
                      required
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="stock">Opening stock</Label>
                    <Input
                      id="stock"
                      name="stock"
                      type="number"
                      min="0"
                      placeholder="0"
                      defaultValue={product?.stock ?? 0}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="low-stock">Low-stock alert at</Label>
                    <Input
                      id="low-stock"
                      name="lowStockAlert"
                      type="number"
                      min="0"
                      placeholder="5"
                      defaultValue={product?.lowStockAlert ?? 5}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={pending}>
                    {pending ? "Saving..." : "Save product"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}
