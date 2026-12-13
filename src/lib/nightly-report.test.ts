import { describe, expect, it } from "vitest";
import {
  dhakaDayRange,
  formatNightlyReport,
  selectLowStockItems,
  type NightlyReport,
} from "./nightly-report";

const base: NightlyReport = {
  shopName: "রহিম স্টোর",
  // Noon UTC is 18:00 in Dhaka — safely inside 13 Dec there.
  date: new Date("2026-12-13T12:00:00Z"),
  salesTotal: 12500,
  invoiceCount: 34,
  dueCollectedToday: 3200.5,
  totalOutstandingDue: 48250,
  lowStockItems: [
    { name: "চাল ৫ কেজি", stock: 2, unit: "bag" },
    { name: "তেল ১ লিটার", stock: 4, unit: "pcs" },
  ],
};

describe("formatNightlyReport", () => {
  it("names the shop and the Dhaka day, with grouped taka amounts", () => {
    const message = formatNightlyReport(base);
    expect(message).toContain("রহিম স্টোর-এর আজকের report (13 Dec 2026)");
    expect(message).toContain("আজকের মোট বিক্রি: ৳12,500");
    expect(message).toContain("আজকের ইনভয়েস: 34টি");
    expect(message).toContain("মোট বাকি বকেয়া: ৳48,250");
  });

  it("words due collected honestly: paid on today's invoices", () => {
    const message = formatNightlyReport(base);
    expect(message).toContain(
      "আজকের ইনভয়েসে পরিশোধিত (বাকি আদায়): ৳3,200.50"
    );
  });

  it("lists each low-stock item with its remaining stock", () => {
    const message = formatNightlyReport(base);
    expect(message).toContain("স্টক কম");
    expect(message).toContain("- চাল ৫ কেজি: মাত্র 2 bag বাকি");
    expect(message).toContain("- তেল ১ লিটার: মাত্র 4 pcs বাকি");
  });

  it("handles a zero day: no sales, no invoices, no due, stock fine", () => {
    const message = formatNightlyReport({
      ...base,
      salesTotal: 0,
      invoiceCount: 0,
      dueCollectedToday: 0,
      totalOutstandingDue: 0,
      lowStockItems: [],
    });
    expect(message).toContain("আজকের মোট বিক্রি: ৳0");
    expect(message).toContain("আজকের ইনভয়েস: 0টি");
    expect(message).toContain("আজকের ইনভয়েসে পরিশোধিত (বাকি আদায়): ৳0");
    expect(message).toContain("মোট বাকি বকেয়া: ৳0");
    expect(message).toContain("স্টক কম এমন পণ্য নেই।");
    expect(message).not.toContain("মাত্র");
  });

  it("uses the Dhaka calendar day, not the UTC one", () => {
    // 20:00 UTC on 13 Dec is already 02:00 on 14 Dec in Dhaka.
    const message = formatNightlyReport({
      ...base,
      date: new Date("2026-12-13T20:00:00Z"),
    });
    expect(message).toContain("(14 Dec 2026)");
  });
});

describe("selectLowStockItems", () => {
  const product = (name: string, stock: number, lowStockAlert: number) => ({
    name,
    stock,
    unit: "pcs",
    lowStockAlert,
  });

  it("keeps stock at or below the alert level, emptiest first", () => {
    const result = selectLowStockItems([
      product("plenty", 50, 5),
      product("at-alert", 5, 5),
      product("empty", 0, 5),
      product("just-above", 6, 5),
    ]);
    expect(result.map((item) => item.name)).toEqual(["empty", "at-alert"]);
  });

  it("caps the list at five by default", () => {
    const many = Array.from({ length: 8 }, (_, i) =>
      product(`p${i}`, i, 10)
    );
    expect(selectLowStockItems(many)).toHaveLength(5);
    expect(selectLowStockItems(many, 2)).toHaveLength(2);
  });
});

describe("dhakaDayRange", () => {
  it("bounds the Dhaka day containing the moment", () => {
    // 20:00 UTC 13 Dec = 02:00 Dhaka 14 Dec, so the range is the
    // 14th in Dhaka: 18:00 UTC 13 Dec to 18:00 UTC 14 Dec.
    const { from, toExclusive } = dhakaDayRange(
      new Date("2026-12-13T20:00:00Z")
    );
    expect(from.toISOString()).toBe("2026-12-13T18:00:00.000Z");
    expect(toExclusive.toISOString()).toBe("2026-12-14T18:00:00.000Z");
  });
});

describe("nightly report edge cases", () => {
  it("formats a refund-heavy day with negative net sales", () => {
    const message = formatNightlyReport({
      shopName: "রহিম স্টোর",
      date: new Date("2026-12-13T04:00:00.000Z"),
      salesTotal: "-250.50",
      invoiceCount: 1,
      dueCollectedToday: 0,
      totalOutstandingDue: "0.50",
      lowStockItems: [],
    });
    expect(message).toContain("-৳250.50");
    expect(message).toContain("৳0.50");
  });

  it("puts negative stock (oversold) first in the low-stock list", () => {
    const items = selectLowStockItems([
      { name: "Rice", stock: 2, unit: "kg", lowStockAlert: 5 },
      { name: "Oil", stock: -3, unit: "pcs", lowStockAlert: 5 },
      { name: "Salt", stock: 50, unit: "pcs", lowStockAlert: 5 },
    ]);
    expect(items.map((item) => item.name)).toEqual(["Oil", "Rice"]);
  });

  it("returns nothing for a zero limit", () => {
    expect(
      selectLowStockItems(
        [{ name: "Rice", stock: 0, unit: "kg", lowStockAlert: 5 }],
        0
      )
    ).toEqual([]);
  });
});
