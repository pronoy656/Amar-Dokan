"use client";

import { useMemo, useState, useTransition } from "react";
import { Search, Pencil, Trash2, PackageOpen, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState, SearchEmptyState } from "@/components/ui/empty-state";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ProductFormDialog,
  type ProductFormValues,
} from "@/components/products/product-form-dialog";
import { deleteProduct } from "@/app/(dashboard)/products/actions";

export function ProductsTable({ products }: { products: ProductFormValues[] }) {
  const [query, setQuery] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          (p.sku ?? "").toLowerCase().includes(query.toLowerCase())
      ),
    [products, query]
  );

  function handleDelete(product: ProductFormValues) {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) {
      return;
    }
    setDeletingId(product.id);
    setDeleteError(null);
    startTransition(async () => {
      try {
        const result = await deleteProduct(product.id);
        if (result.error) {
          setDeleteError(result.error);
        }
      } catch (error) {
        setDeleteError(
          error instanceof Error
            ? error.message
            : "Product delete করা যায়নি।"
        );
      } finally {
        setDeletingId(null);
      }
    });
  }

  return (
    <>
      {deleteError && (
        <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {deleteError}
        </p>
      )}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by name or SKU..."
          className="pl-9"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="rounded-xl border bg-card shadow-xs">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead className="text-right">Purchase</TableHead>
              <TableHead className="text-right">Selling</TableHead>
              <TableHead className="text-right">Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((product) => {
              const isLow = product.stock <= product.lowStockAlert;
              return (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {product.sku ?? "—"}
                  </TableCell>
                  <TableCell className="text-right">৳{product.purchasePrice}</TableCell>
                  <TableCell className="text-right">৳{product.sellingPrice}</TableCell>
                  <TableCell className="text-right">
                    {product.stock} {product.unit}
                  </TableCell>
                  <TableCell>
                    {isLow ? (
                      <Badge variant="destructive">Low stock</Badge>
                    ) : (
                      <Badge variant="secondary">In stock</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <ProductFormDialog
                      product={product}
                      trigger={
                        <Button variant="ghost" size="icon" aria-label="Edit product">
                          <Pencil className="h-4 w-4" />
                        </Button>
                      }
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Delete product"
                      disabled={deletingId === product.id}
                      onClick={() => handleDelete(product)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
            {filtered.length === 0 && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={7} className="px-4 py-2 sm:px-6">
                  {products.length === 0 ? (
                    <EmptyState
                      icon={PackageOpen}
                      title="এখনো কোনো পণ্য নেই"
                      description="দোকানের প্রথম পণ্যটা যোগ করুন — তারপর POS থেকে বিক্রি, স্টক আর বাকির হিসাব সব এখান থেকেই চলবে।"
                      action={
                        <ProductFormDialog
                          trigger={
                            <Button>
                              <Plus className="mr-2 h-4 w-4" /> পণ্য যোগ করুন
                            </Button>
                          }
                        />
                      }
                    />
                  ) : (
                    <SearchEmptyState
                      query={query}
                      noun="পণ্য"
                      onClear={() => setQuery("")}
                    />
                  )}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
