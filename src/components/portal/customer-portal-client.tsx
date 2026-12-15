"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Store,
  Phone,
  MapPin,
  Receipt,
  Wallet,
  CheckCircle2,
  ShoppingBag,
  Calendar,
  CreditCard,
  SearchX,
  PartyPopper,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type PortalItem = {
  id: string;
  productName: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

type PortalInvoice = {
  id: string;
  invoiceNo: string;
  status: "PAID" | "PARTIAL" | "DUE";
  total: number;
  paidAmount: number;
  dueAmount: number;
  createdAt: string;
  items: PortalItem[];
};

type PortalShopEntry = {
  customerId: string;
  customerName: string;
  customerPhone: string | null;
  shop: {
    id: string;
    name: string;
    phone: string | null;
    address: string | null;
  };
  totalBilled: number;
  totalPaid: number;
  dueAmount: number;
  invoices: PortalInvoice[];
};

type PortalResponse = {
  found: boolean;
  phone: string;
  customerName: string | null;
  summary: {
    totalShops: number;
    totalInvoices: number;
    totalBilled: number;
    totalPaid: number;
    totalDue: number;
  };
  shops: PortalShopEntry[];
  error?: string;
  needsOtp?: boolean;
};

const demoCustomers = [
  { name: "Rahim Uddin (২টি দোকান)", phone: "01811111111" },
  { name: "Fatema Begum", phone: "01733333333" },
  { name: "Karim Store (Paid)", phone: "01922222222" },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function invoiceStatusBadge(status: PortalInvoice["status"]) {
  if (status === "PAID") {
    return (
      <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
        Paid · পরিশোধ
      </Badge>
    );
  }
  if (status === "PARTIAL") {
    return (
      <Badge variant="secondary" className="bg-amber-100 text-amber-800">
        Partial · আংশিক
      </Badge>
    );
  }
  return <Badge variant="destructive">Due · বাকি</Badge>;
}

function PayDueButton({
  customerId,
  dueAmount,
}: {
  customerId: string;
  dueAmount: number;
}) {
  const [amount, setAmount] = useState(String(dueAmount));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (dueAmount <= 0) return null;

  async function handlePay() {
    const value = Number(amount);
    if (!value || value <= 0) {
      setError("সঠিক পরিমাণ লিখুন।");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/payments/due", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerId, amount: value }),
      });
      const data = (await res.json().catch(() => null)) as {
        gatewayUrl?: string;
        error?: string;
      } | null;
      if (!res.ok || !data?.gatewayUrl) {
        setError(data?.error ?? "পেমেন্ট শুরু করা যায়নি।");
        setLoading(false);
        return;
      }
      window.location.href = data.gatewayUrl;
    } catch {
      setError("নেটওয়ার্ক সমস্যা হয়েছে। আবার চেষ্টা করুন।");
      setLoading(false);
    }
  }

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2">
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            ৳
          </span>
          <Input
            type="number"
            min="1"
            max={dueAmount}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="h-9 w-32 pl-7"
            aria-label="Payment amount"
          />
        </div>
        <Button
          size="sm"
          onClick={handlePay}
          disabled={loading}
          className="bg-emerald-600 hover:bg-emerald-700"
        >
          <CreditCard className="mr-1.5 h-4 w-4" />
          {loading ? "অপেক্ষা করুন..." : "বাকি পরিশোধ করুন"}
        </Button>
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
      <p className="text-[11px] text-muted-foreground">
        bKash, Nagad, Rocket ও card দিয়ে পেমেন্ট করা যাবে
      </p>
    </div>
  );
}

