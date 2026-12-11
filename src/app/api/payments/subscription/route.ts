import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { initPayment } from "@/lib/sslcommerz";
import { PRO_PLAN, newTranId } from "@/lib/payments";

/**
 * Starts a Pro subscription checkout for the signed-in shop owner.
 * Returns the SSLCommerz gateway URL for the browser to redirect to.
 */
export async function POST() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const shop = await db.shop.findUnique({
    where: { ownerId: session.user.id },
    include: { owner: { select: { name: true, email: true } } },
  });
  if (!shop) {
    return NextResponse.json({ error: "Shop not found." }, { status: 404 });
  }

  const tranId = newTranId("SUB");
  await db.payment.create({
    data: {
      shopId: shop.id,
      type: "SUBSCRIPTION",
      amount: PRO_PLAN.priceBdt,
      tranId,
      plan: PRO_PLAN.id,
    },
  });

  const result = await initPayment({
    tranId,
    amount: PRO_PLAN.priceBdt,
    productName: `Amar Dokan ${PRO_PLAN.name} subscription (30 days)`,
    customerName: shop.owner.name ?? shop.name,
    customerEmail: shop.owner.email,
    customerPhone: shop.phone ?? "01700000000",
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
