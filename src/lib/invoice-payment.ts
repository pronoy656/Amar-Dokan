import { invoiceStatus, type InvoiceStatusValue } from "./returns";

/**
 * Pure math for recording a payment against one invoice, all in
 * integer paisa. Extracted from recordInvoicePayment so the
 * clamping and status rules are unit-testable without a database.
 */

export type InvoicePaymentOutcome = {
  /** Amount actually applied (clamped to the remaining due). */
  paymentPaisa: number;
  /** Invoice paidAmount after this payment. */
  newPaidPaisa: number;
  /** Recomputed invoice status. */
  status: InvoiceStatusValue;
  /** What comes off the customer's due balance — the applied amount. */
  dueReductionPaisa: number;
};

/**
 * Applies a payment amount to an invoice's total/paid (paisa in,
 * paisa out). Returns null when there is nothing to apply: the
 * invoice is already fully paid (or overpaid), or the amount is
 * zero/negative after paisa rounding.
 */
export function applyInvoicePayment(input: {
  totalPaisa: number;
  paidPaisa: number;
  amountPaisa: number;
}): InvoicePaymentOutcome | null {
  const remainingPaisa = input.totalPaisa - input.paidPaisa;
  if (remainingPaisa <= 0 || input.amountPaisa <= 0) {
    return null;
  }
  const paymentPaisa = Math.min(input.amountPaisa, remainingPaisa);
  const newPaidPaisa = input.paidPaisa + paymentPaisa;
  return {
    paymentPaisa,
    newPaidPaisa,
    status: invoiceStatus(input.totalPaisa, newPaidPaisa),
    dueReductionPaisa: paymentPaisa,
  };
}
