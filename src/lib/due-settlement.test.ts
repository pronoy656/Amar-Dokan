import { describe, expect, it } from "vitest";
import {
  settleInvoicesOldestFirst,
  type OpenInvoiceInput,
} from "./due-settlement";

function invoice(
  id: string,
  total: number,
  paidAmount: number,
  createdAt: string
): OpenInvoiceInput {
  return { id, total, paidAmount, createdAt };
}

describe("settleInvoicesOldestFirst", () => {
  it("settles the oldest invoice first", () => {
    const result = settleInvoicesOldestFirst(
      [
        invoice("new", 500, 0, "2026-12-10"),
        invoice("old", 500, 0, "2026-12-01"),
      ],
      500
    );
    expect(result.settled).toEqual([
      { id: "old", newPaid: 500, status: "PAID" },
    ]);
    expect(result.remaining).toBe(0);
  });

  it("splits a payment across invoices, oldest first", () => {
    const result = settleInvoicesOldestFirst(
      [
        invoice("a", 300, 0, "2026-12-01"),
        invoice("b", 400, 100, "2026-12-05"),
      ],
      500
    );
    expect(result.settled).toEqual([
      { id: "a", newPaid: 300, status: "PAID" },
      { id: "b", newPaid: 300, status: "PARTIAL" },
    ]);
    expect(result.totalApplied).toBe(500);
    expect(result.remaining).toBe(0);
  });

  it("leaves leftover money when the payment exceeds the dues", () => {
    const result = settleInvoicesOldestFirst(
      [invoice("a", 200, 0, "2026-12-01")],
      500
    );
    expect(result.settled).toEqual([
      { id: "a", newPaid: 200, status: "PAID" },
    ]);
    expect(result.totalApplied).toBe(200);
    expect(result.remaining).toBe(300);
  });

  it("settles nothing for a zero amount", () => {
    const result = settleInvoicesOldestFirst(
      [invoice("a", 200, 0, "2026-12-01")],
      0
    );
    expect(result.settled).toEqual([]);
    expect(result.remaining).toBe(0);
  });

  it("skips invoices that are already fully paid", () => {
    const result = settleInvoicesOldestFirst(
      [
        invoice("paid", 200, 200, "2026-12-01"),
        invoice("open", 200, 0, "2026-12-02"),
      ],
      200
    );
    expect(result.settled).toEqual([
      { id: "open", newPaid: 200, status: "PAID" },
    ]);
  });
});
