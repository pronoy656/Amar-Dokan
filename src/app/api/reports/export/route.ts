import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { buildInvoicesCsv, resolveReportRange } from "@/lib/reports";
import { findShopIdForUser } from "@/lib/shop";

/**
 * GET /api/reports/export?from=YYYY-MM-DD&to=YYYY-MM-DD
 * (or ?preset=today|7d|month) — the signed-in shop's invoices in the
 * range as a CSV download. Shop-scoped: a user can only ever export
 * their own shop's invoices.
 */
export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  // Owner or staff of the shop — both may export its reports.
  const shopId = await findShopIdForUser(session.user.id);
  if (!shopId) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const range = resolveReportRange({
    preset: searchParams.get("preset") ?? undefined,
    from: searchParams.get("from") ?? undefined,
    to: searchParams.get("to") ?? undefined,
  });

  const invoices = await db.invoice.findMany({
    where: {
      shopId,
      createdAt: { gte: range.from, lt: range.toExclusive },
    },
    orderBy: { createdAt: "asc" },
    select: {
      invoiceNo: true,
      createdAt: true,
      total: true,
      paidAmount: true,
      status: true,
      customer: { select: { name: true } },
    },
  });

  const csv = buildInvoicesCsv(
    invoices.map((invoice) => ({
      invoiceNo: invoice.invoiceNo,
      createdAt: invoice.createdAt,
      customerName: invoice.customer?.name ?? null,
      total: invoice.total,
      paidAmount: invoice.paidAmount,
      status: invoice.status,
    }))
  );

  return new NextResponse(
    // BOM so Excel opens Bangla customer names as UTF-8, not mojibake.
    "\uFEFF" + csv,
    {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="amar-dokan-invoices-${range.fromParam}-to-${range.toParam}.csv"`,
        "Cache-Control": "no-store",
      },
    }
  );
}
