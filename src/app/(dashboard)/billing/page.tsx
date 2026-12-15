import { connection } from "next/server";
import { Check, Crown, Sparkles, CreditCard } from "lucide-react";
import { db } from "@/lib/db";
import { requireArea } from "@/lib/shop";
import { PRO_PLAN } from "@/lib/payments";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SubscribeButton } from "@/components/billing/subscribe-button";

const proFeatures = [
  "Due-recovery SMS reminders with portal payment links",
  "Owner WhatsApp reports: sales, dues and low stock (coming soon)",
  "Staff accounts with an audit log (coming soon)",
  "Per-product profit reports (coming soon)",
];

export default async function BillingPage() {
  await connection();
  // Billing is owner-only — staff are redirected to /dashboard.
  const { shop } = await requireArea("billing");

  const payments = await db.payment.findMany({
    where: { shopId: shop.id },
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  const now = new Date();
  const isPro =
    shop.plan === PRO_PLAN.id &&
    shop.subscriptionEndsAt !== null &&
    shop.subscriptionEndsAt > now;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Billing & Subscription</h1>
        <p className="text-sm text-muted-foreground">
          Manage your Amar Dokan plan and see payment history.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-muted-foreground" /> Current plan
            </CardTitle>
            <CardDescription>
              {isPro
                ? `Your Pro subscription is active until ${shop.subscriptionEndsAt!.toLocaleDateString(
                    "en-GB",
                    { day: "numeric", month: "short", year: "numeric" }
                  )}.`
                : "You are on the Free plan. Core accounting — products, sales, invoices and due tracking — stays free."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Badge variant={isPro ? "default" : "secondary"} className="text-sm">
              {isPro ? "PRO" : "FREE"}
            </Badge>
          </CardContent>
        </Card>

        <Card className="border-violet-200 bg-gradient-to-br from-violet-50 to-fuchsia-50 dark:border-violet-900 dark:from-violet-950/40 dark:to-fuchsia-950/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-violet-600" /> Amar Dokan Pro
            </CardTitle>
            <CardDescription>
              <span className="text-2xl font-bold text-foreground">
                ৳{PRO_PLAN.priceBdt}
              </span>{" "}
              / 30 days
              <span className="mt-1 block text-xs">
                Pro features are rolling out — subscribers get each one first
                as it launches. Core accounting stays free either way.
              </span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2 text-sm">
              {proFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  {feature}
                </li>
              ))}
            </ul>
            <SubscribeButton
              label={isPro ? "Extend Pro for 30 more days" : "Upgrade to Pro"}
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment history</CardTitle>
          <CardDescription>
            Subscription and customer due payments through SSLCommerz.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {payments.length === 0 ? (
            <EmptyState
              icon={CreditCard}
              tone="violet"
              title="এখনো কোনো payment হয়নি"
              description="Pro subscription বা ক্রেতার বাকি পরিশোধ হলে তার রসিদ এখানে জমা থাকবে।"
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Transaction</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="text-muted-foreground">
                      {payment.createdAt.toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </TableCell>
                    <TableCell>
                      {payment.type === "SUBSCRIPTION"
                        ? "Subscription"
                        : "Customer due"}
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      {payment.tranId}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      ৳{Number(payment.amount).toLocaleString()}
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
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
