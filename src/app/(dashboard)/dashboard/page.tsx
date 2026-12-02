import Link from "next/link";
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
} from "lucide-react";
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

const stats = [
  {
    title: "Today's Sales",
    value: "৳19,700",
    trend: "+12.5%",
    description: "vs yesterday (৳17,510)",
    icon: TrendingUp,
    iconBg: "bg-emerald-100 text-emerald-700",
    trendStyle: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    title: "Stock Value",
    value: "৳1,84,250",
    trend: "276 units",
    description: "Across 6 active products",
    icon: Package,
    iconBg: "bg-sky-100 text-sky-700",
    trendStyle: "bg-sky-50 text-sky-700 border-sky-200",
  },
  {
    title: "Low Stock Alerts",
    value: "1 Item",
    trend: "Attention",
    description: "Needs restocking soon",
    icon: AlertTriangle,
    iconBg: "bg-amber-100 text-amber-700",
    trendStyle: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    title: "Customer Due (বাকি)",
    value: "৳1,170",
    trend: "2 accounts",
    description: "Pending collections",
    icon: Wallet,
    iconBg: "bg-rose-100 text-rose-700",
    trendStyle: "bg-rose-50 text-rose-700 border-rose-200",
  },
];

const lowStockItems = [
  { name: "Milk Powder 500g", sku: "MLK-500", stock: 4, alert: 5, unit: "pack" },
  { name: "Soybean Oil 2L", sku: "OIL-2L", stock: 18, alert: 20, unit: "bottle" },
];

const recentSales = [
  {
    id: "INV-1042",
    customer: "Rahim Uddin",
    items: "Miniket Rice 5kg × 2, Sugar 1kg × 1",
    total: "৳860",
    status: "Paid",
    time: "10:24 AM",
  },
  {
    id: "INV-1041",
    customer: "Fatema Begum",
    items: "Soybean Oil 2L × 1",
    total: "৳385",
    status: "Partial",
    time: "9:58 AM",
  },
  {
    id: "INV-1040",
    customer: "Karim Store",
    items: "Tea Leaf 200g × 3, Soap Bar × 4",
    total: "৳625",
    status: "Due",
    time: "9:31 AM",
  },
  {
    id: "INV-1039",
    customer: "Walk-in customer",
    items: "Sugar 1kg × 5",
    total: "৳700",
    status: "Paid",
    time: "8:47 AM",
  },
];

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

export default function DashboardPage() {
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
              আজকের ব্যবসার সারসংক্ষেপ · Shop Operations
            </span>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Welcome back to your Shop Command Center
            </h1>
            <p className="max-w-xl text-sm text-emerald-50/90">
              Weekly sales reached{" "}
              <span className="font-semibold text-white">৳1,15,700</span> with{" "}
              <span className="font-semibold text-amber-300">৳1,00,900</span> net
              cash margin after shop expenses.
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
                Weekly Sales: ৳1,15,700
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <SalesChart />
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
              <CardDescription>Latest bills and payments recorded today.</CardDescription>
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
            <div className="divide-y">
              {recentSales.map((sale) => (
                <div
                  key={sale.id}
                  className="flex flex-col justify-between gap-2 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-emerald-700">
                        {sale.id}
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {sale.customer}
                      </span>
                    </div>
                    <p className="truncate text-xs text-muted-foreground">
                      {sale.items}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {sale.time}
                    </span>
                    <Badge
                      variant={
                        sale.status === "Paid"
                          ? "secondary"
                          : sale.status === "Due"
                            ? "destructive"
                            : "outline"
                      }
                    >
                      {sale.status}
                    </Badge>
                    <span className="min-w-[64px] text-right text-sm font-semibold">
                      {sale.total}
                    </span>
                  </div>
                </div>
              ))}
            </div>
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
            {lowStockItems.map((item) => {
              const critical = item.stock <= item.alert;
              const pct = Math.min(100, Math.round((item.stock / (item.alert * 2)) * 100));
              return (
                <div
                  key={item.sku}
                  className="space-y-2 rounded-xl border p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="font-mono text-[11px] text-muted-foreground">
                        {item.sku} · Alert at {item.alert} {item.unit}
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
            })}
            <p className="text-xs text-muted-foreground">
              Restock critical items promptly to keep POS checkout uninterrupted.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
