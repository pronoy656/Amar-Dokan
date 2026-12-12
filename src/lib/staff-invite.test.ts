import { describe, expect, it } from "vitest";
import {
  STAFF_INVITE_TTL_MS,
  hashInviteToken,
  inviteExpiry,
  inviteStatus,
} from "./staff-invite";

describe("hashInviteToken", () => {
  it("is deterministic and never returns the raw token", () => {
    const token = "a".repeat(64);
    expect(hashInviteToken(token)).toBe(hashInviteToken(token));
    expect(hashInviteToken(token)).not.toBe(token);
    expect(hashInviteToken(token)).toMatch(/^[0-9a-f]{64}$/);
  });

  it("differs for different tokens", () => {
    expect(hashInviteToken("token-one")).not.toBe(hashInviteToken("token-two"));
  });
});

describe("inviteExpiry", () => {
  it("is exactly 7 days after creation", () => {
    const from = new Date("2026-12-13T00:00:00Z");
    expect(inviteExpiry(from).getTime() - from.getTime()).toBe(
      STAFF_INVITE_TTL_MS
    );
    expect(STAFF_INVITE_TTL_MS).toBe(7 * 24 * 60 * 60 * 1000);
  });
});

describe("inviteStatus", () => {
  const now = new Date("2026-12-13T00:00:00Z");
  const future = new Date(now.getTime() + 60_000);
  const past = new Date(now.getTime() - 60_000);

  it("is usable before expiry and before acceptance", () => {
    expect(inviteStatus({ expiresAt: future, acceptedAt: null }, now)).toBe(
      "usable"
    );
  });

  it("is expired at or after the expiry time", () => {
    expect(inviteStatus({ expiresAt: past, acceptedAt: null }, now)).toBe(
      "expired"
    );
    expect(inviteStatus({ expiresAt: now, acceptedAt: null }, now)).toBe(
      "expired"
    );
  });

  it("is accepted once acceptedAt is set, even if not yet expired", () => {
    expect(inviteStatus({ expiresAt: future, acceptedAt: past }, now)).toBe(
      "accepted"
    );
  });
});
