import { describe, expect, it } from "vitest";
import { fromPaisa, lineTotalPaisa, saleTotals, toPaisa } from "./money";

describe("toPaisa / fromPaisa", () => {
  it("converts taka to integer paisa without float drift", () => {
    expect(toPaisa(19.99)).toBe(1999);
    expect(toPaisa(0.1)).toBe(10);
    expect(toPaisa("24.75")).toBe(2475);
  });

  it("round-trips back to taka", () => {
    expect(fromPaisa(5997)).toBe(59.97);
    expect(fromPaisa(0)).toBe(0);
    expect(fromPaisa(-150)).toBe(-1.5);
  });

  it("rounds half-up on the exact decimal text, not the float", () => {
    // 1.005 * 100 is 100.49999... in binary float; the decimal the
    // user typed must round to 101 paisa.
    expect(toPaisa("1.005")).toBe(101);
    expect(toPaisa(1.005)).toBe(101);
    expect(toPaisa("2.675")).toBe(268);
    expect(toPaisa("1.004")).toBe(100);
    expect(toPaisa("0.999")).toBe(100);
  });

  it("handles negatives, zero and Decimal-like objects", () => {
    expect(toPaisa("-1.005")).toBe(-101);
    expect(toPaisa("-0.50")).toBe(-50);
    expect(toPaisa(0)).toBe(0);
    expect(toPaisa({ toString: () => "1234.56" })).toBe(123456);
  });
});

describe("lineTotalPaisa", () => {
  it("computes 19.99 x 3 as exactly 5997 paisa", () => {
    // Float math gives 59.96999999999999 here — paisa math must not.
    expect(lineTotalPaisa(19.99, 3)).toBe(5997);
  });

  it("computes 0.1 x 3 as exactly 30 paisa", () => {
    expect(lineTotalPaisa(0.1, 3)).toBe(30);
  });
});

describe("saleTotals", () => {
  it("sums lines exactly and splits paid/due", () => {
    const totals = saleTotals(
      [
        { price: 19.99, quantity: 3 },
        { price: 0.1, quantity: 1 },
      ],
      30
    );
    expect(totals.total).toBe(60.07);
    expect(totals.paid).toBe(30);
    expect(totals.due).toBe(30.07);
  });

  it("clamps payment to the total", () => {
    const totals = saleTotals([{ price: 100, quantity: 1 }], 500);
    expect(totals.paid).toBe(100);
    expect(totals.due).toBe(0);
  });

  it("never lets a negative payment inflate the due past the total", () => {
    const totals = saleTotals([{ price: 100, quantity: 1 }], -50);
    expect(totals.paid).toBe(0);
    expect(totals.due).toBe(100);
  });

  it("handles an empty bill and exact-taka payment", () => {
    expect(saleTotals([], 100)).toEqual({ total: 0, paid: 0, due: 0 });
    expect(saleTotals([{ price: "0.10", quantity: 3 }], 0.3)).toEqual({
      total: 0.3,
      paid: 0.3,
      due: 0,
    });
  });
});
