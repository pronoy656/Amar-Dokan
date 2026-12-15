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
  // Opportunistic cleanup: keys are per-IP/per-shop, so without
  // this the map grows for the life of the process.
  if (attempts.size > 10_000) {
    for (const [attemptKey, entry] of attempts) {
      if (now >= entry.resetAt) attempts.delete(attemptKey);
    }
  }
  const entry = attempts.get(key);
  if (!entry || now >= entry.resetAt) {
    attempts.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}

/**
 * Failure-only limiting for login: successful sign-ins must not count
 * against the limit, otherwise normal use (e.g. repeatedly testing the
 * demo quick-access logins) locks everyone out with an error that looks
 * like wrong credentials. Peek with `isRateLimitExceeded`, call
 * `recordFailedAttempt` only on a failed attempt, and
 * `clearFailedAttempts` on success.
 */
export function isRateLimitExceeded(key: string, limit = 10): boolean {
  const entry = attempts.get(key);
  if (!entry || Date.now() >= entry.resetAt) return false;
  return entry.count >= limit;
}

export function recordFailedAttempt(
  key: string,
  windowMs = 15 * 60_000
): void {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || now >= entry.resetAt) {
    attempts.set(key, { count: 1, resetAt: now + windowMs });
    return;
  }
  entry.count += 1;
}

export function clearFailedAttempts(key: string): void {
  attempts.delete(key);
}

export function clientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || "unknown";
}
