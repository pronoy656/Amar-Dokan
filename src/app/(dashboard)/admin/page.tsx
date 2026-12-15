import { Suspense } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Store,
  Users,
  Package,
  Wallet,
  TrendingUp,
  ArrowUpRight,
  AlertTriangle,
  Receipt,
  ExternalLink,
  PiggyBank,
  UserPlus,
  MailCheck,
  PackageCheck,
} from "lucide-react";
import { db } from "@/lib/db";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ShopSettingsForm } from "@/components/admin/shop-settings-form";
import { StaffInviteForm } from "@/components/admin/staff-invite-form";
import {
  RemoveStaffButton,
  RevokeInviteButton,
} from "@/components/admin/staff-row-actions";
import { getCurrentShop, requireArea } from "@/lib/shop";

async function AdminContent() {
  // Admin console is owner-only — staff are redirected to /dashboard.
  // Same shop/role resolution as every other dashboard page.
  const { role } = await requireArea("admin");
  const shop = await getCurrentShop();
  const shopId = shop.id;

  const [products, customers, invoices, salesAgg, returnsAgg, expensesAgg, invoiceTotals, staffMembers, pendingInvites] =
    await Promise.all([
        db.product.findMany({
          where: { shopId },
          orderBy: { stock: "asc" },
        }),
        db.customer.findMany({
          where: { shopId },
          orderBy: { dueAmount: "desc" },
          include: {
            _count: { select: { invoices: true } },
          },
        }),
        db.invoice.findMany({
          where: { shopId },
          orderBy: { createdAt: "desc" },
          take: 6,
          include: {
            customer: { select: { name: true, phone: true } },
            _count: { select: { items: true } },
          },
        }),
        db.sale.aggregate({
          where: { shopId },
          _sum: { total: true },
        }),
        db.saleReturn.aggregate({
          where: { shopId },
          _sum: { amount: true },
        }),
        db.expense.aggregate({
          where: { shopId },
          _sum: { amount: true },
        }),
        db.invoice.aggregate({
          where: { shopId },
          _sum: { total: true, paidAmount: true },
        }),
        db.user.findMany({
          where: { staffOfShopId: shopId },
          orderBy: { createdAt: "asc" },
          select: { id: true, name: true, email: true, role: true },
        }),
        db.staffInvite.findMany({
          where: { shopId, acceptedAt: null },
          orderBy: { createdAt: "desc" },
          select: { id: true, email: true, role: true, expiresAt: true },
        }),
      ]);

  // Net of returns: refunded items are not turnover.
  const posSalesTotal =
    Number(salesAgg?._sum.total ?? 0) - Number(returnsAgg?._sum.amount ?? 0);
  // Every POS sale also generates an invoice, so turnover comes from sales
  // alone and collections from invoice payments — never both added together.
  const invoicedTotal = Number(invoiceTotals?._sum.total ?? 0);
  const invoicedPaid = Number(invoiceTotals?._sum.paidAmount ?? 0);
  const totalExpenses = Number(expensesAgg?._sum.amount ?? 0);
  const totalDue = customers.reduce((sum, c) => sum + Number(c.dueAmount), 0);

  const stockCostValue = products.reduce(
    (sum, p) => sum + Number(p.purchasePrice) * p.stock,
    0
  );
  const stockRetailValue = products.reduce(
    (sum, p) => sum + Number(p.sellingPrice) * p.stock,
    0
  );
  const estimatedInventoryMargin = stockRetailValue - stockCostValue;
  const lowStockProducts = products.filter((p) => p.stock <= p.lowStockAlert);

  const grossTurnover = posSalesTotal;
  const cashCollected = invoicedPaid;
  // No invoices at all means "no data yet" — not a 100% collection rate.
  const collectionRate =
    invoicedTotal > 0 ? Math.round((invoicedPaid / invoicedTotal) * 100) : null;
  const netCashFlow = cashCollected - totalExpenses;

  const shopName = shop.name;

  return (
    <div className="space-y-6">
      {/* Executive Header */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-emerald-950 to-emerald-800 p-6 text-white shadow-sm">
        <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-emerald-400/15 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
                <ShieldCheck className="h-3.5 w-3.5" />
                মালিকের প্যানেল · Owner Panel
              </span>
              <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
                {role}
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-emerald-100">
                {products.length} SKUs · {customers.length} Customers
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {shopName}
            </h1>
            <p className="max-w-2xl text-sm text-emerald-100/80">
              Live financial overview, due recovery tracking, inventory valuation, and
              customer portal links—directly synced with Neon PostgreSQL.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/portal" />}
              className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Open Customer Portal
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/sales" />}
              className="bg-amber-400 font-semibold text-emerald-950 hover:bg-amber-300"
            >
              Open POS Checkout
            </Button>
          </div>
        </div>
      </section>

      {/* Meaningful Financial KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Gross Turnover
            </CardTitle>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <TrendingUp className="h-4 w-4" />
            </span>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">৳{grossTurnover.toLocaleString()}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              All-time POS sales · Invoiced ৳{invoicedTotal.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Outstanding বাকি (Due)
            </CardTitle>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
              <Wallet className="h-4 w-4" />
            </span>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-baseline justify-between">
              <p className="text-2xl font-bold text-rose-600">
                ৳{totalDue.toLocaleString()}
              </p>
              <span className="text-xs font-semibold text-emerald-700">
                {collectionRate === null ? "— collected" : `${collectionRate}% collected`}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-emerald-600"
                style={{ width: `${collectionRate ?? 0}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Stock Valuation
            </CardTitle>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
              <Package className="h-4 w-4" />
            </span>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              ৳{stockRetailValue.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Cost: ৳{stockCostValue.toLocaleString()} · Est. margin +৳
              {estimatedInventoryMargin.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Cash vs Expenses
            </CardTitle>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <PiggyBank className="h-4 w-4" />
            </span>
          </CardHeader>
          <CardContent>
            <p
              className={`text-2xl font-bold ${
                netCashFlow >= 0 ? "text-emerald-700" : "text-rose-600"
              }`}
            >
              {netCashFlow >= 0 ? "+" : "-"}৳
              {Math.abs(netCashFlow).toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Collected ৳{cashCollected.toLocaleString()} − Expenses ৳
              {totalExpenses.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Interactive Shop Profile + Customer Due & Portal Links */}
      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Store className="h-5 w-5 text-emerald-600" />
              Shop Profile Settings
            </CardTitle>
            <CardDescription>
              Update your shop identity shown on invoices and the customer portal.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ShopSettingsForm
              initialName={shop.name}
              initialPhone={shop.phone ?? ""}
              initialAddress={shop.address ?? ""}
            />
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-emerald-600" />
                Customer Dues & Portal Access
              </CardTitle>
              <CardDescription>
                Check pending বাকি per customer and preview what they see in the Customer Portal.
              </CardDescription>
            </div>
            <Button
              size="sm"
              variant="outline"
              nativeButton={false}
              render={<Link href="/customers" />}
            >
              All Customers
            </Button>
          </CardHeader>
          <CardContent>
            <div className="rounded-xl border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead className="text-right">Bills</TableHead>
                    <TableHead className="text-right">Due (বাকি)</TableHead>
                    <TableHead className="text-right">Portal</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customers.map((customer) => {
                    const due = Number(customer.dueAmount);
                    return (
                      <TableRow key={customer.id}>
                        <TableCell className="font-medium">{customer.name}</TableCell>
                        <TableCell className="font-mono text-xs text-muted-foreground">
                          {customer.phone ?? "—"}
                        </TableCell>
                        <TableCell className="text-right">
                          {customer._count.invoices}
                        </TableCell>
                        <TableCell className="text-right">
                          {due > 0 ? (
                            <Badge variant="destructive">
                              ৳{due.toLocaleString()}
                            </Badge>
                          ) : (
                            <Badge variant="secondary">Cleared</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          {customer.phone ? (
                            <Link
                              href={`/portal?phone=${encodeURIComponent(customer.phone)}`}
                              className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:underline"
                            >
                              View
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          ) : (
                            <span className="text-xs text-muted-foreground">—</span>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  {customers.length === 0 && (
                    <TableRow className="hover:bg-transparent">
                      <TableCell colSpan={5} className="px-4 py-2 sm:px-6">
                        <EmptyState
                          compact
                          icon={Users}
                          tone="violet"
                          title="এখনো কোনো ক্রেতা যোগ হয়নি"
                          description="ক্রেতা যোগ করলেই তাদের বাকি আর কেনাকাটার হিসাব এখানে দেখা যাবে।"
                          action={
                            <Button
                              variant="outline"
                              nativeButton={false}
                              render={<Link href="/customers" />}
                            >
                              ক্রেতা যোগ করুন
                            </Button>
                          }
                        />
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Staff accounts + invites (owner-only page) */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-emerald-600" />
            কর্মচারী আমন্ত্রণ (Staff Invite)
          </CardTitle>
          <CardDescription>
            এখান থেকে মালিক কর্মচারীর email দিয়ে আমন্ত্রণ পাঠান — invite
            link email-এ যাবে, সেটা খুলে কর্মচারী নিজের account খুলবে।
            কর্মচারী POS, পণ্য, ক্রেতা, ইনভয়েস, খরচ আর report পাবে —
            Owner Panel, Billing আর delete শুধু মালিকেরই থাকবে।
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <StaffInviteForm />
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm font-medium">
                Current staff ({staffMembers.length})
              </p>
              {staffMembers.length === 0 ? (
                <EmptyState
                  compact
                  framed
                  icon={UserPlus}
                  tone="sky"
                  title="এখনো কোনো কর্মচারী নেই"
                  description="ওপরে email দিয়ে প্রথম কর্মচারীকে আমন্ত্রণ পাঠান — সে নিজের account খুলে দোকানে কাজ করতে পারবে।"
                />
              ) : (
                staffMembers.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between rounded-xl border p-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {member.name ?? "Staff"}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {member.email}
                      </p>
                    </div>
                    <span className="flex shrink-0 items-center gap-2">
                      <Badge variant="secondary">{member.role}</Badge>
                      <RemoveStaffButton
                        userId={member.id}
                        label={member.name ?? member.email}
                      />
                    </span>
                  </div>
                ))
              )}
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">
                Pending invites ({pendingInvites.length})
              </p>
              {pendingInvites.length === 0 ? (
                <EmptyState
                  compact
                  framed
                  icon={MailCheck}
                  title="কোনো invite অপেক্ষায় নেই"
                  description="আমন্ত্রণ পাঠালে সেটা এখানে দেখা যাবে, কর্মচারী যোগ না দেওয়া পর্যন্ত।"
                />
              ) : (
                pendingInvites.map((invite) => {
                  const expired = invite.expiresAt <= new Date();
                  return (
                    <div
                      key={invite.id}
                      className="flex items-center justify-between rounded-xl border p-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {invite.email}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {expired
                            ? "Expired — invite again to send a fresh link"
                            : `Valid until ${invite.expiresAt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`}
                        </p>
                      </div>
                      <span className="flex shrink-0 items-center gap-2">
                        <Badge variant={expired ? "destructive" : "outline"}>
                          {expired ? "EXPIRED" : invite.role}
                        </Badge>
                        <RevokeInviteButton
                          inviteId={invite.id}
                          email={invite.email}
                        />
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Invoices + Low Stock Action Queue */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Receipt className="h-5 w-5 text-emerald-600" />
                Recent Shop Invoices (Live DB)
              </CardTitle>
              <CardDescription>
                Latest customer bills with itemized counts and payment status.
              </CardDescription>
            </div>
            <Button
              size="sm"
              variant="outline"
              nativeButton={false}
              render={<Link href="/invoices" />}
            >
              Manage Invoices
            </Button>
          </CardHeader>
          <CardContent>
            <div className="rounded-xl border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead className="text-right">Items</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead className="text-right">Paid</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((inv) => (
                    <TableRow key={inv.id}>
                      <TableCell className="font-mono text-xs font-semibold">
                        {inv.invoiceNo}
                      </TableCell>
                      <TableCell>{inv.customer?.name ?? "Walk-in"}</TableCell>
                      <TableCell className="text-right">{inv._count.items}</TableCell>
                      <TableCell className="text-right">
                        ৳{Number(inv.total).toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right text-emerald-700">
                        ৳{Number(inv.paidAmount).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            inv.status === "PAID"
                              ? "secondary"
                              : inv.status === "DUE"
                                ? "destructive"
                                : "outline"
                          }
                        >
                          {inv.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                  {invoices.length === 0 && (
                    <TableRow className="hover:bg-transparent">
                      <TableCell colSpan={6} className="px-4 py-2 sm:px-6">
                        <EmptyState
                          compact
                          icon={Receipt}
                          tone="sky"
                          title="এখনো কোনো ইনভয়েস নেই"
                          description="প্রথম বিক্রি হলেই ইনভয়েসের তালিকা এখানে আসবে।"
                          action={
                            <Button
                              variant="outline"
                              nativeButton={false}
                              render={<Link href="/sales" />}
                            >
                              বিক্রি শুরু করুন
                            </Button>
                          }
                        />
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
                Restock Queue
              </CardTitle>
              <CardDescription>
                Products at or below alert level.
              </CardDescription>
            </div>
            <Button
              size="sm"
              variant="ghost"
              nativeButton={false}
              render={<Link href="/products" />}
            >
              Inventory
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {lowStockProducts.length === 0 ? (
              <EmptyState
                compact
                framed
                icon={PackageCheck}
                title="সব পণ্য ভালোভাবে মজুত আছে 🎉"
                description="কোনো পণ্যই alert সীমার নিচে নেই — restock-এর চিন্তা আপাতত নেই।"
              />
            ) : (
              lowStockProducts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between rounded-xl border p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {p.sku ?? "No SKU"} · Alert ≤ {p.lowStockAlert} {p.unit}
                    </p>
                  </div>
                  <Badge variant="destructive">
                    {p.stock} {p.unit}
                  </Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function AdminSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-40 animate-pulse rounded-2xl bg-muted" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-xl bg-muted" />
        ))}
      </div>
      <div className="h-72 animate-pulse rounded-xl bg-muted" />
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <AdminContent />
    </Suspense>
  );
}
