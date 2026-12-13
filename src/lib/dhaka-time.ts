/**
 * Asia/Dhaka calendar-day helpers.
 *
 * The shop's day is a Dhaka day wherever the server runs (Vercel runs
 * in UTC, where "local midnight" is 06:00 in Bangladesh — sales made
 * between midnight and 6am BD time would land on the wrong day).
 * Bangladesh stays on UTC+6 year-round (no DST), so a Dhaka day is a
 * fixed offset from UTC and day arithmetic is exact 24h steps.
 */

export const DHAKA_OFFSET_MS = 6 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Calendar parts (year/month/day) of an instant, in Dhaka time. */
export function dhakaDateParts(date: Date): {
  year: number;
  month: number;
  day: number;
} {
  const shifted = new Date(date.getTime() + DHAKA_OFFSET_MS);
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
  };
}

/** Instant of Dhaka midnight at the start of the given Dhaka date. */
export function dhakaDayStartFromParts(
  year: number,
  month: number,
  day: number
): Date {
  return new Date(Date.UTC(year, month - 1, day) - DHAKA_OFFSET_MS);
}

/** Start (inclusive) of the Dhaka day containing `date`. */
export function startOfDhakaDay(date: Date): Date {
  const { year, month, day } = dhakaDateParts(date);
  return dhakaDayStartFromParts(year, month, day);
}

/** Start of the Dhaka month containing `date`. */
export function startOfDhakaMonth(date: Date): Date {
  const { year, month } = dhakaDateParts(date);
  return dhakaDayStartFromParts(year, month, 1);
}

/**
 * Move a Dhaka day-start instant by whole days. Exact because Dhaka
 * has no DST: every Dhaka day is precisely 24 hours.
 */
export function addDhakaDays(dayStart: Date, days: number): Date {
  return new Date(dayStart.getTime() + days * DAY_MS);
}

/** Start (inclusive) and end (exclusive) of the Dhaka day containing `now`. */
export function dhakaDayRange(now: Date = new Date()): {
  from: Date;
  toExclusive: Date;
} {
  const from = startOfDhakaDay(now);
  return { from, toExclusive: addDhakaDays(from, 1) };
}

/** YYYY-MM-DD of an instant in Dhaka time (never the server's zone). */
export function formatDhakaDateParam(date: Date): string {
  const { year, month, day } = dhakaDateParts(date);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${year}-${pad(month)}-${pad(day)}`;
}
