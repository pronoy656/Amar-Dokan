import { describe, expect, it } from "vitest";
import {
  aggregateProductSales,
  applyProductReturns,
  buildInvoicesCsv,
  escapeCsvField,
  rankProducts,
  resolveReportRange,
} from "./reports";

// Noon on 13 Dec 2026 in Dhaka (06:00 UTC) — mid-month, so every
// preset is distinct. Written as a UTC instant on purpose: ranges
// must follow the Dhaka calendar, not the server's timezone.
const now = new Date("2026-12-13T06:00:00.000Z");

describe("resolveReportRange", () => {
  it("defaults to month-to-date", () => {
    const range = resolveReportRange({}, now);
    expect(range.preset).toBe("month");
    expect(range.fromParam).toBe("2026-12-01");
    expect(range.toParam).toBe("2026-12-13");
    // Dhaka midnight starting 14 Dec is 13 Dec 18:00 UTC.
    expect(range.from.toISOString()).toBe("2026-11-30T18:00:00.000Z");
    expect(range.toExclusive.toISOString()).toBe("2026-12-13T18:00:00.000Z");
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
    expect(range.from.toISOString()).toBe("2026-10-31T18:00:00.000Z");
    // Exclusive bound is Dhaka midnight after the picked end date.
    expect(range.toExclusive.toISOString()).toBe("2026-11-30T18:00:00.000Z");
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

describe("resolveReportRange Dhaka boundaries", () => {
  it("counts the hours after Dhaka midnight as the new day", () => {
    // 2026-12-13 01:30 Dhaka = 2026-12-12 19:30 UTC. A UTC server
    // using local days would call this "today = 12 Dec".
    const early = new Date("2026-12-12T19:30:00.000Z");
    const range = resolveReportRange({ preset: "today" }, early);
    expect(range.fromParam).toBe("2026-12-13");
    expect(range.toParam).toBe("2026-12-13");
  });

  it("rolls month-to-date over at Dhaka midnight on the 1st", () => {
    // 2027-01-01 00:30 Dhaka = 2026-12-31 18:30 UTC.
    const newYear = new Date("2026-12-31T18:30:00.000Z");
    const range = resolveReportRange({}, newYear);
    expect(range.fromParam).toBe("2027-01-01");
    expect(range.toParam).toBe("2027-01-01");
  });

  it("resolves a single-day custom range", () => {
    const range = resolveReportRange(
      { from: "2026-12-13", to: "2026-12-13" },
      now
    );
    expect(range.from.toISOString()).toBe("2026-12-12T18:00:00.000Z");
    expect(range.toExclusive.toISOString()).toBe("2026-12-13T18:00:00.000Z");
  });

  it("accepts a leap day and rejects it in a non-leap year", () => {
    expect(
      resolveReportRange({ from: "2028-02-29", to: "2028-02-29" }, now)
        .preset
    ).toBe("custom");
    expect(
      resolveReportRange({ from: "2026-02-29", to: "2026-03-01" }, now)
        .preset
    ).toBe("month");
  });

  it("7d spans exactly seven Dhaka days including today", () => {
    const range = resolveReportRange({ preset: "7d" }, now);
    expect(
      (range.toExclusive.getTime() - range.from.getTime()) / 86_400_000
    ).toBe(7);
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
    expect(escapeCsvField("+2+5")).toBe("'+2+5");
    expect(escapeCsvField("-2+5")).toBe("'-2+5");
  });

  it("guards formulas hidden behind leading whitespace", () => {
    // Some spreadsheet apps trim leading spaces before deciding a
    // cell is a formula, so the guard must look past them.
    expect(escapeCsvField(" =2+5")).toBe("' =2+5");
    expect(escapeCsvField("  @SUM(A1)")).toBe("'  @SUM(A1)");
    expect(escapeCsvField("\t=2+5")).toBe("'\t=2+5");
    expect(escapeCsvField("|2+5")).toBe("'|2+5");
    // Ordinary names with spaces stay untouched.
    expect(escapeCsvField(" Rahim Uddin")).toBe(" Rahim Uddin");
  });

  it("builds a header plus one row per invoice", () => {
    const csv = buildInvoicesCsv([
      {
        invoiceNo: "INV-1001",
        createdAt: new Date("2026-12-13T04:30:00.000Z"), // 10:30 Dhaka
        customerName: "Rahim, Karim",
        total: "1250.5",
        paidAmount: 1000,
        status: "PARTIAL",
      },
      {
        invoiceNo: "INV-1002",
        createdAt: new Date("2026-12-12T19:00:00.000Z"), // 01:00 Dhaka on the 13th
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

describe("applyProductReturns", () => {
  const products = [
    { productId: "rice", quantity: 15, revenuePaisa: 89500 },
    { productId: "oil", quantity: 4, revenuePaisa: 76000 },
  ];

  it("nets returned units and revenue out of the period", () => {
    const net = applyProductReturns(products, [
      { productId: "rice", quantity: 5, amount: "290.00" },
    ]);
    expect(net).toEqual([
      { productId: "rice", quantity: 10, revenuePaisa: 60500 },
      { productId: "oil", quantity: 4, revenuePaisa: 76000 },
    ]);
  });

  it("drops a product returned in full", () => {
    const net = applyProductReturns(products, [
      { productId: "oil", quantity: 4, amount: "760.00" },
    ]);
    expect(net.map((row) => row.productId)).toEqual(["rice"]);
  });

  it("clamps away returns whose sale fell in an earlier period", () => {
    const net = applyProductReturns(products, [
      { productId: "rice", quantity: 20, amount: "1200.00" },
      { productId: "ghost", quantity: 1, amount: "10.00" },
    ]);
    expect(net.map((row) => row.productId)).toEqual(["oil"]);
  });

  it("returns the input untouched when there were no returns", () => {
    expect(applyProductReturns(products, [])).toBe(products);
  });
});
