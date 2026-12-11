// Best-effort in-memory rate limit for the customer portal
// (per-instance only — enough to stop casual number-guessing).
const lookups = new Map<string, { count: number; resetAt: number }>();

export function isPortalRateLimited(
  ip: string,
  limit = 10,
  windowMs = 60_000
): boolean {
  const now = Date.now();
  const entry = lookups.get(ip);
  if (!entry || now >= entry.resetAt) {
    lookups.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}

export function clientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || "unknown";
}
