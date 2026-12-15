import { describe, expect, it } from "vitest";
import {
  buildDueReminderMessage,
  eligibleReminderRecipients,
  formatTaka,
  isProActive,
  isReminderOnCooldown,
  isValidBdMobile,
  MAX_BULK_REMINDERS,
  partitionByCooldown,
  REMINDER_COOLDOWN_MS,
} from "./reminders";

describe("isProActive", () => {
  const now = new Date("2026-12-13T00:00:00Z");

  it("is true for a PRO shop inside its paid period", () => {
    expect(
      isProActive(
        { plan: "PRO", subscriptionEndsAt: new Date("2027-01-12T00:00:00Z") },
        now
      )
    ).toBe(true);
  });

  it("is false once the Pro period has ended", () => {
    expect(
      isProActive(
        { plan: "PRO", subscriptionEndsAt: new Date("2026-12-01T00:00:00Z") },
        now
      )
    ).toBe(false);
  });

  it("is false at the exact expiry moment", () => {
    expect(isProActive({ plan: "PRO", subscriptionEndsAt: now }, now)).toBe(
      false
    );
  });

  it("is false for FREE shops and PRO without an end date", () => {
    expect(
      isProActive(
        { plan: "FREE", subscriptionEndsAt: new Date("2027-01-12T00:00:00Z") },
        now
      )
    ).toBe(false);
    expect(isProActive({ plan: "PRO", subscriptionEndsAt: null }, now)).toBe(
      false
    );
  });

  it("is false for any plan string that is not exactly PRO", () => {
    const endsAt = new Date("2027-01-12T00:00:00Z");
    for (const plan of ["pro", "Pro", "PRO ", "", "ENTERPRISE"]) {
      expect(isProActive({ plan, subscriptionEndsAt: endsAt }, now)).toBe(
        false
      );
    }
  });

  it("is true one millisecond before expiry", () => {
    const endsAt = new Date(now.getTime() + 1);
    expect(isProActive({ plan: "PRO", subscriptionEndsAt: endsAt }, now)).toBe(
      true
    );
  });
});

describe("isValidBdMobile", () => {
  it("accepts canonical and prefixed BD mobile numbers", () => {
    expect(isValidBdMobile("01811111111")).toBe(true);
    expect(isValidBdMobile("+8801811111111")).toBe(true);
    expect(isValidBdMobile("8801713333333")).toBe(true);
    expect(isValidBdMobile("0191-111 1111")).toBe(true);
  });

  it("rejects missing, short and non-mobile numbers", () => {
    expect(isValidBdMobile(null)).toBe(false);
    expect(isValidBdMobile(undefined)).toBe(false);
    expect(isValidBdMobile("")).toBe(false);
    expect(isValidBdMobile("0181111111")).toBe(false);
    expect(isValidBdMobile("01211111111")).toBe(false);
    expect(isValidBdMobile("0212345678")).toBe(false);
  });
});

describe("formatTaka", () => {
  it("groups whole taka and hides zero paisa", () => {
    expect(formatTaka(500)).toBe("৳500");
    expect(formatTaka("12500.00")).toBe("৳12,500");
    expect(formatTaka(0)).toBe("৳0");
  });

  it("shows paisa when present, exact to the paisa", () => {
    expect(formatTaka(250.5)).toBe("৳250.50");
    expect(formatTaka("99.99")).toBe("৳99.99");
    expect(formatTaka("0.05")).toBe("৳0.05");
    expect(formatTaka("100000")).toBe("৳1,00,000");
  });

  it("keeps the minus sign on negative amounts, even under one taka", () => {
    expect(formatTaka(-500)).toBe("-৳500");
    expect(formatTaka("-1.50")).toBe("-৳1.50");
    // Regression: truncating -50 paisa to whole taka gives -0 and
    // used to drop the sign entirely.
    expect(formatTaka("-0.50")).toBe("-৳0.50");
    expect(formatTaka("-0.01")).toBe("-৳0.01");
  });
});

