import { afterEach, describe, expect, it, vi } from "vitest";
import { isWhatsAppConfigured, sendWhatsApp } from "./whatsapp";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("isWhatsAppConfigured", () => {
  it("needs both the API URL and the key", () => {
    vi.stubEnv("WHATSAPP_API_URL", "");
    vi.stubEnv("WHATSAPP_API_KEY", "");
    expect(isWhatsAppConfigured()).toBe(false);

    vi.stubEnv("WHATSAPP_API_URL", "https://api.example.com/whatsapp/send");
    expect(isWhatsAppConfigured()).toBe(false);

    vi.stubEnv("WHATSAPP_API_KEY", "test-key");
    expect(isWhatsAppConfigured()).toBe(true);
  });
});

describe("sendWhatsApp", () => {
  it("never fakes a send in production when unconfigured", async () => {
    vi.stubEnv("WHATSAPP_API_URL", "");
    vi.stubEnv("WHATSAPP_API_KEY", "");
    vi.stubEnv("NODE_ENV", "production");
    const result = await sendWhatsApp("01811111111", "আজকের report");
    expect(result.ok).toBe(false);
  });
});
