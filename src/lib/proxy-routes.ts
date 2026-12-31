/**
 * Which paths require a signed-in session — pure logic so the
 * public/private split can be unit-tested (proxy-routes.test.ts).
 *
 * Dashboard pages redirect to /login; session-only API routes get a
 * 401. Everything else stays public on purpose: landing, login,
 * register, the customer portal + its OTP APIs, SSLCommerz
 * callback/IPN and portal due payment, the cron endpoint (guarded
 * by its own secret), and the auth API itself.
 */

const PROTECTED_PAGE_PREFIXES = [
  "/dashboard",
  "/products",
  "/sales",
  "/invoices",
  "/customers",
  "/expenses",
  "/reports",
  "/admin",
  "/billing",
  // Cross-shop platform stats — the most sensitive dashboard page,
  // so it must not be the one page missing from this guard.
  "/platform-admin",
] as const;

/**
 * API routes that act on the signed-in user's shop. Note
 * /api/payments/subscription is here but its siblings are not:
 * callback/IPN come from SSLCommerz and /api/payments/due is the
 * public portal payment — guarding those would break payments.
 */
const PROTECTED_API_PREFIXES = [
  "/api/admin",
  "/api/reports",
  "/api/payments/subscription",
] as const;

function matchesPrefix(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export function isProtectedPage(pathname: string): boolean {
  return PROTECTED_PAGE_PREFIXES.some((prefix) =>
    matchesPrefix(pathname, prefix)
  );
}

export function isProtectedApi(pathname: string): boolean {
  return PROTECTED_API_PREFIXES.some((prefix) =>
    matchesPrefix(pathname, prefix)
  );
}
