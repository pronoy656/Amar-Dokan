/**
 * SSLCommerz payment gateway client.
 *
 * Works out of the box in sandbox mode with SSLCommerz's public test
 * store. For production, set SSLCOMMERZ_STORE_ID / SSLCOMMERZ_STORE_PASSWORD
 * to the live merchant credentials and SSLCOMMERZ_IS_SANDBOX=false —
 * no code changes needed.
 */

const isSandbox = process.env.SSLCOMMERZ_IS_SANDBOX !== "false";
const storeId = process.env.SSLCOMMERZ_STORE_ID ?? "testbox";
const storePassword = process.env.SSLCOMMERZ_STORE_PASSWORD ?? "qwerty";

// Fail loudly in production instead of silently taking real orders
// through the public sandbox test store or sending gateway callbacks
// to http://localhost:3000.
if (process.env.NODE_ENV === "production") {
  if (!process.env.SSLCOMMERZ_STORE_ID || !process.env.SSLCOMMERZ_STORE_PASSWORD) {
    throw new Error(
      "SSLCommerz live credentials are missing: set SSLCOMMERZ_STORE_ID and SSLCOMMERZ_STORE_PASSWORD in production."
    );
  }
  if (!process.env.NEXT_PUBLIC_APP_URL && !process.env.AUTH_URL) {
    throw new Error(
      "App URL is missing: set NEXT_PUBLIC_APP_URL (or AUTH_URL) in production — payment callbacks cannot use http://localhost:3000."
    );
  }
}

const baseUrl = isSandbox
  ? "https://sandbox.sslcommerz.com"
  : "https://securepay.sslcommerz.com";

export function appUrl() {
  const url =
    process.env.NEXT_PUBLIC_APP_URL ?? process.env.AUTH_URL ?? null;
  if (!url && process.env.NODE_ENV === "production") {
    throw new Error(
      "App URL is missing: set NEXT_PUBLIC_APP_URL (or AUTH_URL) in production."
    );
  }
  return url ?? "http://localhost:3000";
}

export type InitPaymentInput = {
  tranId: string;
  amount: number;
  productName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
};

export async function initPayment(
  input: InitPaymentInput
): Promise<{ gatewayUrl: string } | { error: string }> {
  const origin = appUrl();
  const body = new URLSearchParams({
    store_id: storeId,
    store_passwd: storePassword,
    total_amount: input.amount.toFixed(2),
    currency: "BDT",
    tran_id: input.tranId,
    success_url: `${origin}/api/payments/callback/success`,
    fail_url: `${origin}/api/payments/callback/fail`,
    cancel_url: `${origin}/api/payments/callback/cancel`,
    ipn_url: `${origin}/api/payments/ipn`,
    product_name: input.productName,
    product_category: "service",
    product_profile: "general",
    cus_name: input.customerName,
    cus_email: input.customerEmail,
    cus_add1: "Dhaka",
    cus_city: "Dhaka",
    cus_country: "Bangladesh",
    cus_phone: input.customerPhone,
    shipping_method: "NO",
    num_of_item: "1",
  });

  try {
    const res = await fetch(`${baseUrl}/gwprocess/v4/api.php`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    const data = (await res.json().catch(() => null)) as {
      status?: string;
      GatewayPageURL?: string;
      failedreason?: string;
    } | null;

    if (!data || data.status !== "SUCCESS" || !data.GatewayPageURL) {
      return {
        error: data?.failedreason ?? "Payment gateway could not start the session.",
      };
    }
    return { gatewayUrl: data.GatewayPageURL };
  } catch {
    return { error: "Could not reach the payment gateway. Please try again." };
  }
}

export type ValidationResult = {
  valid: boolean;
  tranId?: string;
  amount?: number;
  status?: string;
};

/**
 * Server-to-server validation with SSLCommerz. A payment is only ever
 * marked PAID after this check passes — browser redirects alone are
 * never trusted.
 */
export async function validatePayment(valId: string): Promise<ValidationResult> {
  const params = new URLSearchParams({
    val_id: valId,
    store_id: storeId,
    store_passwd: storePassword,
    format: "json",
  });

  try {
    const res = await fetch(
      `${baseUrl}/validator/api/validationserverAPI.php?${params.toString()}`
    );
    const data = (await res.json().catch(() => null)) as {
      status?: string;
      tran_id?: string;
      amount?: string;
    } | null;

    if (!data || (data.status !== "VALID" && data.status !== "VALIDATED")) {
      return { valid: false, status: data?.status };
    }
    return {
      valid: true,
      tranId: data.tran_id,
      amount: data.amount ? Number(data.amount) : undefined,
      status: data.status,
    };
  } catch {
    return { valid: false };
  }
}
