import { describe, expect, it } from "vitest";
import { isProtectedApi, isProtectedPage } from "./proxy-routes";

describe("isProtectedPage", () => {
  it("guards every dashboard page including billing and admin", () => {
    for (const path of [
      "/dashboard",
      "/products",
      "/sales",
      "/invoices/abc",
      "/customers",
      "/expenses",
      "/reports",
      "/admin",
      "/billing",
      "/platform-admin",
    ]) {
      expect(isProtectedPage(path)).toBe(true);
    }
  });

  it("leaves public pages open", () => {
    for (const path of ["/", "/login", "/register", "/portal", "/forgot-password"]) {
      expect(isProtectedPage(path)).toBe(false);
    }
  });

  it("does not match lookalike prefixes", () => {
    expect(isProtectedPage("/administrator")).toBe(false);
    expect(isProtectedPage("/billing-info")).toBe(false);
    expect(isProtectedPage("/platform-administrator")).toBe(false);
  });
});

describe("isProtectedApi", () => {
  it("guards session-only API routes", () => {
    expect(isProtectedApi("/api/admin/shop")).toBe(true);
    expect(isProtectedApi("/api/reports/export")).toBe(true);
    expect(isProtectedApi("/api/payments/subscription")).toBe(true);
  });

  it("keeps payment callbacks, portal and cron public", () => {
    for (const path of [
      "/api/payments/callback/success",
      "/api/payments/ipn",
      "/api/payments/due",
      "/api/portal",
      "/api/portal/send-otp",
      "/api/portal/verify-otp",
      "/api/cron/nightly-report",
      "/api/auth/register",
      "/api/auth/callback/credentials",
    ]) {
      expect(isProtectedApi(path)).toBe(false);
    }
  });
});
