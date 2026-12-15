import { afterEach, describe, expect, it, vi } from "vitest";
import {
  clearFailedAttempts,
  clientIp,
  isRateLimitExceeded,
  isRateLimited,
  recordFailedAttempt,
} from "./rate-limit";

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

describe("failure-only login limiting", () => {
  it("peeking never counts as an attempt", () => {
    const key = `login-peek-${Date.now()}`;
    for (let i = 0; i < 25; i += 1) {
      expect(isRateLimitExceeded(key, 10)).toBe(false);
    }
  });

  it("blocks after the limit of recorded failures", () => {
    const key = `login-fail-${Date.now()}`;
    for (let i = 0; i < 10; i += 1) recordFailedAttempt(key);
    expect(isRateLimitExceeded(key, 10)).toBe(true);
    expect(isRateLimitExceeded(key, 60)).toBe(false);
  });

  it("clearing on success resets the count", () => {
    const key = `login-clear-${Date.now()}`;
    for (let i = 0; i < 10; i += 1) recordFailedAttempt(key);
    expect(isRateLimitExceeded(key, 10)).toBe(true);
    clearFailedAttempts(key);
    expect(isRateLimitExceeded(key, 10)).toBe(false);
  });

  it("expires after the window", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-16T00:00:00Z"));
    const key = "login-window";
    for (let i = 0; i < 10; i += 1) recordFailedAttempt(key, 60_000);
    expect(isRateLimitExceeded(key, 10)).toBe(true);
    vi.setSystemTime(new Date("2026-12-16T00:01:00Z"));
    expect(isRateLimitExceeded(key, 10)).toBe(false);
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
