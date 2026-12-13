import { describe, expect, it } from "vitest";
import {
  collectablePaisa,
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

describe("settleInvoicesOldestFirst edge cases", () => {
  it("settles paisa amounts exactly, without float drift", () => {
    const result = settleInvoicesOldestFirst(
      [
        invoice("a", 0.1, 0, "2026-12-01"),
        invoice("b", 0.1, 0, "2026-12-02"),
        invoice("c", 0.1, 0, "2026-12-03"),
      ],
      0.3
    );
    expect(result.settled).toHaveLength(3);
    expect(result.totalApplied).toBe(0.3);
    expect(result.remaining).toBe(0);
  });

  it("applies a sub-taka remainder as PARTIAL on the next invoice", () => {
    const result = settleInvoicesOldestFirst(
      [
        invoice("a", 100.25, 100, "2026-12-01"),
        invoice("b", 50, 0, "2026-12-02"),
      ],
      0.5
    );
    expect(result.settled).toEqual([
      { id: "a", newPaid: 100.25, status: "PAID" },
      { id: "b", newPaid: 0.25, status: "PARTIAL" },
    ]);
    expect(result.remaining).toBe(0);
  });

  it("settles nothing for a negative amount and reports no applied money", () => {
    const result = settleInvoicesOldestFirst(
      [invoice("a", 200, 0, "2026-12-01")],
      -100
    );
    expect(result.settled).toEqual([]);
    expect(result.totalApplied).toBe(0);
    expect(result.remaining).toBe(0);
  });

  it("skips overpaid and zero-total invoices", () => {
    const result = settleInvoicesOldestFirst(
      [
        invoice("over", 100, 150, "2026-12-01"),
        invoice("zero", 0, 0, "2026-12-02"),
        invoice("open", 100, 0, "2026-12-03"),
      ],
      100
    );
    expect(result.settled).toEqual([
      { id: "open", newPaid: 100, status: "PAID" },
    ]);
  });

  it("keeps input order for invoices created at the same moment", () => {
    const result = settleInvoicesOldestFirst(
      [
        invoice("first", 100, 0, "2026-12-01T10:00:00Z"),
        invoice("second", 100, 0, "2026-12-01T10:00:00Z"),
      ],
      100
    );
    expect(result.settled).toEqual([
      { id: "first", newPaid: 100, status: "PAID" },
    ]);
  });

  it("handles an empty invoice list", () => {
    const result = settleInvoicesOldestFirst([], 500);
    expect(result.settled).toEqual([]);
    expect(result.totalApplied).toBe(0);
    expect(result.remaining).toBe(500);
  });
});

describe("collectablePaisa", () => {
  it("clamps the collection to the outstanding due", () => {
    expect(collectablePaisa(500, 300.25)).toBe(30025);
    expect(collectablePaisa(100.5, 300)).toBe(10050);
  });

  it("is zero when nothing is owed or the amount is not positive", () => {
    expect(collectablePaisa(500, 0)).toBe(0);
    expect(collectablePaisa(0, 500)).toBe(0);
    expect(collectablePaisa(-50, 500)).toBe(0);
  });
});
