import Link from "next/link";
import { connection } from "next/server";
import {
  TrendingUp,
  Package,
  AlertTriangle,
  Wallet,
  ArrowUpRight,
  ShoppingCart,
  FileText,
  Users,
  ShieldCheck,
  Sparkles,
  Clock,
  Receipt,
  PackageCheck,
  ChartColumn,
} from "lucide-react";
import { db } from "@/lib/db";
import {
  addDhakaDays,
  startOfDhakaDay,
} from "@/lib/dhaka-time";
import { fromPaisa, toPaisa } from "@/lib/money";
import { getCurrentShop } from "@/lib/shop";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SalesChart } from "@/components/dashboard/sales-chart";
import { EmptyState } from "@/components/ui/empty-state";

const quickActions = [
  {
    href: "/sales",
    label: "New Sale (POS)",
    description: "Create a bill & deduct stock",
    icon: ShoppingCart,
    accent: "bg-emerald-50 text-emerald-700",
  },
  {
    href: "/products",
    label: "Add / Update Stock",
    description: "Manage catalog & prices",
    icon: Package,
    accent: "bg-sky-50 text-sky-700",
  },
  {
    href: "/invoices",
    label: "View Invoices",
    description: "Download PDFs & check dues",
    icon: FileText,
    accent: "bg-amber-50 text-amber-700",
  },
  {
    href: "/customers",
    label: "Customer বাকি List",
    description: "Collect pending dues",
    icon: Users,
    accent: "bg-purple-50 text-purple-700",
  },
];

