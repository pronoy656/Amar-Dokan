import { Suspense } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  Ban,
  HelpCircle,
  Clock,
  Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";

// cacheComponents: searchParams + the payment lookup are uncached dynamic
// data, so they must live inside a <Suspense> boundary. The outer page
// stays static (prerenderable) and streams the result card in once the
// payment status resolves, instead of blocking prerender at build time.
export default function PaymentResultPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; tran_id?: string }>;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/25 px-4">
      <Suspense fallback={<PaymentResultFallback />}>
        <PaymentResultCard searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

function PaymentResultFallback() {
  return (
    <Card className="w-full max-w-md text-center">
      <CardHeader className="items-center space-y-3">
        <Loader2 className="h-14 w-14 animate-spin text-muted-foreground" />
        <CardTitle className="text-xl">
          Payment is being confirmed · পেমেন্ট যাচাই করা হচ্ছে
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          এক মুহূর্ত অপেক্ষা করুন, পেমেন্টের অবস্থা যাচাই করা হচ্ছে।
        </p>
      </CardContent>
    </Card>
  );
}

async function PaymentResultCard({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; tran_id?: string }>;
}) {
  const { tran_id: tranId } = await searchParams;

  // Never trust the ?status= query param alone: the message comes from
  // the payment's real status in the database. Without a tran_id (or
  // with an unknown one) nothing is confirmed — show a neutral message
  // instead of a success screen.
  type DisplayStatus = "success" | "cancelled" | "failed" | "pending" | "unknown";
  let status: DisplayStatus = "unknown";

  if (tranId) {
    const payment = await db.payment.findUnique({
      where: { tranId },
      select: { status: true },
    });
    if (payment) {
      status =
        payment.status === "PAID"
          ? "success"
          : payment.status === "CANCELLED"
            ? "cancelled"
            : payment.status === "PENDING"
              ? "pending"
              : "failed";
    }
  }

  const config =
    status === "success"
      ? {
          icon: <CheckCircle2 className="h-14 w-14 text-emerald-600" />,
          title: "Payment successful · পেমেন্ট সফল হয়েছে",
          message:
            "ধন্যবাদ! আপনার পেমেন্ট গ্রহণ করা হয়েছে এবং হিসাব আপডেট হয়ে গেছে।",
        }
      : status === "cancelled"
        ? {
            icon: <Ban className="h-14 w-14 text-amber-500" />,
            title: "Payment cancelled · পেমেন্ট বাতিল হয়েছে",
            message: "আপনি পেমেন্ট বাতিল করেছেন। কোনো টাকা কাটা হয়নি।",
          }
        : status === "pending"
          ? {
              icon: <Clock className="h-14 w-14 text-amber-500" />,
              title: "Payment is being confirmed · পেমেন্ট যাচাই করা হচ্ছে",
              message:
                "আপনার পেমেন্ট এখনো যাচাই হচ্ছে। কিছুক্ষণ পর Billing বা Portal থেকে হিসাব দেখে নিন।",
            }
          : status === "unknown"
            ? {
                icon: <HelpCircle className="h-14 w-14 text-muted-foreground" />,
                title: "Payment status could not be confirmed",
                message:
                  "এই পেমেন্টের অবস্থা যাচাই করা যায়নি। টাকা কাটা গেছে কিনা Billing বা Portal থেকে দেখে নিন।",
              }
            : {
                icon: <XCircle className="h-14 w-14 text-rose-600" />,
                title: "Payment failed · পেমেন্ট ব্যর্থ হয়েছে",
                message:
                  "দুঃখিত, পেমেন্ট সম্পন্ন করা যায়নি। আবার চেষ্টা করুন।",
              };

  return (
    <Card className="w-full max-w-md text-center">
      <CardHeader className="items-center space-y-3">
        {config.icon}
        <CardTitle className="text-xl">{config.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <p className="text-sm text-muted-foreground">{config.message}</p>
        <div className="flex justify-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
          >
            Dashboard
          </Link>
          <Link
            href="/portal"
            className="inline-flex h-9 items-center justify-center rounded-lg border border-input bg-background px-4 text-sm font-medium transition-colors hover:bg-muted"
          >
            Customer Portal
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
