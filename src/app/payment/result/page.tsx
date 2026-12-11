import Link from "next/link";
import { CheckCircle2, XCircle, Ban } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function PaymentResultPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;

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
        : {
            icon: <XCircle className="h-14 w-14 text-rose-600" />,
            title: "Payment failed · পেমেন্ট ব্যর্থ হয়েছে",
            message:
              "দুঃখিত, পেমেন্ট সম্পন্ন করা যায়নি। আবার চেষ্টা করুন।",
          };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/25 px-4">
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
    </div>
  );
}
