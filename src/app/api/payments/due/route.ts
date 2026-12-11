import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { initPayment } from "@/lib/sslcommerz";
import { newTranId } from "@/lib/payments";

const duePaymentSchema = z.object({
  customerId: z.string().min(1),
  amount: z.number().positive(),
});

/**
 * Starts a due (বাকি) payment from the public Customer Portal.
 * The amount is capped at the customer's actual outstanding balance.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = duePaymentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payment request." }, { status: 400 });
  }

  const customer = await db.customer.findUnique({
    where: { id: parsed.data.customerId },
    include: { shop: { select: { id: true, name: true } } },
  });
  if (!customer) {
    return NextResponse.json({ error: "Customer not found." }, { status: 404 });
  }

  const due = Number(customer.dueAmount);
  if (due <= 0) {
    return NextResponse.json(
      { error: "No outstanding due for this customer." },
      { status: 400 }
    );
  }
  const amount = Math.min(parsed.data.amount, due);

  const tranId = newTranId("DUE");
  await db.payment.create({
    data: {
      shopId: customer.shopId,
      customerId: customer.id,
      type: "DUE_PAYMENT",
      amount,
      tranId,
    },
  });

  const result = await initPayment({
    tranId,
    amount,
    productName: `Due payment to ${customer.shop.name}`,
    customerName: customer.name,
    customerEmail: "customer@amardokan.app",
    customerPhone: customer.phone ?? "01700000000",
  });

  if ("error" in result) {
    await db.payment.updateMany({
      where: { tranId, status: "PENDING" },
      data: { status: "FAILED" },
    });
    return NextResponse.json({ error: result.error }, { status: 502 });
  }

  return NextResponse.json({ gatewayUrl: result.gatewayUrl });
}
