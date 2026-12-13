/**
 * Retry helper for Serializable transactions.
 *
 * Read-modify-write money flows (invoice payment, sale return, due
 * collection, gateway confirmation) run at Serializable isolation:
 * reading a row inside a default ReadCommitted transaction does NOT
 * lock it, so two concurrent payments could both read the same
 * paidAmount and one update would silently overwrite the other.
 * Serializable makes Postgres abort one of the conflicting
 * transactions instead (SQLSTATE 40001, Prisma code P2034) — the
 * loser must retry and then sees the winner's committed state.
 */

export function isSerializationError(error: unknown): boolean {
  if (typeof error !== "object" || error === null) return false;
  const code = (error as { code?: unknown }).code;
  if (code === "P2034") return true;
  const message =
    error instanceof Error ? error.message : String(error);
  return (
    message.includes("40001") ||
    message.includes("could not serialize access")
  );
}

/**
 * Runs `attempt` until it succeeds, retrying only serialization
 * conflicts (up to `maxAttempts` total tries). Any other error —
 * and a conflict on the last try — is thrown to the caller.
 */
export async function withTxRetry<T>(
  attempt: () => Promise<T>,
  maxAttempts = 3
): Promise<T> {
  let lastError: unknown;
  for (let tryNumber = 1; tryNumber <= maxAttempts; tryNumber++) {
    try {
      return await attempt();
    } catch (error) {
      if (!isSerializationError(error)) throw error;
      lastError = error;
    }
  }
  throw lastError;
}
