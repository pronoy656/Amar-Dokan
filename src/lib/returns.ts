import { lineTotalPaisa } from "./money";

/**
 * Sale return (ফেরত) math, all in integer paisa.
 *
 * A return takes items back into stock and shrinks the invoice total.
 * The tricky part is the money split: part of the returned amount may
 * already have been paid (that part is a refund the shop owes back,
 * handled by clamping paidAmount down to the new total) and part may
 * still be due (বাকি) — only that unpaid part reduces the customer's
 * due balance.
 */

export type InvoiceStatusValue = "PAID" | "PARTIAL" | "DUE";

/** How many more of a sold item can still be returned. Never negative. */
export function remainingReturnable(
  soldQuantity: number,
  alreadyReturnedQuantity: number
): number {
  return Math.max(0, soldQuantity - alreadyReturnedQuantity);
}

/** Return value in paisa: invoice unit price x returned quantity. */
export function returnAmountPaisa(
  unitPrice: number | string | { toString(): string },
  quantity: number
): number {
  return lineTotalPaisa(unitPrice, quantity);
}

/** Invoice status from total/paid, both in paisa. A zero total is PAID. */
export function invoiceStatus(
  totalPaisa: number,
  paidPaisa: number
): InvoiceStatusValue {
  if (paidPaisa >= totalPaisa) return "PAID";
  if (paidPaisa > 0) return "PARTIAL";
  return "DUE";
}

export type ReturnOutcome = {
  /** Invoice total after the return, in paisa (never below 0). */
  newTotalPaisa: number;
  /** paidAmount clamped to the new total, in paisa. */
  newPaidPaisa: number;
  /** Recomputed invoice status. */
  status: InvoiceStatusValue;
  /**
   * Unpaid (বাকি) portion of the return, in paisa — this is what comes
   * off the customer's due balance. The already-paid portion does not
   * touch due; it is settled by the paidAmount clamp above.
   */
  dueReductionPaisa: number;
};

/**
 * Applies a return amount to an invoice's total/paid (paisa in,
 * paisa out). Pure — the server action persists the result.
 */
export function applyReturn(input: {
  totalPaisa: number;
  paidPaisa: number;
  returnPaisa: number;
}): ReturnOutcome {
  const newTotalPaisa = Math.max(0, input.totalPaisa - input.returnPaisa);
  const newPaidPaisa = Math.min(input.paidPaisa, newTotalPaisa);
  const dueBeforePaisa = Math.max(0, input.totalPaisa - input.paidPaisa);
  const dueAfterPaisa = newTotalPaisa - newPaidPaisa;
  return {
    newTotalPaisa,
    newPaidPaisa,
    status: invoiceStatus(newTotalPaisa, newPaidPaisa),
    dueReductionPaisa: Math.max(0, dueBeforePaisa - dueAfterPaisa),
  };
}
