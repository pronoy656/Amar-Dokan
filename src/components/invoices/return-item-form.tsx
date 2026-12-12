"use client";

import { useActionState, useEffect, useState } from "react";
import { Undo2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  returnInvoiceItem,
  type InvoiceReturnState,
} from "@/app/(dashboard)/invoices/actions";

const initialState: InvoiceReturnState = {};

/**
 * Per-item "Return (ফেরত)" action on the invoice detail page.
 * Quantity is capped at what is still returnable; the server
 * re-checks against the DB, so the cap here is only a convenience.
 */
export function ReturnItemForm({
  invoiceId,
  productId,
  productName,
  unit,
  unitPrice,
  remaining,
}: {
  invoiceId: string;
  productId: string;
  productName: string;
  unit: string;
  unitPrice: number;
  remaining: number;
}) {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(
    returnInvoiceItem.bind(null, invoiceId, productId),
    initialState
  );

  useEffect(() => {
    if (state.success) {
      setOpen(false);
    }
  }, [state.success]);

  if (remaining <= 0) {
    return <span className="text-xs text-muted-foreground">Returned</span>;
  }

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        title="Return item (ফেরত)"
        onClick={() => setOpen(true)}
      >
        <Undo2 className="h-4 w-4" /> Return
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <Card className="w-full max-w-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Return item (ফেরত)</CardTitle>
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
                <p className="text-sm text-muted-foreground">
                  {productName} — ৳{unitPrice.toLocaleString()} per {unit}.{" "}
                  {remaining} {unit} can still be returned. Stock, invoice
                  total and due (বাকি) will be adjusted.
                </p>
                <div className="space-y-2">
                  <Label htmlFor={`return-qty-${productId}`}>
                    Quantity to return
                  </Label>
                  <Input
                    id={`return-qty-${productId}`}
                    name="quantity"
                    type="number"
                    min="1"
                    step="1"
                    max={remaining}
                    defaultValue={remaining}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`return-reason-${productId}`}>
                    Reason (optional)
                  </Label>
                  <Input
                    id={`return-reason-${productId}`}
                    name="reason"
                    type="text"
                    maxLength={200}
                    placeholder="e.g. damaged, wrong item"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={pending}>
                    {pending ? "Saving..." : "Confirm return"}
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
