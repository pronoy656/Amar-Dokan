import { describe, expect, it } from "vitest";
import { newInvoiceNo } from "./invoice-no";

describe("newInvoiceNo", () => {
  it("matches the INV-<timestamp>-<random> format", () => {
    expect(newInvoiceNo()).toMatch(/^INV-[0-9A-Z]+-[0-9A-Z]{4}$/);
  });

  it("never repeats across 1,000 generated numbers", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 1000; i++) {
      seen.add(newInvoiceNo());
    }
    expect(seen.size).toBe(1000);
  });
});
