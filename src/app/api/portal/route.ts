import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawPhone = searchParams.get("phone")?.trim() ?? "";
  const phone = rawPhone.replace(/[\s-]/g, "");

  if (phone.length < 6) {
    return NextResponse.json(
      { error: "Please enter a valid mobile number (at least 6 digits)." },
      { status: 400 }
    );
  }

  const records = await db.customer.findMany({
    where: {
      phone: { contains: phone },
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
