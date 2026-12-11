import { NextResponse } from "next/server";
import { confirmPayment } from "@/lib/payments";

/**
 * SSLCommerz IPN (Instant Payment Notification) webhook.
 * This is the reliable confirmation channel — it fires even if the
 * customer closes the browser before the redirect completes.
 */
export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const tranId = form?.get("tran_id")?.toString() ?? "";
  const valId = form?.get("val_id")?.toString() ?? "";
  const status = form?.get("status")?.toString() ?? "";

  if (tranId && valId && (status === "VALID" || status === "VALIDATED")) {
    await confirmPayment(tranId, valId);
  }

  return NextResponse.json({ received: true });
}
