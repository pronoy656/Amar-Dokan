"use client";

import { useActionState, useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  createCustomer,
  updateCustomer,
  type CustomerFormState,
} from "@/app/(dashboard)/customers/actions";

export type CustomerFormValues = {
  id: string;
  name: string;
  phone: string | null;
  address: string | null;
  dueAmount: number;
};

const initialState: CustomerFormState = {};

export function CustomerFormDialog({
  customer,
  trigger,
}: {
  customer?: CustomerFormValues;
  trigger?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const action = customer
    ? updateCustomer.bind(null, customer.id)
    : createCustomer;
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
          <Plus className="mr-2 h-4 w-4" /> Add customer
        </Button>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <Card className="w-full max-w-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{customer ? "Edit customer" : "Add a new customer"}</CardTitle>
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
                  <Label htmlFor="customer-name">Customer name</Label>
                  <Input
                    id="customer-name"
                    name="name"
                    placeholder="e.g. Rahim Uddin"
                    defaultValue={customer?.name}
                    required
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="customer-phone">Phone (optional)</Label>
                    <Input
                      id="customer-phone"
                      name="phone"
                      placeholder="01XXXXXXXXX"
                      defaultValue={customer?.phone ?? ""}
                    />
                  </div>
                  {/* Opening due is only set when creating a customer.
                      After that, due changes only via invoice payments
                      and due collections — never by hand-editing. */}
                  {!customer && (
                    <div className="space-y-2">
                      <Label htmlFor="customer-due">Opening due (৳)</Label>
                      <Input
                        id="customer-due"
                        name="dueAmount"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0"
                        defaultValue={0}
                      />
                    </div>
                  )}
                </div>
                {customer && customer.dueAmount > 0 && (
                  <p className="rounded-md bg-muted px-3 py-2 text-sm text-muted-foreground">
                    Outstanding due: ৳{customer.dueAmount.toLocaleString()} —
                    collect it from the customer list, not by editing.
                  </p>
                )}
                <div className="space-y-2">
                  <Label htmlFor="customer-address">Address (optional)</Label>
                  <Input
                    id="customer-address"
                    name="address"
                    placeholder="e.g. House 12, Road 5, Mirpur"
                    defaultValue={customer?.address ?? ""}
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={pending}>
                    {pending ? "Saving..." : "Save customer"}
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
