/**
 * Pure oldest-first due settlement math, shared by gateway due
 * payments (confirmPayment) and manual due collections (collectDue).
 *
 * Takes open invoices (DUE/PARTIAL) and an amount, and works out
 * which invoice gets how much — oldest first — without touching the
 * database, so the logic can be unit-tested with fake invoice arrays.
 * Callers apply the returned `settled` rows inside their own
 * transaction.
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
  let remaining = Math.max(0, amount);
  const settled: SettledInvoice[] = [];

  const oldestFirst = [...invoices].sort(
    (a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  for (const invoice of oldestFirst) {
    if (remaining <= 0) break;
    const invoiceDue = Math.max(0, invoice.total - invoice.paidAmount);
    if (invoiceDue <= 0) continue;
    const applied = Math.min(invoiceDue, remaining);
    const newPaid = invoice.paidAmount + applied;
    settled.push({
      id: invoice.id,
      newPaid,
      status: newPaid >= invoice.total ? "PAID" : "PARTIAL",
    });
    remaining -= applied;
  }

  return {
    settled,
    totalApplied: amount - remaining,
    remaining,
  };
}
