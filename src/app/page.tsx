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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Package,
    title: "Product & Inventory",
    description:
      "Keep your full catalog in one place with stock levels and automatic low-stock alerts before you run out.",
  },
  {
    icon: ShoppingCart,
    title: "Fast Sales Entry",
    description:
      "Record a sale in seconds — stock updates automatically, no manual khata calculations.",
  },
  {
    icon: FileText,
    title: "Invoices & PDF",
    description:
      "Create professional invoices, download or print them as PDF, and track who has paid and who hasn't.",
  },
  {
    icon: Users,
    title: "Customer Dues (বাকি)",
    description:
      "Per-customer due tracking so you always know exactly how much baki is outstanding.",
  },
  {
    icon: BarChart3,
    title: "Reports & Charts",
    description:
      "Daily sales, stock value and profit overview with clear charts — no spreadsheet needed.",
  },
  {
    icon: BellRing,
    title: "Smart Alerts",
    description:
      "Get notified when stock runs low or a customer's due crosses your limit.",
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

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
            <Store className="h-6 w-6" />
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
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Get started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-6 py-20 text-center lg:py-28">
          <p className="mb-4 text-sm font-medium uppercase tracking-wide text-muted-foreground">
            Made for small shops in Bangladesh
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            আপনার দোকানের হিসাব, এখন এক জায়গায়
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Amar Dokan replaces the paper khata — manage products, sales,
            invoices and customer dues from your phone or computer, in Bangla
            and English.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/register">
                Start free <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/login">Try the demo</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            No credit card required · Works on any device
          </p>
        </section>

        <section id="features" className="border-t bg-muted/40 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight">
              Everything your shop needs
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
              One simple system for the daily work of running a small shop.
            </p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card key={feature.title}>
                    <CardHeader>
                      <Icon className="h-8 w-8" />
                      <CardTitle className="mt-2">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="how" className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight">
              How it works
            </h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {steps.map((step, index) => (
                <div key={step.title} className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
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

        <section id="pricing" className="border-t bg-muted/40 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight">
              Simple pricing
            </h2>
            <div className="mx-auto mt-12 grid max-w-3xl gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Free</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-3xl font-bold">
                    ৳0 <span className="text-sm font-normal text-muted-foreground">/ month</span>
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2"><Check className="h-4 w-4" /> Up to 100 products</li>
                    <li className="flex gap-2"><Check className="h-4 w-4" /> Sales & stock tracking</li>
                    <li className="flex gap-2"><Check className="h-4 w-4" /> Customer due list</li>
                  </ul>
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/register">Start free</Link>
                  </Button>
                </CardContent>
              </Card>
              <Card className="border-primary">
                <CardHeader>
                  <CardTitle>Pro</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-3xl font-bold">
                    ৳299 <span className="text-sm font-normal text-muted-foreground">/ month</span>
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2"><Check className="h-4 w-4" /> Unlimited products</li>
                    <li className="flex gap-2"><Check className="h-4 w-4" /> PDF invoices & reports</li>
                    <li className="flex gap-2"><Check className="h-4 w-4" /> Staff accounts</li>
                    <li className="flex gap-2"><Check className="h-4 w-4" /> Priority support</li>
                  </ul>
                  <Button className="w-full" asChild>
                    <Link href="/register">Start Pro trial</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground md:flex-row">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <Store className="h-5 w-5" />
            Amar Dokan
          </div>
          <p>© {new Date().getFullYear()} Amar Dokan. Built for small shops in Bangladesh.</p>
        </div>
      </footer>
    </div>
  );
}
