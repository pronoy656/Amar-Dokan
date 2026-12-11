import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Pure unit tests only — no database, no network.
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
