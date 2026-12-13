import { describe, expect, it } from "vitest";
import { applyInvoicePayment } from "./invoice-payment";

describe("applyInvoicePayment", () => {
  it("marks the invoice PAID when the payment covers the rest", () => {
    expect(
      applyInvoicePayment({
        totalPaisa: 100000,
        paidPaisa: 40000,
        amountPaisa: 60000,
      })
    ).toEqual({
      paymentPaisa: 60000,
      newPaidPaisa: 100000,
      status: "PAID",
      dueReductionPaisa: 60000,
    });
  });

  it("clamps an overpayment to the remaining due", () => {
    const outcome = applyInvoicePayment({
      totalPaisa: 50000,
      paidPaisa: 49999,
      amountPaisa: 100000,
    });
    expect(outcome?.paymentPaisa).toBe(1);
    expect(outcome?.newPaidPaisa).toBe(50000);
    expect(outcome?.status).toBe("PAID");
    expect(outcome?.dueReductionPaisa).toBe(1);
  });

  it("leaves the invoice PARTIAL on a part payment", () => {
    const outcome = applyInvoicePayment({
      totalPaisa: 100000,
      paidPaisa: 0,
      amountPaisa: 1,
    });
    expect(outcome?.status).toBe("PARTIAL");
    expect(outcome?.newPaidPaisa).toBe(1);
  });

  it("returns null when the invoice is already fully paid", () => {
    expect(
      applyInvoicePayment({
        totalPaisa: 50000,
        paidPaisa: 50000,
        amountPaisa: 1000,
      })
    ).toBeNull();
  });

  it("returns null for an overpaid invoice instead of applying more", () => {
    expect(
      applyInvoicePayment({
        totalPaisa: 50000,
        paidPaisa: 60000,
        amountPaisa: 1000,
      })
    ).toBeNull();
  });

  it("returns null for zero or negative amounts", () => {
    for (const amountPaisa of [0, -500]) {
      expect(
        applyInvoicePayment({
          totalPaisa: 50000,
          paidPaisa: 0,
          amountPaisa,
        })
      ).toBeNull();
    }
  });

  it("returns null for a zero-total invoice (already PAID)", () => {
    expect(
      applyInvoicePayment({ totalPaisa: 0, paidPaisa: 0, amountPaisa: 100 })
    ).toBeNull();
  });
});
