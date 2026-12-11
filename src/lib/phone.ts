/**
 * Normalizes a Bangladeshi mobile number to one canonical form:
 * strips spaces/dashes/brackets, converts +880/880 prefixes to the
 * 01... form. Used both when storing a customer phone and when
 * looking one up, so portal lookups can use an exact match.
 */
export function normalizePhone(raw: string): string {
  const cleaned = raw.replace(/[\s()-]/g, "");
  if (cleaned.startsWith("+880")) return `0${cleaned.slice(4)}`;
  if (cleaned.startsWith("880")) return `0${cleaned.slice(3)}`;
  return cleaned;
}
