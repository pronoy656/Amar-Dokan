/**
 * SMS sending for the customer portal OTP.
 *
 * There is NO SMS provider connected yet. Configure one to deliver
 * real OTP codes — for example BulkSMSBD or GreenWeb (both work in
 * Bangladesh):
 *
 *   SMS_PROVIDER="bulksmsbd"          # any non-empty value enables it
 *   SMS_API_URL="https://api.example.com/sms/send"
 *   SMS_API_KEY="your-api-key"
 *
 * The provider call is a generic JSON webhook: POST { to, message }
 * with `Authorization: Bearer <SMS_API_KEY>`. Adapt the payload in
 * sendSms() to the provider's own API when one is chosen.
 *
 * Until a provider is configured:
 * - development: the code is printed to the server console and the
 *   call reports success, so the OTP flow can be tested locally.
 * - production: sendSms returns a 503-style failure and the OTP is
 *   NEVER pretended to be sent — a customer must not wait for a
 *   code that will never arrive.
 */

export type SmsResult = { ok: true } | { ok: false; error: string };

export async function sendSms(
  to: string,
  message: string
): Promise<SmsResult> {
  const provider = process.env.SMS_PROVIDER;
  const apiUrl = process.env.SMS_API_URL;
  const apiKey = process.env.SMS_API_KEY;

  if (!provider || !apiUrl) {
    if (process.env.NODE_ENV === "production") {
      return {
        ok: false,
        error:
          "SMS service is not configured. Ask the shop owner to set up an SMS provider.",
      };
    }
    // Development only: print the code so the flow can be tested.
    console.log(`[portal-otp] SMS to ${to}: ${message}`);
    return { ok: true };
  }

  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
      },
      body: JSON.stringify({ to, message }),
    });
    if (!res.ok) {
      return { ok: false, error: "SMS provider rejected the message." };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not reach the SMS provider." };
  }
}
