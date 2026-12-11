import { NextResponse } from "next/server";
import { appUrl } from "@/lib/sslcommerz";
import { confirmPayment, markPaymentFailed } from "@/lib/payments";

/**
 * Browser redirect target after SSLCommerz checkout.
 * Success is only honoured after server-to-server validation.
 */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ status: string }> }
) {
  const { status } = await params;
  const form = await request.formData().catch(() => null);
  const tranId = form?.get("tran_id")?.toString() ?? "";
  const valId = form?.get("val_id")?.toString() ?? "";

  let outcome = "failed";
  if (status === "success" && tranId && valId) {
    const result = await confirmPayment(tranId, valId);
    outcome = result.ok ? "success" : "failed";
  } else if (status === "success" && tranId) {
    // Success redirect arrived without a val_id (gateway quirk): do NOT
    // mark the payment FAILED — the IPN webhook may still confirm it
    // with server-to-server validation. Leave it PENDING.
    outcome = "failed";
  } else if (status === "cancel" && tranId) {
    await markPaymentFailed(tranId, "CANCELLED");
    outcome = "cancelled";
  } else if (status === "fail" && tranId) {
    await markPaymentFailed(tranId, "FAILED");
  }

  // Pass tran_id along so the result page can verify the payment's
  // real status in the database instead of trusting ?status= alone.
  const resultParams = new URLSearchParams({ status: outcome });
  if (tranId) {
    resultParams.set("tran_id", tranId);
  }

  return NextResponse.redirect(
    `${appUrl()}/payment/result?${resultParams.toString()}`,
    { status: 303 }
  );
}
