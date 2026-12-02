"use client";

import { useMemo, useState } from "react";
import { Search, Pencil, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ProductFormDialog } from "@/components/products/product-form-dialog";

const products = [
  { id: "1", name: "Miniket Rice 5kg", sku: "RICE-5KG", purchasePrice: 320, sellingPrice: 360, stock: 42, lowStockAlert: 5, unit: "bag" },
  { id: "2", name: "Soybean Oil 2L", sku: "OIL-2L", purchasePrice: 340, sellingPrice: 385, stock: 18, lowStockAlert: 5, unit: "bottle" },
  { id: "3", name: "Sugar 1kg", sku: "SUG-1KG", purchasePrice: 125, sellingPrice: 140, stock: 65, lowStockAlert: 10, unit: "kg" },
  { id: "4", name: "Milk Powder 500g", sku: "MLK-500", purchasePrice: 380, sellingPrice: 430, stock: 4, lowStockAlert: 5, unit: "pack" },
  { id: "5", name: "Tea Leaf 200g", sku: "TEA-200", purchasePrice: 110, sellingPrice: 135, stock: 27, lowStockAlert: 5, unit: "pack" },
  { id: "6", name: "Soap Bar", sku: "SOP-001", purchasePrice: 42, sellingPrice: 55, stock: 120, lowStockAlert: 20, unit: "pcs" },
];

export default function ProductsPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.sku.toLowerCase().includes(query.toLowerCase())
      ),
    [query]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
          <p className="text-sm text-muted-foreground">
            Manage your product catalog and stock levels.
          </p>
        </div>
        <ProductFormDialog />
      </div>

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
                  <TableCell className="text-muted-foreground">{product.sku}</TableCell>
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
                    <Button variant="ghost" size="icon" aria-label="Edit product">
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Delete product">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="py-8 text-center text-muted-foreground">
                  No products match your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
