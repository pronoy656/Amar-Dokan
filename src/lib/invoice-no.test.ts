import { describe, expect, it } from "vitest";
import { newInvoiceNo } from "./invoice-no";

describe("newInvoiceNo", () => {
  it("matches the INV-<timestamp>-<counter+random> format", () => {
    expect(newInvoiceNo()).toMatch(/^INV-[0-9A-Z]+-[0-9A-Z]{8}$/);
  });

  it("never repeats across 10,000 generated numbers", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 10_000; i++) {
      seen.add(newInvoiceNo());
    }
    expect(seen.size).toBe(10_000);
  });
});
