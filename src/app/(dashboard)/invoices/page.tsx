import Link from "next/link";
import { Plus } from "lucide-react";
import { db } from "@/lib/db";
import { getCurrentShop } from "@/lib/shop";
import { InvoicesTable } from "@/components/invoices/invoices-table";

export default async function InvoicesPage() {
  const shop = await getCurrentShop();

  const invoices = await db.invoice.findMany({
    where: { shopId: shop.id },
    orderBy: { createdAt: "desc" },
    include: { customer: { select: { name: true } } },
    // Bound the list: without a cap this grows with every sale.
    // Full pagination is the next step when the shop passes 100 invoices.
    take: 100,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Invoices</h1>
          <p className="text-sm text-muted-foreground">
            Track paid and due amounts for every sale.
          </p>
        </div>
        <Link
          href="/sales"
          className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-primary px-2.5 text-sm font-medium whitespace-nowrap text-primary-foreground transition-all hover:bg-primary/80"
        >
          <Plus className="h-4 w-4" /> New sale
        </Link>
      </div>

      <InvoicesTable
        invoices={invoices.map((invoice) => ({
          id: invoice.id,
          invoiceNo: invoice.invoiceNo,
          customerName: invoice.customer?.name ?? "Walk-in customer",
          date: invoice.createdAt.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }),
          total: Number(invoice.total),
          paid: Number(invoice.paidAmount),
          status: invoice.status,
        }))}
      />
    </div>
  );
}
