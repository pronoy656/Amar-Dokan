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
});
