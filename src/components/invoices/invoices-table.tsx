"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, Eye, HandCoins, X, Receipt, ShoppingCart } from "lucide-react";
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
  recordInvoicePayment,
  type InvoicePaymentState,
} from "@/app/(dashboard)/invoices/actions";

export type InvoiceRow = {
  id: string;
  invoiceNo: string;
  customerName: string;
  date: string;
  total: number;
  paid: number;
  status: "PAID" | "PARTIAL" | "DUE";
};

const initialState: InvoicePaymentState = {};

function statusBadge(status: InvoiceRow["status"]) {
  if (status === "PAID") return <Badge>Paid</Badge>;
  if (status === "PARTIAL") return <Badge variant="secondary">Partial</Badge>;
  return <Badge variant="destructive">Due</Badge>;
}

function RecordPaymentDialog({ invoice }: { invoice: InvoiceRow }) {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(
    recordInvoicePayment.bind(null, invoice.id),
    initialState
  );
  const due = invoice.total - invoice.paid;

  useEffect(() => {
    if (state.success) {
      setOpen(false);
    }
  }, [state.success]);

  if (due <= 0) return null;

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Record payment"
        title="Record payment (টাকা গ্রহণ)"
        onClick={() => setOpen(true)}
      >
        <HandCoins className="h-4 w-4" />
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <Card className="w-full max-w-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Record payment</CardTitle>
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
                  {invoice.invoiceNo} · {invoice.customerName} — due{" "}
                  <span className="font-medium text-foreground">
                    ৳{due.toLocaleString()}
                  </span>
                  . How much did they pay?
                </p>
                <div className="space-y-2">
                  <Label htmlFor="payment-amount">Amount received (৳)</Label>
                  <Input
                    id="payment-amount"
                    name="amount"
                    type="number"
                    min="0"
                    step="0.01"
                    max={due}
                    placeholder={String(due)}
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

export function InvoicesTable({ invoices }: { invoices: InvoiceRow[] }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  const filtered = useMemo(
    () =>
      invoices.filter((invoice) => {
        const matchesQuery =
          invoice.invoiceNo.toLowerCase().includes(query.toLowerCase()) ||
          invoice.customerName.toLowerCase().includes(query.toLowerCase());
        const matchesStatus =
          statusFilter === "ALL" || invoice.status === statusFilter;
        return matchesQuery && matchesStatus;
      }),
    [invoices, query, statusFilter]
  );

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by invoice no or customer..."
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
          className="flex h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="ALL">All statuses</option>
          <option value="PAID">Paid</option>
          <option value="PARTIAL">Partial</option>
          <option value="DUE">Due</option>
        </select>
      </div>

      <div className="rounded-xl border bg-card shadow-xs">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="text-right">Paid</TableHead>
              <TableHead className="text-right">Due</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium">{invoice.invoiceNo}</TableCell>
                <TableCell>{invoice.customerName}</TableCell>
                <TableCell className="text-muted-foreground">{invoice.date}</TableCell>
                <TableCell className="text-right">
                  ৳{invoice.total.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  ৳{invoice.paid.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  ৳{(invoice.total - invoice.paid).toLocaleString()}
                </TableCell>
                <TableCell>{statusBadge(invoice.status)}</TableCell>
                <TableCell className="text-right">
                  <RecordPaymentDialog invoice={invoice} />
                  <Link
                    href={`/invoices/${invoice.id}`}
                    aria-label="View invoice"
                    className="inline-flex size-8 items-center justify-center rounded-lg transition-colors hover:bg-muted hover:text-foreground [&_svg]:size-4"
                  >
                    <Eye className="h-4 w-4" />
                  </Link>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={8} className="px-4 py-2 sm:px-6">
                  {invoices.length === 0 ? (
                    <EmptyState
                      icon={Receipt}
                      tone="sky"
                      title="এখনো কোনো ইনভয়েস নেই"
                      description="প্রথম বিক্রিটা সম্পন্ন হলেই ইনভয়েস এখানে আসবে — বাকি আর পরিশোধের হিসাবসহ।"
                      action={
                        <Button
                          nativeButton={false}
                          render={<Link href="/sales" />}
                        >
                          <ShoppingCart className="mr-2 h-4 w-4" /> বিক্রি শুরু করুন
                        </Button>
                      }
                    />
                  ) : (
                    <SearchEmptyState
                      query={query}
                      noun="ইনভয়েস"
                      onClear={() => {
                        setQuery("");
                        setStatusFilter("ALL");
                      }}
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