export default async function DashboardPage() {
  await connection();
  const shop = await getCurrentShop();

  const now = new Date();
  // Dhaka calendar days, not server-local ones (production is UTC,
  // where local midnight is 06:00 in Bangladesh).
  const todayStart = startOfDhakaDay(now);
  const yesterdayStart = addDhakaDays(todayStart, -1);
  const weekStart = addDhakaDays(todayStart, -6);

  const [
    todaySalesAgg,
    todayReturnsAgg,
    yesterdaySalesAgg,
    yesterdayReturnsAgg,
    weekSales,
    weekReturns,
    weekExpenses,
    products,
    dueAgg,
    dueAccounts,
    recentInvoices,
  ] = await Promise.all([
    db.sale.aggregate({
      where: { shopId: shop.id, createdAt: { gte: todayStart } },
      _sum: { total: true },
    }),
    // Returns come off the day they are recorded: a refunded item
    // is not a sale, even when it was sold on an earlier day.
    db.saleReturn.aggregate({
      where: { shopId: shop.id, createdAt: { gte: todayStart } },
      _sum: { amount: true },
    }),
    db.sale.aggregate({
      where: {
        shopId: shop.id,
        createdAt: { gte: yesterdayStart, lt: todayStart },
      },
      _sum: { total: true },
    }),
    db.saleReturn.aggregate({
      where: {
        shopId: shop.id,
        createdAt: { gte: yesterdayStart, lt: todayStart },
      },
      _sum: { amount: true },
    }),
    db.sale.findMany({
      where: { shopId: shop.id, createdAt: { gte: weekStart } },
      select: { total: true, createdAt: true },
    }),
    db.saleReturn.findMany({
      where: { shopId: shop.id, createdAt: { gte: weekStart } },
      select: { amount: true, createdAt: true },
    }),
    db.expense.findMany({
      where: { shopId: shop.id, createdAt: { gte: weekStart } },
      select: { amount: true, createdAt: true },
    }),
    db.product.findMany({
      where: { shopId: shop.id },
      // Only the columns the dashboard actually uses — no full rows.
      select: {
        id: true,
        name: true,
        sku: true,
        unit: true,
        purchasePrice: true,
        stock: true,
        lowStockAlert: true,
      },
    }),
    db.customer.aggregate({
      where: { shopId: shop.id },
      _sum: { dueAmount: true },
    }),
    db.customer.count({
      where: { shopId: shop.id, dueAmount: { gt: 0 } },
    }),
    db.invoice.findMany({
      where: { shopId: shop.id },
      orderBy: { createdAt: "desc" },
      take: 4,
      include: {
        customer: { select: { name: true } },
        items: {
          include: { product: { select: { name: true } } },
        },
      },
    }),
  ]);

  const todaySales = fromPaisa(
    toPaisa(todaySalesAgg._sum.total ?? 0) -
      toPaisa(todayReturnsAgg._sum.amount ?? 0)
  );
  const yesterdaySales = fromPaisa(
    toPaisa(yesterdaySalesAgg._sum.total ?? 0) -
      toPaisa(yesterdayReturnsAgg._sum.amount ?? 0)
  );
  const salesTrend =
    yesterdaySales > 0
      ? `${todaySales >= yesterdaySales ? "+" : ""}${(
          ((todaySales - yesterdaySales) / yesterdaySales) *
          100
        ).toFixed(1)}%`
      : "—";

  const stockValue = products.reduce(
    (sum, product) => sum + Number(product.purchasePrice) * product.stock,
    0
  );
  const totalUnits = products.reduce((sum, product) => sum + product.stock, 0);
  const lowStockItems = products
    .filter((product) => product.stock <= product.lowStockAlert)
    .sort((a, b) => a.stock - b.stock)
    .slice(0, 4);
  const totalDue = Number(dueAgg._sum.dueAmount ?? 0);

  const weeklySalesTotal =
    weekSales.reduce((sum, sale) => sum + Number(sale.total), 0) -
    weekReturns.reduce((sum, returned) => sum + Number(returned.amount), 0);
  const weeklyExpensesTotal = weekExpenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );
  const netMargin = weeklySalesTotal - weeklyExpensesTotal;

  const chartData = Array.from({ length: 7 }, (_, index) => {
    const dayStart = addDhakaDays(weekStart, index);
    const dayEnd = addDhakaDays(dayStart, 1);
    const inDay = (date: Date) => date >= dayStart && date < dayEnd;
    return {
      day: dayStart.toLocaleDateString("en-GB", {
        weekday: "short",
        timeZone: "Asia/Dhaka",
      }),
      sales:
        weekSales
          .filter((sale) => inDay(sale.createdAt))
          .reduce((sum, sale) => sum + Number(sale.total), 0) -
        weekReturns
          .filter((returned) => inDay(returned.createdAt))
          .reduce((sum, returned) => sum + Number(returned.amount), 0),
      expenses: weekExpenses
        .filter((expense) => inDay(expense.createdAt))
        .reduce((sum, expense) => sum + Number(expense.amount), 0),
    };
  });

  const stats = [
    {
      title: "Today's Sales",
      value: `৳${todaySales.toLocaleString()}`,
      trend: salesTrend,
      description: `vs yesterday (৳${yesterdaySales.toLocaleString()})`,
      icon: TrendingUp,
      iconBg: "bg-emerald-100 text-emerald-700",
      trendStyle: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      title: "Stock Value",
      value: `৳${stockValue.toLocaleString()}`,
      trend: `${totalUnits} units`,
      description: `Across ${products.length} active products`,
      icon: Package,
      iconBg: "bg-sky-100 text-sky-700",
      trendStyle: "bg-sky-50 text-sky-700 border-sky-200",
    },
    {
      title: "Low Stock Alerts",
      value: `${lowStockItems.length} Item${lowStockItems.length === 1 ? "" : "s"}`,
      trend: lowStockItems.length > 0 ? "Attention" : "All good",
      description:
        lowStockItems.length > 0
          ? "Needs restocking soon"
          : "Stock levels look healthy",
      icon: AlertTriangle,
      iconBg: "bg-amber-100 text-amber-700",
      trendStyle: "bg-amber-50 text-amber-700 border-amber-200",
    },
    {
      title: "Customer Due (বাকি)",
      value: `৳${totalDue.toLocaleString()}`,
      trend: `${dueAccounts} account${dueAccounts === 1 ? "" : "s"}`,
      description: "Pending collections",
      icon: Wallet,
      iconBg: "bg-rose-100 text-rose-700",
      trendStyle: "bg-rose-50 text-rose-700 border-rose-200",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-900 via-emerald-700 to-teal-600 p-6 text-white shadow-sm sm:p-7">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 h-40 w-40 rounded-full bg-amber-300/20 blur-2xl" />
        <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-amber-200 ring-1 ring-white/20">
              <Sparkles className="h-3.5 w-3.5" />
              আজকের ব্যবসার সারসংক্ষেপ · {shop.name}
            </span>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Welcome back to your Shop Command Center
            </h1>
            <p className="max-w-xl text-sm text-emerald-50/90">
              Weekly sales reached{" "}
              <span className="font-semibold text-white">
                ৳{weeklySalesTotal.toLocaleString()}
              </span>{" "}
              with{" "}
              <span className="font-semibold text-amber-300">
                ৳{netMargin.toLocaleString()}
              </span>{" "}
              net cash margin after shop expenses.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              nativeButton={false}
              render={<Link href="/sales" />}
              className="bg-amber-400 font-semibold text-emerald-950 hover:bg-amber-300"
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Open POS
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/admin" />}
              className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <ShieldCheck className="mr-2 h-4 w-4" />
              Admin Panel
            </Button>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${stat.iconBg}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </CardHeader>
              <CardContent className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-2xl font-bold tracking-tight">
                    {stat.value}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${stat.trendStyle}`}
                  >
                    {stat.trend}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Analytics + Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Sales vs Expenses (Last 7 Days)</CardTitle>
              <CardDescription>
                Daily revenue and operating costs in BDT (৳).
              </CardDescription>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="rounded-lg border bg-muted/50 px-2.5 py-1 font-medium text-foreground">
                Weekly Sales: ৳{weeklySalesTotal.toLocaleString()}
              </span>
            </div>
          </CardHeader>
          <CardContent>
            {weeklySalesTotal === 0 && weeklyExpensesTotal === 0 ? (
              <EmptyState
                framed
                icon={ChartColumn}
                tone="sky"
                className="min-h-[300px]"
                title="এই সপ্তাহে এখনো কোনো হিসাব নেই"
                description="বিক্রি বা খরচ লিখলেই দিন অনুযায়ী chart এখানে নিজে নিজে তৈরি হয়ে যাবে।"
                action={
                  <Button
                    nativeButton={false}
                    render={<Link href="/sales" />}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" /> প্রথম বিক্রি করুন
                  </Button>
                }
              />
            ) : (
              <SalesChart data={chartData} />
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Quick Actions</CardTitle>
              <CardDescription>Jump straight into daily tasks.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-2.5">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.href}
                    href={action.href}
                    className="group flex items-center gap-3 rounded-xl border p-3 transition-colors hover:border-emerald-300 hover:bg-emerald-50/40"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${action.accent}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {action.label}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {action.description}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-600" />
                  </Link>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Sales + Low Stock Alerts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Latest bills and payments recorded.</CardDescription>
            </div>
            <Button
              size="sm"
              variant="outline"
              nativeButton={false}
              render={<Link href="/invoices" />}
            >
              View all
            </Button>
          </CardHeader>
          <CardContent>
            {recentInvoices.length === 0 ? (
              <EmptyState
                icon={Receipt}
                tone="sky"
                title="এখনো কোনো বিক্রি হয়নি"
                description="প্রথম বিক্রিটা সম্পন্ন করলেই সাম্প্রতিক bill গুলো এখানে দেখা যাবে।"
                action={
                  <Button
                    nativeButton={false}
                    render={<Link href="/sales" />}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" /> POS খুলুন
                  </Button>
                }
              />
            ) : (
              <div className="divide-y">
                {recentInvoices.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="flex flex-col justify-between gap-2 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-emerald-700">
                          {invoice.invoiceNo}
                        </span>
                        <span className="text-sm font-medium text-foreground">
                          {invoice.customer?.name ?? "Walk-in customer"}
                        </span>
                      </div>
                      <p className="truncate text-xs text-muted-foreground">
                        {invoice.items
                          .map((item) => `${item.product.name} × ${item.quantity}`)
                          .join(", ")}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 self-end sm:self-center">
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {invoice.createdAt.toLocaleTimeString("en-GB", {
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </span>
                      <Badge
                        variant={
                          invoice.status === "PAID"
                            ? "secondary"
                            : invoice.status === "DUE"
                              ? "destructive"
                              : "outline"
                        }
                      >
                        {invoice.status === "PAID"
                          ? "Paid"
                          : invoice.status === "DUE"
                            ? "Due"
                            : "Partial"}
                      </Badge>
                      <span className="min-w-[64px] text-right text-sm font-semibold">
                        ৳{Number(invoice.total).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Stock Watchlist</CardTitle>
              <CardDescription>Items near or below alert threshold.</CardDescription>
            </div>
            <Button
              size="sm"
              variant="ghost"
              nativeButton={false}
              render={<Link href="/products" />}
            >
              Manage
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {lowStockItems.length === 0 ? (
              <EmptyState
                compact
                icon={PackageCheck}
                title="সব পণ্যের স্টক ঠিক আছে 🎉"
                description="কোনো পণ্যই low-stock সীমার নিচে নেই — নিশ্চিন্তে বিক্রি চালিয়ে যান।"
              />
            ) : (
              lowStockItems.map((item) => {
                const critical = item.stock <= item.lowStockAlert;
                const pct = Math.min(
                  100,
                  Math.round((item.stock / Math.max(1, item.lowStockAlert * 2)) * 100)
                );
                return (
                  <div key={item.id} className="space-y-2 rounded-xl border p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium">{item.name}</p>
                        <p className="font-mono text-[11px] text-muted-foreground">
                          {item.sku ?? "No SKU"} · Alert at {item.lowStockAlert}{" "}
                          {item.unit}
                        </p>
                      </div>
                      <Badge variant={critical ? "destructive" : "secondary"}>
                        {item.stock} {item.unit}
                      </Badge>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full ${
                          critical ? "bg-destructive" : "bg-amber-500"
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
            <p className="text-xs text-muted-foreground">
              Restock critical items promptly to keep POS checkout uninterrupted.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
