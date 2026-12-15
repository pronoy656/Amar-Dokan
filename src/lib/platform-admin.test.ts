import { describe, expect, it } from "vitest";
import { isPlatformAdmin, parsePlatformAdminEmails } from "./platform-admin";

describe("parsePlatformAdminEmails", () => {
  it("returns an empty list when the env var is unset or empty", () => {
    expect(parsePlatformAdminEmails(undefined)).toEqual([]);
    expect(parsePlatformAdminEmails(null)).toEqual([]);
    expect(parsePlatformAdminEmails("")).toEqual([]);
    expect(parsePlatformAdminEmails("  , , ")).toEqual([]);
  });

  it("splits on commas and normalizes case and whitespace", () => {
    expect(
      parsePlatformAdminEmails(" Pronoy@Example.com , admin@amardokan.app ")
    ).toEqual(["pronoy@example.com", "admin@amardokan.app"]);
  });
});

describe("isPlatformAdmin", () => {
  const env = "pronoy@example.com, admin@amardokan.app";

  it("allows a listed email", () => {
    expect(isPlatformAdmin("pronoy@example.com", env)).toBe(true);
    expect(isPlatformAdmin("admin@amardokan.app", env)).toBe(true);
  });

  it("is case-insensitive and ignores surrounding whitespace", () => {
    expect(isPlatformAdmin("  PRONOY@Example.COM ", env)).toBe(true);
  });

  it("rejects an unlisted email", () => {
    expect(isPlatformAdmin("shopkeeper@example.com", env)).toBe(false);
  });

  it("rejects missing email or missing env var", () => {
    expect(isPlatformAdmin(undefined, env)).toBe(false);
    expect(isPlatformAdmin(null, env)).toBe(false);
    expect(isPlatformAdmin("", env)).toBe(false);
    expect(isPlatformAdmin("pronoy@example.com", undefined)).toBe(false);
    expect(isPlatformAdmin("pronoy@example.com", "")).toBe(false);
  });
});
