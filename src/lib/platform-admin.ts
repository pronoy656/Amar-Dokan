/**
 * Platform admin access — pure logic, no DB or session access, so
 * every rule can be unit-tested (src/lib/platform-admin.test.ts).
 *
 * The platform admin is the person who runs Amar Dokan itself (not a
 * shop owner): they see cross-shop stats at /platform-admin. Access
 * is granted by listing emails in the PLATFORM_ADMIN_EMAILS env var
 * (comma-separated), so no schema change or role row is needed and
 * access can be revoked by editing the environment.
 */

/** Parse the PLATFORM_ADMIN_EMAILS env value into normalized emails. */
export function parsePlatformAdminEmails(
  raw: string | undefined | null
): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter((email) => email.length > 0);
}

/**
 * True when `email` is listed in PLATFORM_ADMIN_EMAILS. Comparison is
 * case-insensitive and ignores surrounding whitespace. An unset or
 * empty env var means nobody is a platform admin — the dashboard
 * stays closed by default.
 */
export function isPlatformAdmin(
  email: string | undefined | null,
  rawEnv: string | undefined | null = process.env.PLATFORM_ADMIN_EMAILS
): boolean {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  if (!normalized) return false;
  return parsePlatformAdminEmails(rawEnv).includes(normalized);
}
