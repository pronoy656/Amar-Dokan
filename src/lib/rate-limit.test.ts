import { afterEach, describe, expect, it, vi } from "vitest";
import { clientIp, isRateLimited } from "./rate-limit";

afterEach(() => {
  vi.useRealTimers();
});

describe("isRateLimited", () => {
  it("allows up to the limit, then blocks", () => {
    const key = `test-limit-${Date.now()}`;
    expect(isRateLimited(key, 3, 60_000)).toBe(false);
    expect(isRateLimited(key, 3, 60_000)).toBe(false);
    expect(isRateLimited(key, 3, 60_000)).toBe(false);
    expect(isRateLimited(key, 3, 60_000)).toBe(true);
  });

  it("tracks keys independently", () => {
    const a = `test-a-${Date.now()}`;
    const b = `test-b-${Date.now()}`;
    expect(isRateLimited(a, 1, 60_000)).toBe(false);
    expect(isRateLimited(a, 1, 60_000)).toBe(true);
    expect(isRateLimited(b, 1, 60_000)).toBe(false);
  });

  it("resets after the window passes", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-13T00:00:00Z"));
    const key = "test-window";
    expect(isRateLimited(key, 1, 60_000)).toBe(false);
    expect(isRateLimited(key, 1, 60_000)).toBe(true);
    vi.setSystemTime(new Date("2026-12-13T00:01:00Z"));
    expect(isRateLimited(key, 1, 60_000)).toBe(false);
  });
});

describe("clientIp", () => {
  it("takes the first forwarded-for entry", () => {
    const request = new Request("https://example.com", {
      headers: { "x-forwarded-for": "203.0.113.7, 10.0.0.1" },
    });
    expect(clientIp(request)).toBe("203.0.113.7");
  });

  it("falls back to unknown without the header", () => {
    expect(clientIp(new Request("https://example.com"))).toBe("unknown");
  });
});
