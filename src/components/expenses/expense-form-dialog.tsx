"use client";

import { useActionState, useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDhakaDateParam } from "@/lib/dhaka-time";
import {
  createExpense,
  updateExpense,
  type ExpenseFormState,
} from "@/app/(dashboard)/expenses/actions";

export type ExpenseFormValues = {
  id: string;
  title: string;
  amount: number;
  note: string | null;
  date: string; // yyyy-mm-dd for the date input
};

const initialState: ExpenseFormState = {};

export function ExpenseFormDialog({
  expense,
  trigger,
}: {
  expense?: ExpenseFormValues;
  trigger?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const action = expense
    ? updateExpense.bind(null, expense.id)
    : createExpense;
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
          <Plus className="mr-2 h-4 w-4" /> Add expense
        </Button>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <Card className="w-full max-w-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{expense ? "Edit expense" : "Add an expense"}</CardTitle>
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
                  <Label htmlFor="expense-title">Title</Label>
                  <Input
                    id="expense-title"
                    name="title"
                    placeholder="e.g. Shop rent, Electricity bill"
                    defaultValue={expense?.title}
                    required
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="expense-amount">Amount (৳)</Label>
                    <Input
                      id="expense-amount"
                      name="amount"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="500"
                      defaultValue={expense?.amount}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expense-date">Date</Label>
                    <Input
                      id="expense-date"
                      name="date"
                      type="date"
                      defaultValue={
                        expense?.date ?? formatDhakaDateParam(new Date())
                      }
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expense-note">Note (optional)</Label>
                  <Textarea
                    id="expense-note"
                    name="note"
                    placeholder="Any details worth remembering..."
                    rows={3}
                    defaultValue={expense?.note ?? ""}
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
                    {pending ? "Saving..." : "Save expense"}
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
