import Link from "next/link";
import {
  Store,
  Package,
  ShoppingCart,
  FileText,
  Users,
  BarChart3,
  BellRing,
  ArrowRight,
  Check,
  Sparkles,
  TrendingUp,
  TriangleAlert,
  Wallet,
  LayoutDashboard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Package,
    title: "Product & Inventory",
    description:
      "Keep your full catalog in one place with stock levels and automatic low-stock alerts before you run out.",
    chip: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: ShoppingCart,
    title: "Fast Sales Entry",
    description:
      "Record a sale in seconds — stock updates automatically, no manual khata calculations.",
    chip: "bg-amber-100 text-amber-700",
  },
  {
    icon: FileText,
    title: "Invoices & PDF",
    description:
      "Create professional invoices, download or print them as PDF, and track who has paid and who hasn't.",
    chip: "bg-sky-100 text-sky-700",
  },
  {
    icon: Users,
    title: "Customer Dues (বাকি)",
    description:
      "Per-customer due tracking so you always know exactly how much baki is outstanding.",
    chip: "bg-rose-100 text-rose-700",
  },
  {
    icon: BarChart3,
    title: "Reports & Charts",
    description:
      "Daily sales, stock value and profit overview with clear charts — no spreadsheet needed.",
    chip: "bg-violet-100 text-violet-700",
  },
  {
    icon: BellRing,
    title: "Smart Alerts",
    description:
      "Get notified when stock runs low or a customer's due crosses your limit.",
    chip: "bg-orange-100 text-orange-700",
  },
];

const steps = [
  {
    title: "Create your shop",
    description: "Sign up and add your shop details in under a minute.",
  },
  {
    title: "Add your products",
    description: "Enter products with purchase and selling prices and current stock.",
  },
  {
    title: "Start selling",
    description: "Record sales, print invoices and watch your reports grow.",
  },
];

const stats = [
  { value: "৳0", label: "to get started" },
  { value: "100+", label: "products on the free plan" },
  { value: "বাংলা + EN", label: "full bilingual interface" },
  { value: "Any device", label: "phone, tablet or computer" },
];

const chartBars = [40, 55, 45, 70, 60, 85, 75];