describe("buildDueReminderMessage", () => {
  it("names the shop, customer, due amount and portal link", () => {
    const message = buildDueReminderMessage({
      shopName: "রহিম স্টোর",
      customerName: "করিম",
      dueAmount: 1250,
      portalUrl: "https://amar-dokan.example.com/portal",
    });
    expect(message).toContain("করিম");
    expect(message).toContain("রহিম স্টোর");
    expect(message).toContain("৳1,250");
    expect(message).toContain("https://amar-dokan.example.com/portal");
  });

  it("trims a trailing slash off the portal URL", () => {
    const message = buildDueReminderMessage({
      shopName: "Shop",
      customerName: "Customer",
      dueAmount: "75.25",
      portalUrl: "https://example.com/portal/",
    });
    expect(message).toContain("৳75.25");
    expect(message).toContain("https://example.com/portal —");
    expect(message).not.toContain("/portal/ ");
  });
});

describe("eligibleReminderRecipients", () => {
  const candidate = (
    id: string,
    phone: string | null,
    dueAmount: number
  ) => ({ id, name: id, phone, dueAmount });

  it("keeps only customers with due > 0 and a valid phone", () => {
    const result = eligibleReminderRecipients([
      candidate("a", "01811111111", 500),
      candidate("b", "01811111111", 0),
      candidate("c", null, 500),
      candidate("d", "12345", 500),
      candidate("e", "+8801713333333", 250.5),
    ]);
    expect(result.map((c) => c.id)).toEqual(["a", "e"]);
  });

  it("caps the run at MAX_BULK_REMINDERS by default", () => {
    const many = Array.from({ length: MAX_BULK_REMINDERS + 10 }, (_, i) =>
      candidate(`c${i}`, "01811111111", 100)
    );
    expect(eligibleReminderRecipients(many)).toHaveLength(MAX_BULK_REMINDERS);
    expect(eligibleReminderRecipients(many, 3)).toHaveLength(3);
  });

  it("preserves caller order so the biggest dues are reminded first", () => {
    const result = eligibleReminderRecipients(
      [
        candidate("big", "01811111111", 5000),
        candidate("no-phone", null, 4000),
        candidate("mid", "01811111111", 3000),
        candidate("small", "01811111111", 100),
      ],
      2
    );
    expect(result.map((c) => c.id)).toEqual(["big", "mid"]);
  });

  it("excludes zero, negative and sub-paisa dues", () => {
    const result = eligibleReminderRecipients([
      candidate("zero", "01811111111", 0),
      candidate("negative", "01811111111", -100),
      candidate("tiny", "01811111111", 0.01),
    ]);
    expect(result.map((c) => c.id)).toEqual(["tiny"]);
  });
});

describe("reminder cooldown", () => {
  const now = new Date("2026-12-14T10:00:00Z");

  it("no previous send means no cooldown", () => {
    expect(isReminderOnCooldown(null, now)).toBe(false);
    expect(isReminderOnCooldown(undefined, now)).toBe(false);
  });

  it("blocks a second reminder within 24 hours", () => {
    const oneHourAgo = new Date(now.getTime() - 60 * 60_000);
    expect(isReminderOnCooldown(oneHourAgo, now)).toBe(true);
  });

  it("allows again once 24 hours have passed", () => {
    const exactly = new Date(now.getTime() - REMINDER_COOLDOWN_MS);
    const older = new Date(now.getTime() - REMINDER_COOLDOWN_MS - 1);
    expect(isReminderOnCooldown(exactly, now)).toBe(false);
    expect(isReminderOnCooldown(older, now)).toBe(false);
  });

  it("partitions recipients by last SENT time", () => {
    const recipients = [{ id: "a" }, { id: "b" }, { id: "c" }];
    const lastSent = new Map<string, Date>([
      ["a", new Date(now.getTime() - 60_000)],
      ["b", new Date(now.getTime() - REMINDER_COOLDOWN_MS - 60_000)],
    ]);
    const { sendable, onCooldown } = partitionByCooldown(
      recipients,
      lastSent,
      now
    );
    expect(sendable.map((r) => r.id)).toEqual(["b", "c"]);
    expect(onCooldown.map((r) => r.id)).toEqual(["a"]);
  });
});
