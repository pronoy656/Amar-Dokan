import { describe, expect, it } from "vitest";
import {
  aggregateProductSales,
  buildInvoicesCsv,
  escapeCsvField,
  rankProducts,
  resolveReportRange,
} from "./reports";

// Local noon on 13 Dec 2026 — mid-month, so every preset is distinct.
const now = new Date(2026, 11, 13, 12, 0, 0);

describe("resolveReportRange", () => {
  it("defaults to month-to-date", () => {
    const range = resolveReportRange({}, now);
    expect(range.preset).toBe("month");
    expect(range.fromParam).toBe("2026-12-01");
    expect(range.toParam).toBe("2026-12-13");
    expect(range.toExclusive).toEqual(new Date(2026, 11, 14));
  });

  it("resolves today and last 7 days", () => {
    const today = resolveReportRange({ preset: "today" }, now);
    expect(today.fromParam).toBe("2026-12-13");
    expect(today.toParam).toBe("2026-12-13");

    const week = resolveReportRange({ preset: "7d" }, now);
    expect(week.fromParam).toBe("2026-12-07");
    expect(week.toParam).toBe("2026-12-13");
  });

  it("includes both ends of a custom range", () => {
    const range = resolveReportRange(
      { from: "2026-11-01", to: "2026-11-30" },
      now
    );
    expect(range.preset).toBe("custom");
    expect(range.from).toEqual(new Date(2026, 10, 1));
    // Exclusive bound is the day after the picked end date.
    expect(range.toExclusive).toEqual(new Date(2026, 11, 1));
    expect(range.toParam).toBe("2026-11-30");
  });

  it("swaps a reversed custom range instead of rejecting it", () => {
    const range = resolveReportRange(
      { from: "2026-11-30", to: "2026-11-01" },
      now
    );
    expect(range.fromParam).toBe("2026-11-01");
    expect(range.toParam).toBe("2026-11-30");
  });

  it("falls back to month-to-date on invalid dates", () => {
    for (const params of [
      { from: "2026-02-30", to: "2026-03-01" },
      { from: "not-a-date", to: "2026-03-01" },
      { from: "2026-03-01" },
      { preset: "custom" },
      { preset: "bogus" },
    ]) {
      expect(resolveReportRange(params, now).preset).toBe("month");
    }
  });
});

describe("aggregateProductSales / rankProducts", () => {
  const groups = [
    { productId: "rice", price: "60.50", quantity: 10 },
    // Same product at an older price — must fold into one row.
    { productId: "rice", price: "58.00", quantity: 5 },
    { productId: "oil", price: "190.00", quantity: 4 },
    { productId: "salt", price: "35.25", quantity: 15 },
  ];

  it("folds price groups into exact paisa revenue", () => {
    const products = aggregateProductSales(groups);
    const rice = products.find((p) => p.productId === "rice");
    expect(rice).toEqual({
      productId: "rice",
      quantity: 15,
      revenuePaisa: 60500 + 29000,
    });
  });

  it("ranks by quantity and by revenue independently", () => {
    const products = aggregateProductSales(groups);
    // rice and salt tie at 15 units; productId breaks the tie.
    expect(rankProducts(products, "quantity").map((p) => p.productId)).toEqual(
      ["rice", "salt", "oil"]
    );
    expect(
      rankProducts(products, "revenuePaisa").map((p) => p.productId)
    ).toEqual(["rice", "oil", "salt"]);
  });

  it("honours the limit", () => {
    const products = aggregateProductSales(groups);
    expect(rankProducts(products, "quantity", 2)).toHaveLength(2);
  });
});

describe("escapeCsvField / buildInvoicesCsv", () => {
  it("quotes commas, quotes and newlines", () => {
    expect(escapeCsvField("Rahim, Karim")).toBe('"Rahim, Karim"');
    expect(escapeCsvField('Say "hi"')).toBe('"Say ""hi"""');
    expect(escapeCsvField("plain")).toBe("plain");
  });

  it("guards against spreadsheet formula injection", () => {
    expect(escapeCsvField("=2+5")).toBe("'=2+5");
    expect(escapeCsvField("@SUM(A1)")).toBe("'@SUM(A1)");
  });

  it("builds a header plus one row per invoice", () => {
    const csv = buildInvoicesCsv([
      {
        invoiceNo: "INV-1001",
        createdAt: new Date(2026, 11, 13, 10, 30),
        customerName: "Rahim, Karim",
        total: "1250.5",
        paidAmount: 1000,
        status: "PARTIAL",
      },
      {
        invoiceNo: "INV-1002",
        createdAt: new Date(2026, 11, 13, 11, 0),
        customerName: null,
        total: 200,
        paidAmount: 200,
        status: "PAID",
      },
    ]);
    expect(csv).toBe(
      "invoiceNo,date,customer,total,paid,status\r\n" +
        'INV-1001,2026-12-13,"Rahim, Karim",1250.50,1000.00,PARTIAL\r\n' +
        "INV-1002,2026-12-13,Walk-in customer,200.00,200.00,PAID\r\n"
    );
  });

  it("still emits the header when there are no invoices", () => {
    expect(buildInvoicesCsv([])).toBe(
      "invoiceNo,date,customer,total,paid,status\r\n"
    );
  });
});
