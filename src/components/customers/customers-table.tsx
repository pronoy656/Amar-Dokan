"use client";

import { useActionState, useEffect, useMemo, useState, useTransition } from "react";
import { Phone, Search, Pencil, Trash2, HandCoins, X, Users, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState, SearchEmptyState } from "@/components/ui/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CustomerFormDialog,
  type CustomerFormValues,
} from "@/components/customers/customer-form-dialog";
import {
  collectDue,
  deleteCustomer,
  type CustomerFormState,
} from "@/app/(dashboard)/customers/actions";
import { DueReminderButton } from "@/components/customers/due-reminder-controls";

export type CustomerRow = CustomerFormValues & {
  lastPurchase: string | null;
};

const initialState: CustomerFormState = {};

function CollectDueDialog({ customer }: { customer: CustomerRow }) {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(
    collectDue.bind(null, customer.id),
    initialState
  );

  useEffect(() => {
    if (state.success) {
      setOpen(false);
    }
  }, [state.success]);

  if (customer.dueAmount <= 0) return null;

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Collect due"
        title="Collect due (বাকি সংগ্রহ)"
        onClick={() => setOpen(true)}
      >
        <HandCoins className="h-4 w-4" />
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <Card className="w-full max-w-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Collect due</CardTitle>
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
                  {customer.name} owes{" "}
                  <span className="font-medium text-foreground">
                    ৳{customer.dueAmount.toLocaleString()}
                  </span>
                  . How much did they pay?
                </p>
                <div className="space-y-2">
                  <Label htmlFor="collect-amount">Amount received (৳)</Label>
                  <Input
                    id="collect-amount"
                    name="amount"
                    type="number"
                    min="0"
                    step="0.01"
                    max={customer.dueAmount}
                    placeholder={String(customer.dueAmount)}
                    required
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={pending}>
                    {pending ? "Saving..." : "Record payment"}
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

export function CustomersTable({
  customers,
  remindersEnabled = false,
}: {
  customers: CustomerRow[];
  /** Active Pro shop: show the per-customer বাকি reminder button. */
  remindersEnabled?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const filtered = useMemo(
    () =>
      customers.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          (c.phone ?? "").includes(query)
      ),
    [customers, query]
  );

  function handleDelete(customer: CustomerRow) {
    if (!window.confirm(`Delete "${customer.name}"? This cannot be undone.`)) {
      return;
    }
    setDeletingId(customer.id);
    setDeleteError(null);
    startTransition(async () => {
      try {
        const result = await deleteCustomer(customer.id);
        if (result.error) {
          setDeleteError(result.error);
        }
      } catch (error) {
        setDeleteError(
          error instanceof Error
            ? error.message
            : "Customer delete করা যায়নি।"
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
          placeholder="Search by name or phone..."
          className="pl-9"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="rounded-xl border bg-card shadow-xs">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Last purchase</TableHead>
              <TableHead className="text-right">Due amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell className="font-medium">{customer.name}</TableCell>
                <TableCell>
                  {customer.phone ? (
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <Phone className="h-3.5 w-3.5" />
                      {customer.phone}
                    </span>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {customer.lastPurchase ?? "—"}
                </TableCell>
                <TableCell className="text-right font-medium">
                  ৳{customer.dueAmount.toLocaleString()}
                </TableCell>
                <TableCell>
                  {customer.dueAmount > 0 ? (
                    <Badge variant="destructive">Due</Badge>
                  ) : (
                    <Badge variant="secondary">Cleared</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  {remindersEnabled && customer.dueAmount > 0 && (
                    <DueReminderButton
                      customerId={customer.id}
                      customerName={customer.name}
                      phone={customer.phone}
                    />
                  )}
                  <CollectDueDialog customer={customer} />
                  <CustomerFormDialog
                    customer={customer}
                    trigger={
                      <Button variant="ghost" size="icon" aria-label="Edit customer">
                        <Pencil className="h-4 w-4" />
                      </Button>
                    }
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Delete customer"
                    disabled={deletingId === customer.id}
                    onClick={() => handleDelete(customer)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={6} className="px-4 py-2 sm:px-6">
                  {customers.length === 0 ? (
                    <EmptyState
                      icon={Users}
                      tone="violet"
                      title="এখনো কোনো ক্রেতা নেই"
                      description="প্রথম ক্রেতা যোগ করুন — কার কত বাকি, কে কবে কিনলো, সব হিসাব এখানে থাকবে।"
                      action={
                        <CustomerFormDialog
                          trigger={
                            <Button>
                              <Plus className="mr-2 h-4 w-4" /> ক্রেতা যোগ করুন
                            </Button>
                          }
                        />
                      }
                    />
                  ) : (
                    <SearchEmptyState
                      query={query}
                      noun="ক্রেতা"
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
