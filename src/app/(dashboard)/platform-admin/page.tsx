import { connection } from "next/server";
import { redirect } from "next/navigation";
import {
  CreditCard,
  Crown,
  FileText,
  Package,
  ShieldCheck,
  Store,
  TrendingUp,
  UserRound,
  Users,
  UsersRound,
} from "lucide-react";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { isPlatformAdmin } from "@/lib/platform-admin";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function formatTaka(amount: number) {
  return `৳${amount.toLocaleString(undefined, {
    maximumFractionDigits: 0,
  })}`;
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Platform admin dashboard — for the person who runs Amar Dokan
 * itself, not for shop owners. Access is granted by listing the
 * signed-in email in PLATFORM_ADMIN_EMAILS; everyone else is sent
 * back to their own dashboard. Unlike every other dashboard page,
 * the queries here are deliberately NOT shop-scoped: they aggregate
 * across all shops so the platform owner can see how many
 * shopkeepers, users and sales the whole app has.
 */
export default async function PlatformAdminPage() {
  await connection();

  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }
  if (!isPlatformAdmin(session.user.email)) {
    redirect("/dashboard");
  }

  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const [
    shopCount,
    usersByRole,
    customerCount,
    productCount,
    invoiceCount,
    salesAgg,
    proShopCount,
    newShops7d,
    newShops30d,
    recentShops,
    recentPayments,
  ] = await Promise.all([
    db.shop.count(),
    db.user.groupBy({ by: ["role"], _count: { _all: true } }),
    db.customer.count(),
    db.product.count(),
    db.invoice.count(),
    db.sale.aggregate({ _sum: { total: true } }),
    db.shop.count({
      where: { plan: "PRO", subscriptionEndsAt: { gt: now } },
    }),
    db.shop.count({ where: { createdAt: { gte: sevenDaysAgo } } }),
    db.shop.count({ where: { createdAt: { gte: thirtyDaysAgo } } }),
    db.shop.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
      select: {
        id: true,
        name: true,
        plan: true,
        subscriptionEndsAt: true,
        createdAt: true,
        owner: { select: { name: true, email: true } },
        _count: { select: { staff: true, customers: true, invoices: true } },
      },
    }),
    db.payment.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
      select: {
        id: true,
        type: true,
        amount: true,
        status: true,
        createdAt: true,
        shop: { select: { name: true } },
      },
    }),
  ]);

  const ownerCount =
    usersByRole.find((row) => row.role === "OWNER")?._count._all ?? 0;
  const staffCount =
    usersByRole.find((row) => row.role === "STAFF")?._count._all ?? 0;
  const totalSales = Number(salesAgg._sum.total?.toString() ?? 0);
  const freeShopCount = shopCount - proShopCount;

  const stats = [
    {
      title: "মোট দোকান · Shops",
      value: `${shopCount}`,
      description: `শেষ ৭ দিনে ${newShops7d}টি · ৩০ দিনে ${newShops30d}টি নতুন`,
      icon: Store,
      iconBg: "bg-emerald-100 text-emerald-700",
    },
    {
      title: "দোকানদার (Owner)",
      value: `${ownerCount}`,
      description: "নিজের দোকানের মালিক account",
      icon: Crown,
      iconBg: "bg-amber-100 text-amber-700",
    },
    {
      title: "কর্মচারী (Staff)",
      value: `${staffCount}`,
      description: "মালিকের আমন্ত্রণে যোগ দেওয়া user",
      icon: UsersRound,
      iconBg: "bg-sky-100 text-sky-700",
    },
    {
      title: "মোট বিক্রি · Total Sales",
      value: formatTaka(totalSales),
      description: "সব দোকান মিলিয়ে সর্বমোট",
      icon: TrendingUp,
      iconBg: "bg-teal-100 text-teal-700",
    },
    {
      title: "ক্রেতা · Customers",
      value: `${customerCount}`,
      description: "সব দোকানের বাকি খাতার ক্রেতা",
      icon: Users,
      iconBg: "bg-violet-100 text-violet-700",
    },
    {
      title: "পণ্য · Products",
      value: `${productCount}`,
      description: "সব দোকানের মোট পণ্য",
      icon: Package,
      iconBg: "bg-orange-100 text-orange-700",
    },
    {
      title: "ইনভয়েস · Invoices",
      value: `${invoiceCount}`,
      description: "সব দোকানের মোট বিল",
      icon: FileText,
      iconBg: "bg-indigo-100 text-indigo-700",
    },
    {
      title: "Pro বনাম Free দোকান",
      value: `${proShopCount} Pro`,
      description: `${freeShopCount}টি Free দোকান`,
      icon: CreditCard,
      iconBg: "bg-rose-100 text-rose-700",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-emerald-950 to-emerald-800 p-6 text-white shadow-sm">
        <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-emerald-400/15 blur-3xl" />
        <div className="relative space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
            <ShieldCheck className="h-3.5 w-3.5" />
            Platform Admin
          </span>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Amar Dokan — পুরো প্ল্যাটফর্মের অবস্থা
          </h1>
          <p className="max-w-2xl text-sm text-emerald-100/80">
            কতজন দোকানদার, কতজন user, আর app-টা কেমন চলছে — সব দোকান
            মিলিয়ে এক নজরে। এই page শুধু platform admin-ই দেখতে পায়।
          </p>
        </div>
      </section>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${stat.iconBg}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {/* Recent signups */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserRound className="h-5 w-5 text-emerald-600" />
              সাম্প্রতিক দোকান · Recent Shops
            </CardTitle>
            <CardDescription>
              সবচেয়ে নতুন ১০টি দোকান, মালিকসহ
            </CardDescription>
          </CardHeader>
          <CardContent>
            {recentShops.length === 0 ? (
              <EmptyState
                compact
                icon={Store}
                title="এখনো কোনো দোকান তৈরি হয়নি"
                description="প্রথম দোকানদার signup করলেই তার দোকান এখানে দেখা যাবে।"
              />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>দোকান</TableHead>
                    <TableHead>মালিক (Owner)</TableHead>
                    <TableHead>Plan</TableHead>
                    <TableHead className="text-right">তৈরি</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentShops.map((shop) => {
                    const isPro =
                      shop.plan === "PRO" &&
                      shop.subscriptionEndsAt !== null &&
                      shop.subscriptionEndsAt > now;
                    return (
                      <TableRow key={shop.id}>
                        <TableCell>
                          <p className="font-medium">{shop.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {shop._count.customers} ক্রেতা ·{" "}
                            {shop._count.invoices} ইনভয়েস ·{" "}
                            {shop._count.staff} কর্মচারী
                          </p>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm">
                            {shop.owner.name ?? "—"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {shop.owner.email}
                          </p>
                        </TableCell>
                        <TableCell>
                          <Badge variant={isPro ? "default" : "secondary"}>
                            {isPro ? "PRO" : "FREE"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right text-sm">
                          {formatDate(shop.createdAt)}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Recent payments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-emerald-600" />
              সাম্প্রতিক Payment
            </CardTitle>
            <CardDescription>
              Pro subscription আর বাকি পরিশোধ — সর্বশেষ ১০টি
            </CardDescription>
          </CardHeader>
          <CardContent>
            {recentPayments.length === 0 ? (
              <EmptyState
                compact
                icon={CreditCard}
                tone="violet"
                title="এখনো কোনো payment হয়নি"
                description="Pro subscription বা বাকি পরিশোধ হলেই payment এখানে আসবে।"
              />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>দোকান</TableHead>
                    <TableHead>ধরন</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">পরিমাণ</TableHead>
                    <TableHead className="text-right">তারিখ</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium">
                        {payment.shop.name}
                      </TableCell>
                      <TableCell className="text-sm">
                        {payment.type === "SUBSCRIPTION"
                          ? "Pro subscription"
                          : "বাকি পরিশোধ"}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            payment.status === "PAID"
                              ? "default"
                              : payment.status === "PENDING"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {payment.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {formatTaka(Number(payment.amount.toString()))}
                      </TableCell>
                      <TableCell className="text-right text-sm">
                        {formatDate(payment.createdAt)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
