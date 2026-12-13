import { fromPaisa, toPaisa } from "./money";

/**
 * Pure oldest-first due settlement math, shared by gateway due
 * payments (confirmPayment) and manual due collections (collectDue).
 *
 * Takes open invoices (DUE/PARTIAL) and an amount, and works out
 * which invoice gets how much — oldest first — without touching the
 * database, so the logic can be unit-tested with fake invoice arrays.
 * Callers apply the returned `settled` rows inside their own
 * transaction.
 *
 * Inputs and outputs are taka numbers (what the Decimal columns
 * hold), but the arithmetic itself is integer paisa: settling
 * ৳0.30 across invoices of ৳0.10 must leave exactly 0 remaining,
 * not 0.30000000000000004-style float drift.
 */
export type OpenInvoiceInput = {
  id: string;
  total: number;
  paidAmount: number;
  createdAt: Date | string;
};

export type SettledInvoice = {
  id: string;
  newPaid: number;
  status: "PAID" | "PARTIAL";
};

export function settleInvoicesOldestFirst(
  invoices: OpenInvoiceInput[],
  amount: number
): { settled: SettledInvoice[]; totalApplied: number; remaining: number } {
  // A negative or sub-paisa amount settles nothing; totalApplied is
  // derived from what was actually applied, never negative.
  const amountPaisa = Math.max(0, toPaisa(amount));
  let remainingPaisa = amountPaisa;
  const settled: SettledInvoice[] = [];

  const oldestFirst = [...invoices].sort(
    (a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  for (const invoice of oldestFirst) {
    if (remainingPaisa <= 0) break;
    const totalPaisa = toPaisa(invoice.total);
    const paidPaisa = toPaisa(invoice.paidAmount);
    const invoiceDuePaisa = Math.max(0, totalPaisa - paidPaisa);
    if (invoiceDuePaisa <= 0) continue;
    const appliedPaisa = Math.min(invoiceDuePaisa, remainingPaisa);
    const newPaidPaisa = paidPaisa + appliedPaisa;
    settled.push({
      id: invoice.id,
      newPaid: fromPaisa(newPaidPaisa),
      status: newPaidPaisa >= totalPaisa ? "PAID" : "PARTIAL",
    });
    remainingPaisa -= appliedPaisa;
  }

  return {
    settled,
    totalApplied: fromPaisa(amountPaisa - remainingPaisa),
    remaining: fromPaisa(remainingPaisa),
  };
}

/**
 * How much of a manual due collection can actually be taken: the
 * amount asked for, rounded to the paisa and clamped to the
 * customer's outstanding due. Zero when nothing is owed or the
 * amount rounds to nothing.
 */
export function collectablePaisa(amount: number, dueAmount: number): number {
  return Math.max(0, Math.min(toPaisa(amount), toPaisa(dueAmount)));
}
