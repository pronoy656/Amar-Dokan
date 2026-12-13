import { describe, expect, it } from "vitest";
import { findProductBySku, isRepeatScan, normalizeBarcode } from "./barcode";

const products = [
  { id: "1", name: "Rice 5kg", sku: "8901234567890" },
  { id: "2", name: "Soybean Oil 1L", sku: "  OIL-001 " },
  { id: "3", name: "Loose Sugar", sku: null },
  { id: "4", name: "Tea 200g", sku: "" },
];

describe("normalizeBarcode", () => {
  it("trims surrounding whitespace", () => {
    expect(normalizeBarcode("  8901234567890 \n")).toBe("8901234567890");
  });
});

describe("findProductBySku", () => {
  it("matches a product by exact SKU", () => {
    expect(findProductBySku(products, "8901234567890")?.id).toBe("1");
  });

  it("trims the scanned code before matching", () => {
    expect(findProductBySku(products, "  8901234567890  ")?.id).toBe("1");
  });

  it("trims the stored SKU before matching", () => {
    expect(findProductBySku(products, "OIL-001")?.id).toBe("2");
  });

  it("is case-sensitive, like the barcode itself", () => {
    expect(findProductBySku(products, "oil-001")).toBeUndefined();
  });

  it("returns undefined when no product has that SKU", () => {
    expect(findProductBySku(products, "0000000000000")).toBeUndefined();
  });

  it("never matches products without a SKU", () => {
    expect(findProductBySku(products, "")).toBeUndefined();
    expect(findProductBySku(products, "   ")).toBeUndefined();
  });

  it("does not match a partial SKU", () => {
    expect(findProductBySku(products, "8901234")).toBeUndefined();
  });
});

describe("isRepeatScan", () => {
  it("ignores the same code inside the window", () => {
    expect(isRepeatScan({ code: "ABC", at: 1000 }, "ABC", 2000)).toBe(true);
  });

  it("allows the same code again after the window", () => {
    expect(isRepeatScan({ code: "ABC", at: 1000 }, "ABC", 2500)).toBe(false);
  });

  it("never ignores a different code", () => {
    expect(isRepeatScan({ code: "ABC", at: 1000 }, "XYZ", 1100)).toBe(false);
  });

  it("allows the first scan when there is no previous one", () => {
    expect(isRepeatScan(null, "ABC", 1000)).toBe(false);
  });
});

describe("isRepeatScan boundaries", () => {
  it("allows the same code again at exactly the window edge", () => {
    const last = { code: "8901234", at: 10_000 };
    expect(isRepeatScan(last, "8901234", 10_000 + 1499)).toBe(true);
    expect(isRepeatScan(last, "8901234", 10_000 + 1500)).toBe(false);
  });

  it("treats a whitespace-padded rescan as the same code", () => {
    const last = { code: "8901234", at: 10_000 };
    expect(isRepeatScan(last, " 8901234 ", 10_500)).toBe(true);
  });

  it("honours a custom window", () => {
    const last = { code: "8901234", at: 0 };
    expect(isRepeatScan(last, "8901234", 400, 500)).toBe(true);
    expect(isRepeatScan(last, "8901234", 600, 500)).toBe(false);
  });
});
