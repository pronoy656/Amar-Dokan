import { describe, expect, it } from "vitest";
import {
  applyReturn,
  invoiceStatus,
  remainingReturnable,
  returnAmountPaisa,
} from "./returns";

describe("remainingReturnable", () => {
  it("is sold minus already returned", () => {
    expect(remainingReturnable(5, 2)).toBe(3);
    expect(remainingReturnable(5, 0)).toBe(5);
    expect(remainingReturnable(5, 5)).toBe(0);
  });

  it("never goes negative", () => {
    expect(remainingReturnable(2, 5)).toBe(0);
  });
});

describe("returnAmountPaisa", () => {
  it("multiplies unit price by quantity in exact paisa", () => {
    expect(returnAmountPaisa(19.99, 3)).toBe(5997);
    expect(returnAmountPaisa("250.50", 2)).toBe(50100);
  });
});

describe("invoiceStatus", () => {
  it("is PAID when paid covers the total, including a zero total", () => {
    expect(invoiceStatus(10000, 10000)).toBe("PAID");
    expect(invoiceStatus(0, 0)).toBe("PAID");
  });

  it("is PARTIAL when something is paid but due remains", () => {
    expect(invoiceStatus(10000, 4000)).toBe("PARTIAL");
  });

  it("is DUE when nothing is paid", () => {
    expect(invoiceStatus(10000, 0)).toBe("DUE");
  });
});

describe("applyReturn", () => {
  it("unpaid invoice: full return comes off the due balance", () => {
    // Total ৳1000, nothing paid, return ৳300.
    const outcome = applyReturn({
      totalPaisa: 100000,
      paidPaisa: 0,
      returnPaisa: 30000,
    });
    expect(outcome.newTotalPaisa).toBe(70000);
    expect(outcome.newPaidPaisa).toBe(0);
    expect(outcome.status).toBe("DUE");
    expect(outcome.dueReductionPaisa).toBe(30000);
  });

  it("partially paid: return within the due part leaves paid untouched", () => {
    // Total ৳1000, paid ৳400, due ৳600; return ৳300.
    const outcome = applyReturn({
      totalPaisa: 100000,
      paidPaisa: 40000,
      returnPaisa: 30000,
    });
    expect(outcome.newTotalPaisa).toBe(70000);
    expect(outcome.newPaidPaisa).toBe(40000);
    expect(outcome.status).toBe("PARTIAL");
    expect(outcome.dueReductionPaisa).toBe(30000);
  });

  it("return exactly covering the due makes the invoice PAID", () => {
    // Total ৳1000, paid ৳400, due ৳600; return ৳600.
    const outcome = applyReturn({
      totalPaisa: 100000,
      paidPaisa: 40000,
      returnPaisa: 60000,
    });
    expect(outcome.newTotalPaisa).toBe(40000);
    expect(outcome.newPaidPaisa).toBe(40000);
    expect(outcome.status).toBe("PAID");
    expect(outcome.dueReductionPaisa).toBe(60000);
  });

  it("return beyond the due clamps paid; only the due part reduces due", () => {
    // Total ৳1000, paid ৳400, due ৳600; return ৳800.
    // New total ৳200, paid clamped ৳400 -> ৳200 (৳200 refund owed),
    // due reduction is only the ৳600 that was still unpaid.
    const outcome = applyReturn({
      totalPaisa: 100000,
      paidPaisa: 40000,
      returnPaisa: 80000,
    });
    expect(outcome.newTotalPaisa).toBe(20000);
    expect(outcome.newPaidPaisa).toBe(20000);
    expect(outcome.status).toBe("PAID");
    expect(outcome.dueReductionPaisa).toBe(60000);
  });

  it("fully paid invoice: return is all refund, due untouched", () => {
    const outcome = applyReturn({
      totalPaisa: 100000,
      paidPaisa: 100000,
      returnPaisa: 25000,
    });
    expect(outcome.newTotalPaisa).toBe(75000);
    expect(outcome.newPaidPaisa).toBe(75000);
    expect(outcome.status).toBe("PAID");
    expect(outcome.dueReductionPaisa).toBe(0);
  });

  it("returning everything zeroes the invoice and marks it PAID", () => {
    const outcome = applyReturn({
      totalPaisa: 50000,
      paidPaisa: 20000,
      returnPaisa: 50000,
    });
    expect(outcome.newTotalPaisa).toBe(0);
    expect(outcome.newPaidPaisa).toBe(0);
    expect(outcome.status).toBe("PAID");
    expect(outcome.dueReductionPaisa).toBe(30000);
  });
});

describe("applyReturn edge cases", () => {
  it("clamps a return larger than the invoice total to zero", () => {
    // Defensive: quantity checks should prevent this, but the math
    // must never produce a negative total or due reduction.
    const outcome = applyReturn({
      totalPaisa: 50000,
      paidPaisa: 20000,
      returnPaisa: 80000,
    });
    expect(outcome.newTotalPaisa).toBe(0);
    expect(outcome.newPaidPaisa).toBe(0);
    expect(outcome.status).toBe("PAID");
    expect(outcome.dueReductionPaisa).toBe(30000);
  });

  it("a zero return changes nothing", () => {
    const outcome = applyReturn({
      totalPaisa: 50000,
      paidPaisa: 20000,
      returnPaisa: 0,
    });
    expect(outcome).toEqual({
      newTotalPaisa: 50000,
      newPaidPaisa: 20000,
      status: "PARTIAL",
      dueReductionPaisa: 0,
    });
  });

  it("one paisa of due left after a return stays PARTIAL", () => {
    const outcome = applyReturn({
      totalPaisa: 10000,
      paidPaisa: 9999,
      returnPaisa: 0,
    });
    expect(outcome.status).toBe("PARTIAL");
    const settled = applyReturn({
      totalPaisa: 10000,
      paidPaisa: 9999,
      returnPaisa: 1,
    });
    expect(settled.status).toBe("PAID");
    expect(settled.dueReductionPaisa).toBe(1);
  });
});
