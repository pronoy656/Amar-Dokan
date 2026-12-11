import { describe, expect, it } from "vitest";
import { normalizePhone } from "./phone";

describe("normalizePhone", () => {
  it("leaves an 11-digit 01 number unchanged", () => {
    expect(normalizePhone("01811111111")).toBe("01811111111");
  });

  it("converts +880 to the 01 form", () => {
    expect(normalizePhone("+8801811111111")).toBe("01811111111");
  });

  it("converts a bare 880 prefix to the 01 form", () => {
    expect(normalizePhone("8801811111111")).toBe("01811111111");
  });

  it("strips spaces, dashes and brackets", () => {
    expect(normalizePhone("0181-111 1111")).toBe("01811111111");
    expect(normalizePhone("(01811) 111111")).toBe("01811111111");
  });

  it("does not touch numbers that are already canonical", () => {
    expect(normalizePhone("01733333333")).toBe("01733333333");
  });
});
