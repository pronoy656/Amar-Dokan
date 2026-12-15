"use client";

import { useMemo, useState, useTransition } from "react";
import { Search, Pencil, Trash2, Wallet, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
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
  ExpenseFormDialog,
  type ExpenseFormValues,
} from "@/components/expenses/expense-form-dialog";
import { deleteExpense } from "@/app/(dashboard)/expenses/actions";

export type ExpenseRow = ExpenseFormValues & {
  displayDate: string;
};

export function ExpensesTable({ expenses }: { expenses: ExpenseRow[] }) {
  const [query, setQuery] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const filtered = useMemo(
    () =>
      expenses.filter(
        (expense) =>
          expense.title.toLowerCase().includes(query.toLowerCase()) ||
          (expense.note ?? "").toLowerCase().includes(query.toLowerCase())
      ),
    [expenses, query]
  );

  function handleDelete(expense: ExpenseRow) {
    if (!window.confirm(`Delete "${expense.title}"? This cannot be undone.`)) {
      return;
    }
    setDeletingId(expense.id);
    setDeleteError(null);
    startTransition(async () => {
      try {
        await deleteExpense(expense.id);
      } catch (error) {
        setDeleteError(
          error instanceof Error
            ? error.message
            : "Expense delete করা যায়নি।"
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
          placeholder="Search expenses..."
          className="pl-9"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="rounded-xl border bg-card shadow-xs">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Note</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((expense) => (
              <TableRow key={expense.id}>
                <TableCell className="font-medium">{expense.title}</TableCell>
                <TableCell className="text-muted-foreground">
                  {expense.note ?? "—"}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {expense.displayDate}
                </TableCell>
                <TableCell className="text-right font-medium">
                  ৳{expense.amount.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  <ExpenseFormDialog
                    expense={expense}
                    trigger={
                      <Button variant="ghost" size="icon" aria-label="Edit expense">
                        <Pencil className="h-4 w-4" />
                      </Button>
                    }
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Delete expense"
                    disabled={deletingId === expense.id}
                    onClick={() => handleDelete(expense)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={5} className="px-4 py-2 sm:px-6">
                  {expenses.length === 0 ? (
                    <EmptyState
                      icon={Wallet}
                      tone="amber"
                      title="এখনো কোনো খরচ লেখা হয়নি"
                      description="দোকান ভাড়া, বিদ্যুৎ বিল, যাতায়াত — খরচগুলো এখানে লিখে রাখলে মাস শেষে লাভের হিসাব মিলবে সহজে।"
                      action={
                        <ExpenseFormDialog
                          trigger={
                            <Button>
                              <Plus className="mr-2 h-4 w-4" /> খরচ যোগ করুন
                            </Button>
                          }
                        />
                      }
                    />
                  ) : (
                    <SearchEmptyState
                      query={query}
                      noun="খরচ"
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
