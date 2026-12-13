/**
 * Money math in integer paisa (1 taka = 100 paisa).
 *
 * Floats cannot represent most decimals exactly (0.1 + 0.2 !== 0.3), so
 * multiplying a Decimal price by a quantity in floats can drift by a paisa.
 * Converting to integer paisa first makes every total exact.
 */

/**
 * Convert a taka amount (number, string or Decimal-like) to integer
 * paisa. Plain decimal text is parsed digit by digit, so "1.005"
 * rounds half-up to 101 paisa instead of drifting through binary
 * floats (1.005 * 100 is 100.49999... in float, which rounds to
 * 100). Anything that is not plain decimal text (exponent form,
 * etc.) falls back to float rounding.
 */
export function toPaisa(amount: number | string | { toString(): string }): number {
  const text = amount.toString().trim();
  const match = /^([+-]?)(\d+)(?:\.(\d+))?$/.exec(text);
  if (!match) {
    return Math.round(Number(text) * 100);
  }
  const [, sign, whole, fraction = ""] = match;
  const paisaDigits = (fraction + "00").slice(0, 2);
  let paisa = Number(whole) * 100 + Number(paisaDigits);
  // Third decimal digit decides the half-up rounding of the paisa.
  if (fraction.length > 2 && fraction[2] >= "5") {
    paisa += 1;
  }
  return sign === "-" ? -paisa : paisa;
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
  // Clamp both ways: overpayment is capped at the total, and a
  // negative "payment" can never inflate the due past the total.
  const paidPaisa = Math.max(
    0,
    Math.min(Math.round(paidAmount * 100), totalPaisa)
  );
  return {
    total: fromPaisa(totalPaisa),
    paid: fromPaisa(paidPaisa),
    due: fromPaisa(totalPaisa - paidPaisa),
  };
}
