import { describe, expect, it } from "vitest";
import {
  canAccess,
  canDelete,
  canInviteStaff,
  canSendReminders,
  isOwner,
} from "./roles";

describe("canAccess", () => {
  it("lets the owner open every area", () => {
    for (const area of [
      "dashboard",
      "sales",
      "products",
      "customers",
      "invoices",
      "expenses",
      "reports",
      "admin",
      "billing",
    ] as const) {
      expect(canAccess("OWNER", area)).toBe(true);
    }
  });

  it("keeps staff out of admin and billing", () => {
    expect(canAccess("STAFF", "admin")).toBe(false);
    expect(canAccess("STAFF", "billing")).toBe(false);
  });

  it("lets staff do the day-to-day counter work", () => {
    for (const area of [
      "dashboard",
      "sales",
      "products",
      "customers",
      "invoices",
      "expenses",
      "reports",
    ] as const) {
      expect(canAccess("STAFF", area)).toBe(true);
    }
  });
});

describe("canDelete / canInviteStaff / isOwner", () => {
  it("only the owner can delete", () => {
    expect(canDelete("OWNER")).toBe(true);
    expect(canDelete("STAFF")).toBe(false);
  });

  it("only the owner can invite staff", () => {
    expect(canInviteStaff("OWNER")).toBe(true);
    expect(canInviteStaff("STAFF")).toBe(false);
  });

  it("only the owner can send due-reminder SMS", () => {
    expect(canSendReminders("OWNER")).toBe(true);
    expect(canSendReminders("STAFF")).toBe(false);
  });

  it("isOwner matches the OWNER role only", () => {
    expect(isOwner("OWNER")).toBe(true);
    expect(isOwner("STAFF")).toBe(false);
  });
});
