import Link from "next/link";
import { connection } from "next/server";
import {
  Trophy,
  ChartColumnIncreasing,
  Download,
  HandCoins,
  MoonStar,
  PiggyBank,
  Receipt,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { db } from "@/lib/db";
import { getCurrentShop } from "@/lib/shop";
import { fromPaisa, toPaisa } from "@/lib/money";
import {
  aggregateProductSales,
  applyProductReturns,
  rankProducts,
  resolveReportRange,
  type ProductSales,
} from "@/lib/reports";
import {
  buildNightlyReport,
  formatNightlyReport,
} from "@/lib/nightly-report";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const presets = [
  { value: "today", label: "Today · আজ" },
  { value: "7d", label: "Last 7 days" },
  { value: "month", label: "This month · এই মাস" },
] as const;

function formatTaka(amount: number) {
  return `৳${amount.toLocaleString(undefined, {
    maximumFractionDigits: 2,
  })}`;
}

function formatDay(date: Date) {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    // Range bounds are Dhaka midnights; format them as Dhaka dates
    // even when the server itself runs in UTC.
    timeZone: "Asia/Dhaka",
  });
}

export default async function ReportsPage({
  searchParams,
}: {
  searchParams: Promise<{ preset?: string; from?: string; to?: string }>;
}) {
  await connection();
  const shop = await getCurrentShop();
  const range = resolveReportRange(await searchParams);
  const createdAt = { gte: range.from, lt: range.toExclusive };

  const [
    salesAgg,
    returnsAgg,
    expensesAgg,
    invoicesAgg,
    itemGroups,
    returnGroups,
    nightlyReport,
  ] = await Promise.all([
    db.sale.aggregate({
      where: { shopId: shop.id, createdAt },
      _sum: { total: true },
    }),
    // Returns recorded in the period come off the period's sales:
    // a refunded item is not a sale, even when it was sold earlier.
    db.saleReturn.aggregate({
      where: { shopId: shop.id, createdAt },
      _sum: { amount: true },
    }),
    db.expense.aggregate({
      where: { shopId: shop.id, createdAt },
      _sum: { amount: true },
    }),
    db.invoice.aggregate({
      where: { shopId: shop.id, createdAt },
      _sum: { paidAmount: true },
      _count: { _all: true },
    }),
    // Revenue needs price x quantity, which a plain groupBy cannot sum.
    // Grouping by (product, price) keeps it exact: each group's revenue
    // is its price times its summed quantity.
    db.invoiceItem.groupBy({
      by: ["productId", "price"],
      where: { invoice: { shopId: shop.id, createdAt } },
      _sum: { quantity: true },
    }),
    db.saleReturn.groupBy({
      by: ["productId"],
      where: { shopId: shop.id, createdAt },
      _sum: { quantity: true, amount: true },
    }),
    // Tonight's owner report preview — same builder the cron sends.
    buildNightlyReport(shop.id),
  ]);

  const totalReturns = Number(returnsAgg._sum.amount ?? 0);
  const totalSales = fromPaisa(
    toPaisa(salesAgg._sum.total ?? 0) - toPaisa(returnsAgg._sum.amount ?? 0)
  );
  const totalExpenses = Number(expensesAgg._sum.amount ?? 0);
  const net = totalSales - totalExpenses;
  const invoiceCount = invoicesAgg._count._all;
  // Cash due collections are not kept as separate dated records, so
  // this is the paid amount on invoices created in the period.
  const dueCollected = Number(invoicesAgg._sum.paidAmount ?? 0);

  const productSales = applyProductReturns(
    aggregateProductSales(
      itemGroups.map((group) => ({
        productId: group.productId,
        price: group.price,
        quantity: group._sum.quantity ?? 0,
      }))
    ),
    returnGroups.map((group) => ({
      productId: group.productId,
      quantity: group._sum.quantity ?? 0,
      amount: group._sum.amount ?? 0,
    }))
  );
  const byQuantity = rankProducts(productSales, "quantity");
  const byRevenue = rankProducts(productSales, "revenuePaisa");

  const topIds = [
    ...new Set([...byQuantity, ...byRevenue].map((row) => row.productId)),
  ];
  const topProducts =
    topIds.length > 0
      ? await db.product.findMany({
          where: { shopId: shop.id, id: { in: topIds } },
          select: { id: true, name: true, unit: true },
        })
      : [];
  const productById = new Map(topProducts.map((product) => [product.id, product]));

  const stats = [
    {
      title: "Total Sales · মোট বিক্রি",
      value: formatTaka(totalSales),
      description:
        totalReturns > 0
          ? `${invoiceCount} invoice${invoiceCount === 1 ? "" : "s"} · net of ${formatTaka(totalReturns)} returns`
          : `${invoiceCount} invoice${invoiceCount === 1 ? "" : "s"} in this period`,
      icon: TrendingUp,
      iconBg: "bg-emerald-100 text-emerald-700",
    },
    {
      title: "Total Expenses · মোট খরচ",
      value: formatTaka(totalExpenses),
      description: "Shop operating costs in this period",
      icon: Wallet,
      iconBg: "bg-rose-100 text-rose-700",
    },
    {
      title: "Net · নিট",
      value: formatTaka(net),
      description: "Sales minus expenses",
      icon: PiggyBank,
      iconBg:
        net >= 0
          ? "bg-teal-100 text-teal-700"
          : "bg-rose-100 text-rose-700",
    },
    {
      title: "Invoices · ইনভয়েস",
      value: `${invoiceCount}`,
      description: "Bills created in this period",
      icon: Receipt,
      iconBg: "bg-sky-100 text-sky-700",
    },
    {
      title: "Due Collected · বাকি আদায়",
      value: formatTaka(dueCollected),
      description: "Paid amount on invoices in this period",
      icon: HandCoins,
      iconBg: "bg-amber-100 text-amber-700",
    },
  ];

  const exportHref = `/api/reports/export?from=${range.fromParam}&to=${range.toParam}`;

  const renderTopList = (
    rows: ProductSales[],
    metric: "quantity" | "revenuePaisa"
  ) =>
    rows.length === 0 ? (
      <EmptyState
        compact
        icon={Trophy}
        tone="amber"
        title="এই সময়ে কোনো বিক্রি নেই"
        description="অন্য সময় বেছে দেখুন, অথবা বিক্রি শুরু হলে সেরা পণ্যের তালিকা এখানে আসবে।"
      />
    ) : (
      <ol className="divide-y">
        {rows.map((row, index) => {
          const product = productById.get(row.productId);
          return (
            <li
              key={row.productId}
              className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-xs font-bold text-emerald-700">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {product?.name ?? "Removed product"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {row.quantity} {product?.unit ?? "pcs"} sold ·{" "}
                  {formatTaka(fromPaisa(row.revenuePaisa))}
                </p>
              </div>
              <span className="text-sm font-semibold">
                {metric === "quantity"
                  ? `${row.quantity} ${product?.unit ?? "pcs"}`
                  : formatTaka(fromPaisa(row.revenuePaisa))}
              </span>
            </li>
          );
        })}
      </ol>
    );

  return (
    <div className="space-y-6">
      {/* Header + export */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
            <ChartColumnIncreasing className="h-6 w-6 text-emerald-600" />
            Reports · রিপোর্ট
          </h1>
          <p className="text-sm text-muted-foreground">
            {formatDay(range.from)} –{" "}
            {formatDay(new Date(range.toExclusive.getTime() - 1))} {" "}
            · {shop.name}
          </p>
        </div>
        <Button
          nativeButton={false}
          render={<a href={exportHref} download />}
          className="bg-emerald-600 text-white hover:bg-emerald-700"
        >
          <Download className="mr-2 h-4 w-4" />
          Export invoices (CSV)
        </Button>
      </section>

      {/* Date range picker */}
      <Card>
        <CardContent className="flex flex-col gap-4 pt-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {presets.map((preset) => (
              <Link
                key={preset.value}
                href={`/reports?preset=${preset.value}`}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                  range.preset === preset.value
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : "border-border bg-background text-foreground hover:border-emerald-300 hover:bg-emerald-50/60"
                )}
              >
                {preset.label}
              </Link>
            ))}
          </div>
          <form
            method="get"
            action="/reports"
            className="flex flex-wrap items-end gap-2.5"
          >
            <div className="space-y-1.5">
              <Label htmlFor="report-from">From</Label>
              <Input
                id="report-from"
                name="from"
                type="date"
                required
                defaultValue={range.fromParam}
                className="w-40"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="report-to">To</Label>
              <Input
                id="report-to"
                name="to"
                type="date"
                required
                defaultValue={range.toParam}
                className="w-40"
              />
            </div>
            <Button type="submit" variant="outline">
              Custom range
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.title}
              className="border-border/70 transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${stat.iconBg}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </CardHeader>
              <CardContent className="space-y-1.5">
                <span className="text-2xl font-bold tracking-tight">
                  {stat.value}
                </span>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Nightly report preview: the exact message Pro owners get */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MoonStar className="h-5 w-5 text-emerald-600" />
            আজকের report · Tonight&apos;s owner report
          </CardTitle>
          <CardDescription>
            Pro shop-এর owner প্রতি রাতে email-এ (WhatsApp configured থাকলে
            WhatsApp-এও) ঠিক এই message-টাই পাবেন।
          </CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="whitespace-pre-wrap rounded-xl bg-muted/50 p-4 font-sans text-sm leading-relaxed">
            {formatNightlyReport(nightlyReport)}
          </pre>
        </CardContent>
      </Card>

      {/* Top products */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Products by Quantity</CardTitle>
            <CardDescription>
              সবচেয়ে বেশি বিক্রি হওয়া পণ্য · units sold in this period.
            </CardDescription>
          </CardHeader>
          <CardContent>{renderTopList(byQuantity, "quantity")}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Top Products by Revenue</CardTitle>
            <CardDescription>
              সবচেয়ে বেশি আয়ের পণ্য · sales value in this period.
            </CardDescription>
          </CardHeader>
          <CardContent>{renderTopList(byRevenue, "revenuePaisa")}</CardContent>
        </Card>
      </div>
    </div>
  );
}