function DashboardPreview() {
  return (
    <div className="relative mx-auto mt-14 max-w-4xl">
      {/* Floating cards */}
      <div className="absolute -left-4 top-10 z-10 hidden items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-xl ring-1 ring-black/5 sm:flex lg:-left-16">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
          <TriangleAlert className="h-5 w-5" />
        </span>
        <span className="text-left">
          <span className="block text-xs font-medium text-muted-foreground">Low stock alert</span>
          <span className="block text-sm font-semibold text-foreground">Miniket Rice 5kg — 3 left</span>
        </span>
      </div>
      <div className="absolute -right-4 bottom-10 z-10 hidden items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-xl ring-1 ring-black/5 sm:flex lg:-right-16">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
          <Wallet className="h-5 w-5" />
        </span>
        <span className="text-left">
          <span className="block text-xs font-medium text-muted-foreground">বাকি collected</span>
          <span className="block text-sm font-semibold text-foreground">Rahim Uddin — ৳850</span>
        </span>
      </div>

      {/* Browser window */}
      <div className="overflow-hidden rounded-2xl bg-white text-left shadow-2xl ring-1 ring-black/10">
        <div className="flex items-center gap-2 border-b bg-muted/60 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-rose-400" />
          <span className="h-3 w-3 rounded-full bg-amber-400" />
          <span className="h-3 w-3 rounded-full bg-emerald-400" />
          <span className="ml-3 hidden rounded-md bg-white px-3 py-1 text-xs text-muted-foreground sm:block">
            amardokan.app/dashboard
          </span>
        </div>
        <div className="flex">
          <div className="hidden w-44 shrink-0 flex-col gap-1 border-r bg-emerald-50/60 p-3 sm:flex">
            <span className="mb-2 flex items-center gap-2 px-2 text-sm font-semibold text-emerald-900">
              <Store className="h-4 w-4" /> Amar Dokan
            </span>
            {[
              { icon: LayoutDashboard, label: "Dashboard", active: true },
              { icon: Package, label: "Products", active: false },
              { icon: ShoppingCart, label: "Sales", active: false },
              { icon: FileText, label: "Invoices", active: false },
              { icon: Users, label: "Customers", active: false },
            ].map((item) => (
              <span
                key={item.label}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium",
                  item.active
                    ? "bg-emerald-600 text-white"
                    : "text-emerald-900/60"
                )}
              >
                <item.icon className="h-3.5 w-3.5" /> {item.label}
              </span>
            ))}
          </div>
          <div className="min-w-0 flex-1 space-y-3 p-4">
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Today's sales", value: "৳12,450", delta: "+18%" },
                { label: "Products", value: "128", delta: "+6" },
                { label: "Total বাকি", value: "৳3,270", delta: "-12%" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border bg-white p-3">
                  <p className="truncate text-[11px] text-muted-foreground">{stat.label}</p>
                  <p className="text-base font-bold text-foreground sm:text-lg">{stat.value}</p>
                  <p className="flex items-center gap-1 text-[11px] font-medium text-emerald-600">
                    <TrendingUp className="h-3 w-3" /> {stat.delta}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border bg-white p-3">
              <p className="mb-2 text-xs font-medium text-muted-foreground">Sales — last 7 days</p>
              <div className="flex h-24 items-end gap-2">
                {chartBars.map((height, i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex-1 rounded-t-md",
                      i === chartBars.length - 1 ? "bg-amber-400" : "bg-emerald-500"
                    )}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Store className="h-5 w-5" />
            </span>
            Amar Dokan
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#features" className="text-muted-foreground hover:text-foreground">
              Features
            </a>
            <a href="#how" className="text-muted-foreground hover:text-foreground">
              How it works
            </a>
            <a href="#pricing" className="text-muted-foreground hover:text-foreground">
              Pricing
            </a>
            <Link href="/portal" className="font-semibold text-emerald-700 hover:text-emerald-800">
              Customer Portal
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" nativeButton={false} render={<Link href="/login" />}>
              Sign in
            </Button>
            <Button nativeButton={false} render={<Link href="/register" />}>
              Get started
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-emerald-800 via-emerald-600 to-teal-500 text-white">
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -right-16 h-96 w-96 rounded-full bg-amber-300/20 blur-3xl" />
          <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-16 text-center lg:pt-24">
            <p className="mx-auto inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium ring-1 ring-white/25">
              <Sparkles className="h-4 w-4 text-amber-300" />
              Made for small shops in Bangladesh
            </p>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              আপনার দোকানের হিসাব,{" "}
              <span className="text-amber-300">এখন এক জায়গায়</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-emerald-50/90">
              Amar Dokan replaces the paper khata — manage products, sales,
              invoices and customer dues from your phone or computer, in Bangla
              and English.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                size="lg"
                nativeButton={false}
                render={<Link href="/register" />}
                className="bg-amber-400 font-semibold text-emerald-950 hover:bg-amber-300"
              >
                Start free <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={<Link href="/login" />}
                className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                Try the demo
              </Button>
            </div>
            <p className="mt-4 text-sm text-emerald-50/80">
              No credit card required · Works on any device
            </p>
            <DashboardPreview />
          </div>
        </section>

        {/* Stats */}
        <section className="border-b bg-background">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-10 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-bold text-emerald-700 sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="bg-emerald-50/50 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight">
              Everything your shop needs
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
              One simple system for the daily work of running a small shop.
            </p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="border-emerald-100 shadow-sm transition-shadow hover:shadow-md">
                  <CardHeader>
                    <span className={cn("flex h-12 w-12 items-center justify-center rounded-2xl", feature.chip)}>
                      <feature.icon className="h-6 w-6" />
                    </span>
                    <CardTitle className="mt-3">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight">
              How it works
            </h2>
            <div className="relative mt-12 grid gap-8 md:grid-cols-3">
              <div className="absolute left-0 right-0 top-6 hidden border-t-2 border-dashed border-emerald-200 md:block" />
              {steps.map((step, index) => (
                <div key={step.title} className="relative text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-lg font-bold text-white ring-4 ring-emerald-100">
                    {index + 1}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="bg-emerald-50/50 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight">
              Simple pricing
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
              Start free. Upgrade only when your shop grows.
            </p>
            <div className="mx-auto mt-12 grid max-w-3xl gap-6 md:grid-cols-2">
              <Card className="border-emerald-100 shadow-sm">
                <CardHeader>
                  <CardTitle>Free</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-3xl font-bold">
                    ৳0 <span className="text-sm font-normal text-muted-foreground">/ month</span>
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2"><Check className="h-4 w-4 text-emerald-600" /> Up to 100 products</li>
                    <li className="flex gap-2"><Check className="h-4 w-4 text-emerald-600" /> Sales & stock tracking</li>
                    <li className="flex gap-2"><Check className="h-4 w-4 text-emerald-600" /> Customer due list</li>
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full"
                    nativeButton={false}
                    render={<Link href="/register" />}
                  >
                    Start free
                  </Button>
                </CardContent>
              </Card>
              <Card className="relative border-2 border-emerald-600 shadow-lg">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-emerald-950">
                  Most popular
                </span>
                <CardHeader>
                  <CardTitle>Pro</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-3xl font-bold">
                    ৳299 <span className="text-sm font-normal text-muted-foreground">/ month</span>
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2"><Check className="h-4 w-4 text-emerald-600" /> Unlimited products</li>
                    <li className="flex gap-2"><Check className="h-4 w-4 text-emerald-600" /> PDF invoices & reports</li>
                    <li className="flex gap-2"><Check className="h-4 w-4 text-emerald-600" /> Staff accounts</li>
                    <li className="flex gap-2"><Check className="h-4 w-4 text-emerald-600" /> Priority support</li>
                  </ul>
                  <Button
                    className="w-full"
                    nativeButton={false}
                    render={<Link href="/register" />}
                  >
                    Start Pro trial
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-emerald-800 to-teal-600 py-16 text-white">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              আজই শুরু করুন — খাতা থেকে ডিজিটালে
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-emerald-50/90">
              Set up your shop in under a minute. Your first 100 products are
              completely free, forever.
            </p>
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/register" />}
              className="mt-8 bg-amber-400 font-semibold text-emerald-950 hover:bg-amber-300"
            >
              Create free account <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </section>
      </main>

      <footer className="bg-emerald-950 py-10 text-emerald-100/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm md:flex-row">
          <div className="flex items-center gap-2 font-semibold text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <Store className="h-4 w-4" />
            </span>
            Amar Dokan
          </div>
          <p>© <CopyrightYear /> Amar Dokan. Built for small shops in Bangladesh.</p>
        </div>
      </footer>
    </div>
  );
}
