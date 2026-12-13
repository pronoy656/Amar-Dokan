import { describe, expect, it, vi } from "vitest";
import { isSerializationError, withTxRetry } from "./tx-retry";

function serializationError() {
  return Object.assign(new Error("Transaction failed"), { code: "P2034" });
}

describe("isSerializationError", () => {
  it("recognises the Prisma P2034 code", () => {
    expect(isSerializationError(serializationError())).toBe(true);
  });

  it("recognises the raw Postgres 40001 message", () => {
    expect(
      isSerializationError(
        new Error("could not serialize access due to concurrent update")
      )
    ).toBe(true);
    expect(isSerializationError(new Error("SQLSTATE 40001"))).toBe(true);
  });

  it("rejects other errors and non-errors", () => {
    expect(isSerializationError(new Error("unique violation"))).toBe(false);
    expect(
      isSerializationError(
        Object.assign(new Error("nope"), { code: "P2002" })
      )
    ).toBe(false);
    expect(isSerializationError(null)).toBe(false);
    expect(isSerializationError("P2034")).toBe(false);
  });
});

describe("withTxRetry", () => {
  it("returns the first success without retrying", async () => {
    const attempt = vi.fn(async () => "ok");
    await expect(withTxRetry(attempt)).resolves.toBe("ok");
    expect(attempt).toHaveBeenCalledTimes(1);
  });

  it("retries a serialization conflict and then succeeds", async () => {
    let calls = 0;
    const attempt = vi.fn(async () => {
      calls += 1;
      if (calls < 3) throw serializationError();
      return "committed";
    });
    await expect(withTxRetry(attempt)).resolves.toBe("committed");
    expect(attempt).toHaveBeenCalledTimes(3);
  });

  it("gives up after maxAttempts and throws the conflict", async () => {
    const attempt = vi.fn(async () => {
      throw serializationError();
    });
    await expect(withTxRetry(attempt, 2)).rejects.toMatchObject({
      code: "P2034",
    });
    expect(attempt).toHaveBeenCalledTimes(2);
  });

  it("never retries a non-serialization error", async () => {
    const attempt = vi.fn(async () => {
      throw new Error("Invoice not found");
    });
    await expect(withTxRetry(attempt)).rejects.toThrow("Invoice not found");
    expect(attempt).toHaveBeenCalledTimes(1);
  });
});
