"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ProductFormDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="mr-2 h-4 w-4" /> Add product
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <Card className="w-full max-w-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Add a new product</CardTitle>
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
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="product-name">Product name</Label>
                  <Input id="product-name" placeholder="e.g. Miniket Rice 5kg" required />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="product-sku">SKU (optional)</Label>
                    <Input id="product-sku" placeholder="RICE-5KG" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="product-unit">Unit</Label>
                    <Input id="product-unit" placeholder="pcs, kg, bag..." defaultValue="pcs" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="purchase-price">Purchase price (৳)</Label>
                    <Input id="purchase-price" type="number" min="0" step="0.01" placeholder="320" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="selling-price">Selling price (৳)</Label>
                    <Input id="selling-price" type="number" min="0" step="0.01" placeholder="360" required />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="stock">Opening stock</Label>
                    <Input id="stock" type="number" min="0" placeholder="0" defaultValue="0" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="low-stock">Low-stock alert at</Label>
                    <Input id="low-stock" type="number" min="0" placeholder="5" defaultValue="5" />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Save product</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}
