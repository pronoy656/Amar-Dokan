import { describe, expect, it } from "vitest";
import {
  addDhakaDays,
  dhakaDateParts,
  dhakaDayRange,
  formatDhakaDateParam,
  startOfDhakaDay,
  startOfDhakaMonth,
} from "./dhaka-time";

// All instants are written in UTC on purpose: the helpers must give
// Dhaka answers no matter which timezone the server itself runs in.
describe("startOfDhakaDay / dhakaDayRange", () => {
  it("bounds the Dhaka day containing the moment", () => {
    // 2026-12-13 10:00 in Dhaka is 04:00 UTC.
    const { from, toExclusive } = dhakaDayRange(
      new Date("2026-12-13T04:00:00.000Z")
    );
    expect(from.toISOString()).toBe("2026-12-12T18:00:00.000Z");
    expect(toExclusive.toISOString()).toBe("2026-12-13T18:00:00.000Z");
  });

  it("puts the small hours after Dhaka midnight on the new day", () => {
    // 2026-12-13 01:30 in Dhaka is still 2026-12-12 in UTC — a UTC
    // server using local midnight would file this on the 12th.
    const earlyMorning = new Date("2026-12-12T19:30:00.000Z");
    expect(formatDhakaDateParam(earlyMorning)).toBe("2026-12-13");
    expect(startOfDhakaDay(earlyMorning).toISOString()).toBe(
      "2026-12-12T18:00:00.000Z"
    );
  });

  it("treats the exact Dhaka midnight instant as the new day", () => {
    const midnight = new Date("2026-12-12T18:00:00.000Z");
    expect(dhakaDateParts(midnight)).toEqual({
      year: 2026,
      month: 12,
      day: 13,
    });
    const justBefore = new Date(midnight.getTime() - 1);
    expect(formatDhakaDateParam(justBefore)).toBe("2026-12-12");
  });
});

describe("startOfDhakaMonth / addDhakaDays", () => {
  it("starts the month at Dhaka midnight on the 1st", () => {
    // 2026-12-01 00:30 Dhaka — still November in UTC.
    expect(
      startOfDhakaMonth(new Date("2026-11-30T18:30:00.000Z")).toISOString()
    ).toBe("2026-11-30T18:00:00.000Z");
  });

  it("steps whole Dhaka days across month and year boundaries", () => {
    const dec31 = startOfDhakaDay(new Date("2026-12-31T04:00:00.000Z"));
    expect(formatDhakaDateParam(addDhakaDays(dec31, 1))).toBe("2027-01-01");
    expect(formatDhakaDateParam(addDhakaDays(dec31, -30))).toBe("2026-12-01");
  });
});
