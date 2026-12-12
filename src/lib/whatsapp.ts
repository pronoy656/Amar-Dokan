/**
 * WhatsApp sending for the owner nightly report.
 *
 * There is NO WhatsApp provider connected yet. Configure one to
 * deliver real messages — for example the WhatsApp Business Platform
 * (Meta Cloud API) or a Bangladesh gateway that fronts it:
 *
 *   WHATSAPP_API_URL="https://api.example.com/whatsapp/send"
 *   WHATSAPP_API_KEY=<redacted>
 *
 * The provider call is a generic JSON webhook: POST { to, message }
 * with `Authorization: Bearer <WHATSAPP_API_KEY>`. Adapt the payload
 * in sendWhatsApp() to the provider's own API when one is chosen.
 *
 * Until a provider is configured:
 * - development: the message is printed to the server console and
 *   the call reports success, so the nightly flow can be tested
 *   locally.
 * - production: sendWhatsApp returns a failure and the message is
 *   NEVER pretended to be sent — the owner must not wait for a
 *   report that will never arrive. (The cron route only calls this
 *   when isWhatsAppConfigured(), so an unconfigured shop still gets
 *   the report by email.)
 */

export type WhatsAppResult = { ok: true } | { ok: false; error: string };

/** True only when both the provider URL and its key are set. */
export function isWhatsAppConfigured(): boolean {
  return Boolean(process.env.WHATSAPP_API_URL && process.env.WHATSAPP_API_KEY);
}

export async function sendWhatsApp(
  to: string,
  message: string
): Promise<WhatsAppResult> {
  const apiUrl = process.env.WHATSAPP_API_URL;
  const apiKey = process.env.WHATSAPP_API_KEY;

  if (!apiUrl || !apiKey) {
    if (process.env.NODE_ENV === "production") {
      return {
        ok: false,
        error:
          "WhatsApp service is not configured. Ask the shop owner to set up a WhatsApp provider.",
      };
    }
    // Development only: print the message so the flow can be tested.
    console.log(`[whatsapp] To: ${to}\n${message}`);
    return { ok: true };
  }

  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ to, message }),
    });
    if (!res.ok) {
      return { ok: false, error: "WhatsApp provider rejected the message." };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not reach the WhatsApp provider." };
  }
}
