/**
 * Money math in integer paisa (1 taka = 100 paisa).
 *
 * Floats cannot represent most decimals exactly (0.1 + 0.2 !== 0.3), so
 * multiplying a Decimal price by a quantity in floats can drift by a paisa.
 * Converting to integer paisa first makes every total exact.
 */

/** Convert a taka amount (number, string or Decimal-like) to integer paisa. */
export function toPaisa(amount: number | string | { toString(): string }): number {
  return Math.round(Number(amount.toString()) * 100);
}

/** Back to taka (a 2-decimal number, safe to store in Decimal(12, 2)). */
export function fromPaisa(paisa: number): number {
  return paisa / 100;
}

/** One bill line: price (taka) x quantity, in integer paisa. */
export function lineTotalPaisa(
  price: number | string | { toString(): string },
  quantity: number
): number {
  return toPaisa(price) * quantity;
}

export type SaleTotals = { total: number; paid: number; due: number };

/**
 * Bill totals from line prices, all in taka with exact 2 decimals.
 * `paidAmount` is clamped to the total and rounded to the paisa.
 */
export function saleTotals(
  lines: Array<{
    price: number | string | { toString(): string };
    quantity: number;
  }>,
  paidAmount: number
): SaleTotals {
  const totalPaisa = lines.reduce(
    (sum, line) => sum + lineTotalPaisa(line.price, line.quantity),
    0
  );
  const paidPaisa = Math.min(Math.round(paidAmount * 100), totalPaisa);
  return {
    total: fromPaisa(totalPaisa),
    paid: fromPaisa(paidPaisa),
    due: fromPaisa(totalPaisa - paidPaisa),
  };
}
