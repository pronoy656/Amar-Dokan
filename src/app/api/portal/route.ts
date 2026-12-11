import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { normalizePhone } from "@/lib/phone";

// Best-effort in-memory rate limit: 10 portal lookups per IP per minute.
// (Per-instance only — enough to stop casual number-guessing.)
const LOOKUP_LIMIT = 10;
const LOOKUP_WINDOW_MS = 60_000;
const lookups = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = lookups.get(ip);
  if (!entry || now >= entry.resetAt) {
    lookups.set(ip, { count: 1, resetAt: now + LOOKUP_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > LOOKUP_LIMIT;
}

export async function GET(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many lookups. Please try again in a minute." },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  const { searchParams } = new URL(request.url);
  const rawPhone = searchParams.get("phone")?.trim() ?? "";
  const phone = normalizePhone(rawPhone);

  if (!/^01\d{9}$/.test(phone)) {
    return NextResponse.json(
      { error: "Please enter a valid 11-digit mobile number (01XXXXXXXXX)." },
      { status: 400 }
    );
  }

  // Exact match only: a partial number must never reveal a customer's dues.
  const records = await db.customer.findMany({
    where: {
      phone,
    },
    include: {
      shop: {
        select: {
          id: true,
          name: true,
          phone: true,
          address: true,
        },
      },
      invoices: {
        orderBy: { createdAt: "desc" },
        include: {
          items: {
            include: {
              product: {
                select: {
                  name: true,
                  unit: true,
                },
              },
            },
          },
        },
      },
    },
    orderBy: { updatedAt: "desc" },
  });

  if (records.length === 0) {
    return NextResponse.json({
      found: false,
      phone,
      customerName: null,
      summary: {
        totalShops: 0,
        totalInvoices: 0,
        totalBilled: 0,
        totalPaid: 0,
        totalDue: 0,
      },
      shops: [],
    });
  }

  const shops = records.map((record) => {
    const invoices = record.invoices.map((inv) => {
      const total = Number(inv.total);
      const paid = Number(inv.paidAmount);
      return {
        id: inv.id,
        invoiceNo: inv.invoiceNo,
        status: inv.status,
        total,
        paidAmount: paid,
        dueAmount: Math.max(0, total - paid),
        createdAt: inv.createdAt.toISOString(),
        items: inv.items.map((item) => ({
          id: item.id,
          productName: item.product.name,
          unit: item.product.unit,
          quantity: item.quantity,
          unitPrice: Number(item.price),
          lineTotal: item.quantity * Number(item.price),
        })),
      };
    });

    const totalBilled = invoices.reduce((sum, inv) => sum + inv.total, 0);
    const totalPaid = invoices.reduce((sum, inv) => sum + inv.paidAmount, 0);
    const dueFromInvoices = invoices.reduce((sum, inv) => sum + inv.dueAmount, 0);
    const shopDue =
      invoices.length > 0 ? dueFromInvoices : Number(record.dueAmount);

    return {
      customerId: record.id,
      customerName: record.name,
      customerPhone: record.phone,
      shop: record.shop,
      totalBilled,
      totalPaid,
      dueAmount: shopDue,
      invoices,
    };
  });

  const summary = {
    totalShops: shops.length,
    totalInvoices: shops.reduce((s, sh) => s + sh.invoices.length, 0),
    totalBilled: shops.reduce((s, sh) => s + sh.totalBilled, 0),
    totalPaid: shops.reduce((s, sh) => s + sh.totalPaid, 0),
    totalDue: shops.reduce((s, sh) => s + sh.dueAmount, 0),
  };

  return NextResponse.json({
    found: true,
    phone,
    customerName: records[0].name,
    summary,
    shops,
  });
}