export function CustomerPortalClient() {
  const searchParams = useSearchParams();
  // No default number: nothing is looked up until the customer types
  // their own number (or taps a demo chip).
  const initialPhone = searchParams.get("phone") ?? "";

  const [phone, setPhone] = useState(initialPhone);
  const [data, setData] = useState<PortalResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // OTP step: dues are only shown after the phone owner proves it
  // with a 6-digit code. After that this device is trusted for 30 days.
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [otp, setOtp] = useState("");
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [otpSent, setOtpSent] = useState(false);
  const [devCode, setDevCode] = useState<string | null>(null);

  async function sendOtp(targetPhone: string) {
    setOtpLoading(true);
    setOtpError(null);
    setDevCode(null);
    try {
      const res = await fetch("/api/portal/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: targetPhone }),
      });
      const json = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        devCode?: string;
      } | null;
      if (!res.ok || !json?.ok) {
        setOtpError(json?.error ?? "OTP পাঠানো যায়নি।");
        return;
      }
      setOtpSent(true);
      setStep("otp");
      if (json.devCode) setDevCode(json.devCode);
    } catch {
      setOtpError("নেটওয়ার্ক সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setOtpLoading(false);
    }
  }

  async function verifyOtp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setOtpLoading(true);
    setOtpError(null);
    try {
      const res = await fetch("/api/portal/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, code: otp }),
      });
      const json = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;
      if (!res.ok || !json?.ok) {
        setOtpError(json?.error ?? "যাচাই করা যায়নি।");
        return;
      }
      // Trusted now — the lookup below succeeds without another OTP.
      setStep("phone");
      setOtp("");
      await lookupPhone(phone);
    } catch {
      setOtpError("নেটওয়ার্ক সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setOtpLoading(false);
    }
  }

  async function lookupPhone(targetPhone: string) {
    const cleaned = targetPhone.trim();
    if (cleaned.length < 6) {
      setError("অনুগ্রহ করে কমপক্ষে ৬ সংখ্যার মোবাইল নম্বর দিন।");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/portal?phone=${encodeURIComponent(cleaned)}`
      );
      const json = (await res.json()) as PortalResponse;
      if (!res.ok) {
        setError(json.error ?? "হিসাব লোড করা যায়নি।");
        return;
      }
      // This device is not trusted for this number yet — prove
      // ownership with an OTP first.
      if (json.needsOtp) {
        setData(null);
        await sendOtp(cleaned);
        return;
      }
      setData(json);
    } catch {
      setError("নেটওয়ার্ক সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void lookupPhone(phone);
  }

  return (
    <div className="space-y-6">
      {/* Search Card */}
      <Card className="border-emerald-200/80 shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl">
            আপনার মোবাইল নম্বর দিয়ে হিসাব দেখুন
          </CardTitle>
          <CardDescription>
            কোন দোকান থেকে কী কিনেছেন বা খেয়েছেন, কত টাকা দিয়েছেন এবং কত বাকি আছে—সব এক জায়গায় দেখুন।
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="tel"
                placeholder="যেমন: 01811111111"
                className="h-11 pl-9 text-base"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={loading}
              />
            </div>
            <Button
              type="submit"
              className="h-11 bg-emerald-600 px-6 text-white hover:bg-emerald-700"
              disabled={loading}
            >
              <Search className="mr-2 h-4 w-4" />
              {loading ? "খোঁজা হচ্ছে..." : "হিসাব দেখুন"}
            </Button>
          </form>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-muted-foreground">ডেমো কাস্টমার দেখুন:</span>
            {demoCustomers.map((demo) => (
              <button
                key={demo.phone}
                type="button"
                onClick={() => {
                  setPhone(demo.phone);
                  void lookupPhone(demo.phone);
                }}
                className="rounded-full border bg-muted/50 px-3 py-1 font-medium text-foreground transition-colors hover:border-emerald-400 hover:bg-emerald-50"
              >
                {demo.name} · {demo.phone}
              </button>
            ))}
          </div>

          {error && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          )}
        </CardContent>
      </Card>

      {/* OTP verification */}
      {step === "otp" && (
        <Card className="border-amber-200/80 shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl">OTP দিয়ে যাচাই করুন</CardTitle>
            <CardDescription>
              {phone} নম্বরে ৬ সংখ্যার একটি কোড পাঠানো হয়েছে। কোডটি দিলে
              আপনার বাকির হিসাব দেখতে পাবেন। এই device-এ ৩০ দিন মনে থাকবে।
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={verifyOtp} className="flex flex-col gap-3 sm:flex-row">
              <Input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="৬ সংখ্যার কোড"
                className="h-11 flex-1 text-center text-lg tracking-[0.5em]"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                disabled={otpLoading}
              />
              <Button
                type="submit"
                className="h-11 bg-emerald-600 px-6 text-white hover:bg-emerald-700"
                disabled={otpLoading || otp.length !== 6}
              >
                {otpLoading ? "যাচাই হচ্ছে..." : "যাচাই করুন"}
              </Button>
            </form>
            {devCode && (
              <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
                ডেভ মোড (SMS provider এখনো বসানো হয়নি): আপনার কোড {devCode}
              </p>
            )}
            {otpError && (
              <p className="mt-3 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {otpError}
              </p>
            )}
            <button
              type="button"
              onClick={() => void sendOtp(phone)}
              disabled={otpLoading}
              className="mt-3 text-sm font-medium text-emerald-700 underline-offset-4 hover:underline disabled:opacity-50"
            >
              {otpSent ? "কোড আবার পাঠান" : "কোড পাঠান"}
            </button>
          </CardContent>
        </Card>
      )}

      {/* Results */}
      {data && !data.found && (
        <Card>
          <CardContent className="p-0">
            <EmptyState
              icon={SearchX}
              tone="amber"
              title={`“${data.phone}” নম্বরে কোনো দোকানের হিসাব পাওয়া যায়নি`}
              description="নম্বরটা ঠিক আছে কিনা দেখে আবার চেষ্টা করুন — দোকানে যে নম্বরটা দেওয়া আছে, সেটাই লাগবে।"
            />
          </CardContent>
        </Card>
      )}

      {data && data.found && (
        <div className="space-y-6">
          {/* Customer Banner + Summary Strip */}
          <div className="rounded-2xl border bg-gradient-to-r from-emerald-900 via-emerald-700 to-teal-600 p-6 text-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-medium text-emerald-200">
                  Customer Ledger · কাস্টমার হিসাব
                </p>
                <h2 className="mt-1 text-2xl font-bold">{data.customerName}</h2>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-emerald-100">
                  <Phone className="h-3.5 w-3.5" />
                  {data.phone}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {data.summary.totalDue > 0 ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-4 py-1.5 text-sm font-bold text-emerald-950">
                    <Wallet className="h-4 w-4" />
                    মোট বাকি: ৳{data.summary.totalDue.toLocaleString()}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-4 py-1.5 text-sm font-semibold text-emerald-100 ring-1 ring-emerald-300/40">
                    <CheckCircle2 className="h-4 w-4" />
                    সব টাকা পরিশোধ
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground">
                  মোট দোকান (Shops)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{data.summary.totalShops}টি</p>
                <p className="text-xs text-muted-foreground">
                  {data.summary.totalInvoices}টি বিল/ভাউচার
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground">
                  মোট কেনাকাটা / খাওয়া
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">
                  ৳{data.summary.totalBilled.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">Total billed amount</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground">
                  মোট পরিশোধ (Paid)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-emerald-600">
                  ৳{data.summary.totalPaid.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">Total cash/online paid</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground">
                  মোট বাকি (Total Due)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p
                  className={`text-2xl font-bold ${
                    data.summary.totalDue > 0 ? "text-rose-600" : "text-emerald-600"
                  }`}
                >
                  ৳{data.summary.totalDue.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">
                  {data.summary.totalDue > 0 ? "Remaining balance" : "No pending dues"}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Shop-by-shop Breakdown */}
          <div className="space-y-5">
            {data.shops.map((entry) => (
              <Card key={entry.customerId} className="overflow-hidden shadow-xs">
                <CardHeader className="border-b bg-muted/30">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div className="flex items-start gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                        <Store className="h-5 w-5" />
                      </span>
                      <div>
                        <CardTitle className="text-lg">{entry.shop.name}</CardTitle>
                        <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                          {entry.shop.address && (
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5" />
                              {entry.shop.address}
                            </span>
                          )}
                          {entry.shop.phone && (
                            <span className="inline-flex items-center gap-1">
                              <Phone className="h-3.5 w-3.5" />
                              {entry.shop.phone}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <div className="rounded-lg border bg-background px-3 py-1.5">
                        <span className="text-muted-foreground">মোট বিল: </span>
                        <span className="font-semibold">
                          ৳{entry.totalBilled.toLocaleString()}
                        </span>
                      </div>
                      <div className="rounded-lg border bg-background px-3 py-1.5">
                        <span className="text-muted-foreground">জমা: </span>
                        <span className="font-semibold text-emerald-600">
                          ৳{entry.totalPaid.toLocaleString()}
                        </span>
                      </div>
                      <div
                        className={`rounded-lg border px-3 py-1.5 font-semibold ${
                          entry.dueAmount > 0
                            ? "border-rose-200 bg-rose-50 text-rose-700"
                            : "border-emerald-200 bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        বাকি: ৳{entry.dueAmount.toLocaleString()}
                      </div>
                    </div>
                    <PayDueButton
                      customerId={entry.customerId}
                      dueAmount={entry.dueAmount}
                    />
                  </div>
                </CardHeader>

                <CardContent className="divide-y pt-4">
                  {entry.invoices.length === 0 ? (
                    entry.dueAmount > 0 ? (
                      <EmptyState
                        compact
                        icon={Receipt}
                        tone="sky"
                        title="এখনো কোনো বিল যুক্ত নেই"
                        description={`এই দোকানে আপনার বর্তমান বাকি ৳${entry.dueAmount.toLocaleString()} — বিস্তারিত বিল যোগ হলে এখানে দেখা যাবে।`}
                      />
                    ) : (
                      <EmptyState
                        compact
                        icon={PartyPopper}
                        title="কোনো বাকি নেই 🎉"
                        description="এই দোকানে আপনার সব হিসাব পরিষ্কার — ধন্যবাদ!"
                      />
                    )
                  ) : (
                    entry.invoices.map((inv) => (
                      <div key={inv.id} className="space-y-3 py-4 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <Receipt className="h-4 w-4 text-emerald-600" />
                            <span className="font-mono text-sm font-semibold">
                              {inv.invoiceNo}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                              <Calendar className="h-3.5 w-3.5" />
                              {formatDate(inv.createdAt)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            {invoiceStatusBadge(inv.status)}
                          </div>
                        </div>

                        {/* Items Table */}
                        <div className="rounded-xl border bg-muted/20 p-3">
                          <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                            <ShoppingBag className="h-3.5 w-3.5" />
                            কী কী নিয়েছেন / খেয়েছেন:
                          </p>
                          <div className="space-y-1.5">
                            {inv.items.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between text-sm"
                              >
                                <span>
                                  <span className="font-medium">{item.productName}</span>{" "}
                                  <span className="text-xs text-muted-foreground">
                                    ({item.quantity} {item.unit} × ৳{item.unitPrice})
                                  </span>
                                </span>
                                <span className="font-medium">
                                  ৳{item.lineTotal.toLocaleString()}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-xs">
                            <span>
                              মোট: <strong>৳{inv.total.toLocaleString()}</strong> · জমা:{" "}
                              <strong className="text-emerald-600">
                                ৳{inv.paidAmount.toLocaleString()}
                              </strong>
                            </span>
                            <span
                              className={
                                inv.dueAmount > 0
                                  ? "font-semibold text-rose-600"
                                  : "font-semibold text-emerald-600"
                              }
                            >
                              {inv.dueAmount > 0
                                ? `এই বিলে বাকি: ৳${inv.dueAmount.toLocaleString()}`
                                : "পূর্ণ পরিশোধিত"}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
