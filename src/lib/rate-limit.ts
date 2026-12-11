// Best-effort in-memory rate limit (per-instance only —
// enough to slow brute-force login/register attempts).
const attempts = new Map<string, { count: number; resetAt: number }>();

/** Returns true when this key has exceeded `limit` attempts in `windowMs`. */
export function isRateLimited(
  key: string,
  limit = 10,
  windowMs = 15 * 60_000
): boolean {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || now >= entry.resetAt) {
    attempts.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}

export function clientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || "unknown";
}
