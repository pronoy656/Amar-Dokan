import Image from "next/image";
import Link from "next/link";
import {
  ShoppingBag,
  ArrowRight,
  Play,
  Sparkles,
  Package,
  BarChart3,
  Users,
  TriangleAlert,
  Wallet,
  Bell,
  Store,
  Check,
  Rocket,
  LayoutDashboard,
  ShoppingCart,
  FileText,
  Settings,
  LogOut,
  Search,
  TrendingUp,
  Egg,
  Milk,
  Wheat,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5Z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.5.4 7.8.4 7.8.4s6.3 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.8 4h2.7l-6 6.8L21.5 20h-5.5l-4.3-5.6L6.7 20H4l6.4-7.3L3.6 4h5.6l3.9 5.1L17.8 4Zm-1 14.4h1.5L8.6 5.5H7L16.8 18.4Z" />
    </svg>
  );
}

const features = [
  {
    icon: BarChart3,
    title: "বিক্রির বিশ্লেষণ",
    description: "কোন পণ্য বেশি বিক্রি হচ্ছে তা জানুন সহজেই।",
  },
  {
    icon: Package,
    title: "স্টক ম্যানেজমেন্ট",
    description: "কতগুলো পণ্য আছে, কোনটা লো স্টক — সবই দেখুন।",
  },
  {
    icon: Wallet,
    title: "বাকি হিসাব ট্র্যাক",
    description: "কোন গ্রাহকের কত বাকি, সব এক জায়গায়।",
  },
  {
    icon: Bell,
    title: "নোটিফিকেশন",
    description: "বাকি থাকলে গ্রাহককে অটোমেটিক নোটিফিকেশন দিন।",
  },
  {
    icon: Users,
    title: "গ্রাহক ব্যবস্থাপনা",
    description: "আপনার গ্রাহকদের সম্পূর্ণ তথ্য সংরক্ষণ করুন।",
  },
];

const steps = [
  {
    icon: Store,
    title: "আপনার দোকান রেজিস্টার করুন",
    description: "কয়েক মিনিটেই আপনার দোকান তৈরি করুন।",
  },
  {
    icon: Package,
    title: "স্টক ও বিক্রির তথ্য যোগ করুন",
    description: "আপনার পণ্যের তালিকা এবং বিক্রির তথ্য দিন।",
  },
  {
    icon: BarChart3,
    title: "সম্পূর্ণ হিসাব পান",
    description: "সব রিপোর্ট ও বিশ্লেষণ দেখুন এক জায়গায়।",
  },
];

const floatingCards = [
  {
    icon: Package,
    label: "মোট পণ্য",
    value: "1,250 টি",
    iconBg: "bg-amber-100 text-amber-600",
    className: "left-0 top-6 sm:-left-6",
    delay: "0s",
  },
  {
    icon: BarChart3,
    label: "আজকের বিক্রি",
    value: "৳ 24,750",
    iconBg: "bg-violet-100 text-violet-600",
    className: "bottom-24 left-0 sm:-left-10",
    delay: "1.2s",
  },
  {
    icon: Users,
    label: "মোট গ্রাহক",
    value: "850+",
    iconBg: "bg-sky-100 text-sky-600",
    className: "right-0 top-16 sm:-right-6",
    delay: "0.6s",
  },
  {
    icon: TriangleAlert,
    label: "লো স্টক",
    value: "5 টি",
    iconBg: "bg-amber-100 text-amber-600",
    className: "bottom-8 right-0 sm:-right-4",
    delay: "1.8s",
  },
];

const dashboardStats = [
  {
    icon: ShoppingCart,
    label: "আজকের বিক্রি",
    value: "৳ 24,750",
    delta: "↑ 12%",
    iconBg: "bg-violet-100 text-violet-600",
  },
  {
    icon: Package,
    label: "মোট পণ্য",
    value: "1,250",
    delta: "↑ 5%",
    iconBg: "bg-emerald-100 text-emerald-600",
  },
  {
    icon: Users,
    label: "মোট গ্রাহক",
    value: "850",
    delta: "↑ 8%",
    iconBg: "bg-orange-100 text-orange-600",
  },
  {
    icon: TriangleAlert,
    label: "লো স্টক",
    value: "5 টি",
    delta: "",
    iconBg: "bg-rose-100 text-rose-600",
  },
];

const topProducts = [
  { icon: Wheat, name: "চাল ৫ কেজি", sold: "120 টি" },
  { icon: Milk, name: "তেল ১ লিটার", sold: "98 টি" },
  { icon: Egg, name: "ডিম (ডজন)", sold: "85 টি" },
];

const sidebarItems = [
  { icon: LayoutDashboard, label: "ড্যাশবোর্ড", active: true },
  { icon: Package, label: "স্টক ম্যানেজমেন্ট", active: false },
  { icon: ShoppingCart, label: "বিক্রি রিপোর্ট", active: false },
  { icon: Users, label: "গ্রাহক তালিকা", active: false },
  { icon: FileText, label: "বাকি হিসাব", active: false },
  { icon: Bell, label: "নোটিফিকেশন", active: false },
  { icon: Settings, label: "সেটিংস", active: false },
];

function DashboardMockup() {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-violet-100">
      <div className="flex">
        {/* Mini sidebar */}
        <div className="hidden w-44 shrink-0 flex-col bg-violet-950 p-3 text-violet-100 sm:flex">
          <span className="mb-4 flex items-center gap-2 px-2 text-sm font-bold text-white">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-600">
              <ShoppingBag className="h-4 w-4" />
            </span>
            Amar Dokan
          </span>
          {sidebarItems.map((item) => (
            <span
              key={item.label}
              className={cn(
                "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium",
                item.active ? "bg-violet-600 text-white" : "text-violet-200/70"
              )}
            >
              <item.icon className="h-3.5 w-3.5" /> {item.label}
            </span>
          ))}
          <span className="mt-auto flex items-center gap-2 rounded-lg bg-white/10 px-2 py-1.5 text-xs font-medium text-white">
            <LogOut className="h-3.5 w-3.5" /> লগ আউট
          </span>
        </div>

        {/* Main panel */}
        <div className="min-w-0 flex-1 bg-violet-50/50 p-4">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex flex-1 items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs text-muted-foreground ring-1 ring-violet-100">
              <Search className="h-3.5 w-3.5" /> কিছু খুঁজুন...
            </span>
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white ring-1 ring-violet-100">
              <Bell className="h-3.5 w-3.5 text-violet-600" />
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-rose-500" />
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
              P
            </span>
          </div>

          <p className="mb-3 text-base font-bold text-violet-950">ড্যাশবোর্ড</p>

          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {dashboardStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white p-3 ring-1 ring-violet-100">
                <span className={cn("flex h-8 w-8 items-center justify-center rounded-full", stat.iconBg)}>
                  <stat.icon className="h-4 w-4" />
                </span>
                <p className="mt-2 truncate text-[11px] text-muted-foreground">{stat.label}</p>
                <p className="text-sm font-bold text-violet-950">{stat.value}</p>
                {stat.delta && (
                  <p className="flex items-center gap-0.5 text-[10px] font-semibold text-emerald-600">
                    <TrendingUp className="h-3 w-3" /> {stat.delta}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-2.5 grid gap-2.5 lg:grid-cols-5">
            <div className="rounded-2xl bg-white p-3 ring-1 ring-violet-100 lg:col-span-3">
              <p className="mb-2 text-xs font-semibold text-violet-950">
                বিক্রির প্রবণতা (শেষ ৭ দিন)
              </p>
              <svg viewBox="0 0 300 110" className="w-full">
                <defs>
                  <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,80 L50,65 L100,75 L150,45 L200,55 L250,30 L300,40 L300,110 L0,110 Z"
                  fill="url(#salesFill)"
                />
                <path
                  d="M0,80 L50,65 L100,75 L150,45 L200,55 L250,30 L300,40"
                  fill="none"
                  stroke="#7c3aed"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {[
                  [0, 80],
                  [50, 65],
                  [100, 75],
                  [150, 45],
                  [200, 55],
                  [250, 30],
                  [300, 40],
                ].map(([x, y]) => (
                  <circle key={x} cx={x} cy={y} r="3.5" fill="#7c3aed" stroke="#fff" strokeWidth="1.5" />
                ))}
              </svg>
              <div className="mt-1 flex justify-between text-[9px] text-muted-foreground">
                {["সোম", "মঙ্গল", "বুধ", "বৃহস্পতি", "শুক্র", "শনি", "রবি"].map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white p-3 ring-1 ring-violet-100 lg:col-span-2">
              <p className="mb-2 text-xs font-semibold text-violet-950">সর্বাধিক বিক্রিত পণ্য</p>
              <div className="space-y-2">
                {topProducts.map((product) => (
                  <div key={product.name} className="flex items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                      <product.icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1 truncate text-xs font-medium text-violet-950">
                      {product.name}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">{product.sold}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-violet-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold text-violet-950">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white">
              <ShoppingBag className="h-5 w-5" />
            </span>
            Amar Dokan
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#" className="border-b-2 border-violet-600 pb-0.5 text-violet-700">
              হোম
            </a>
            <a href="#features" className="text-violet-950/70 hover:text-violet-700">
              বৈশিষ্ট্য
            </a>
            <a href="#how" className="text-violet-950/70 hover:text-violet-700">
              কিভাবে কাজ করে
            </a>
            <a href="#support" className="text-violet-950/70 hover:text-violet-700">
              সাপোর্ট
            </a>
          </nav>
          <Button asChild className="rounded-full bg-violet-600 px-5 hover:bg-violet-700">
            <Link href="/register" className="inline-flex items-center justify-center gap-1.5">
              এখনই শুরু করুন <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-violet-100/60">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-violet-200/50 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 top-40 h-64 w-64 rounded-full bg-fuchsia-100/60 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-28 pt-14 lg:grid-cols-2 lg:pt-20">
            <div>
              <p className="inline-flex animate-fade-up items-center gap-2 rounded-full bg-violet-100 px-4 py-1.5 text-sm font-semibold text-violet-700">
                <Sparkles className="h-4 w-4" />
                স্মার্ট দোকান ব্যবস্থাপনার নতুন যুগ
              </p>
              <h1
                className="mt-6 animate-fade-up text-4xl font-bold leading-tight tracking-tight text-violet-950 sm:text-5xl lg:text-[3.4rem]"
                style={{ animationDelay: "0.1s" }}
              >
                আপনার দোকানের সম্পূর্ণ হিসাব এখন{" "}
                <span className="text-violet-600">এক জায়গায়!</span>
              </h1>
              <p
                className="mt-5 max-w-lg animate-fade-up text-lg text-violet-950/60"
                style={{ animationDelay: "0.2s" }}
              >
                Amar Dokan এর মাধ্যমে আপনার দোকানের স্টক, বিক্রি, বাকি হিসাব এবং
                গ্রাহকের তথ্য সহজেই পরিচালনা করুন।
              </p>
              <div
                className="mt-8 flex animate-fade-up flex-col gap-3 sm:flex-row"
                style={{ animationDelay: "0.3s" }}
              >
                <Button
                  size="lg"
                  asChild
                  className="rounded-full bg-violet-600 px-7 shadow-lg shadow-violet-600/25 hover:bg-violet-700"
                >
                  <Link href="/register" className="inline-flex items-center justify-center gap-2">
                    এখনই শুরু করুন <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="rounded-full border-violet-200 px-7 text-violet-700 hover:bg-violet-50 hover:text-violet-800"
                >
                  <Link href="/login" className="inline-flex items-center justify-center gap-2">
                    <Play className="h-4 w-4 shrink-0 fill-current" /> ডেমো দেখুন
                  </Link>
                </Button>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative mx-auto w-full max-w-md animate-fade-up lg:max-w-none" style={{ animationDelay: "0.25s" }}>
              <div className="absolute inset-6 rounded-[3rem] bg-gradient-to-br from-violet-200/70 to-fuchsia-100/70" />
              <div className="relative mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-[2.5rem] shadow-2xl ring-1 ring-violet-100">
                <Image
                  src="/images/shopkeeper-hero.webp"
                  alt="হাসিমুখে দোকানদার তার দোকানে"
                  fill
                  sizes="(max-width: 640px) 100vw, 400px"
                  className="object-cover"
                  priority
                />
              </div>
              {floatingCards.map((card) => (
                <div
                  key={card.label}
                  className={cn(
                    "absolute z-10 flex animate-float items-center gap-2.5 rounded-2xl bg-white/95 p-2.5 pr-4 shadow-xl ring-1 ring-violet-100 backdrop-blur",
                    card.className
                  )}
                  style={{ animationDelay: card.delay }}
                >
                  <span className={cn("flex h-9 w-9 items-center justify-center rounded-xl", card.iconBg)}>
                    <card.icon className="h-4.5 w-4.5" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-medium text-muted-foreground">{card.label}</span>
                    <span className="block text-sm font-bold text-violet-950">{card.value}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Wave divider */}
          <svg
            className="absolute bottom-0 left-0 w-full text-white"
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            fill="currentColor"
          >
            <path d="M0,50 C240,90 480,10 720,40 C960,70 1200,20 1440,50 L1440,90 L0,90 Z" />
          </svg>
        </section>

        {/* Features */}
        <section id="features" className="py-16">
          <div className="mx-auto max-w-7xl px-6">
            <p className="flex items-center justify-center gap-3 text-sm font-bold text-violet-600">
              <span className="h-px w-10 bg-violet-300" />
              কেন Amar Dokan?
              <span className="h-px w-10 bg-violet-300" />
            </p>
            <h2 className="mt-3 text-center text-3xl font-bold tracking-tight text-violet-950 sm:text-4xl">
              একটি সিস্টেম, অসংখ্য সুবিধা
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-violet-950/60">
              আপনার দোকানকে আরও স্মার্ট ও সংগঠিত করতে আমাদের সলিউশন।
            </p>
            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group rounded-3xl border border-violet-100 bg-white p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-violet-100"
                >
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-violet-100 text-violet-600 transition-transform duration-300 group-hover:scale-110">
                    <feature.icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 font-bold text-violet-950">{feature.title}</h3>
                  <p className="mt-1.5 text-sm text-violet-950/55">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dashboard showcase */}
        <section className="bg-violet-50/60 py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
            <div className="animate-float-slow">
              <DashboardMockup />
            </div>
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-1.5 text-sm font-semibold text-violet-700">
                <Sparkles className="h-4 w-4" />
                স্মার্ট ড্যাশবোর্ড
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-violet-950 sm:text-4xl">
                আপনার ব্যবসার পুরো চিত্র এখন আপনার হাতে
              </h2>
              <p className="mt-4 max-w-lg text-violet-950/60">
                দোকানের বিক্রি, স্টক, বাকি হিসাব এবং গ্রাহকের তথ্য একটি সুন্দর
                ড্যাশবোর্ডে দেখুন এবং নিন স্মার্ট সিদ্ধান্ত।
              </p>
              <ul className="mt-6 space-y-3">
                {["রিয়েল-টাইম রিপোর্ট", "লো স্টক অ্যালার্ট", "সহজে হিসাব মেলানো"].map((item) => (
                  <li key={item} className="flex items-center gap-3 font-medium text-violet-950">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="py-20">
          <div className="mx-auto max-w-7xl px-6">
            <p className="flex items-center justify-center gap-3 text-sm font-bold text-violet-600">
              <span className="h-px w-10 bg-violet-300" />
              কিভাবে কাজ করে?
              <span className="h-px w-10 bg-violet-300" />
            </p>
            <h2 className="mt-3 text-center text-3xl font-bold tracking-tight text-violet-950 sm:text-4xl">
              শুরু করা খুবই সহজ!
            </h2>
            <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
              {steps.map((step, index) => (
                <div key={step.title} className="relative">
                  <div className="group h-full rounded-3xl border border-violet-100 bg-white p-7 pt-10 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-violet-100">
                    <span className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white ring-4 ring-white">
                      {index + 1}
                    </span>
                    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 transition-transform duration-300 group-hover:scale-110">
                      <step.icon className="h-8 w-8" />
                    </span>
                    <h3 className="mt-4 font-bold text-violet-950">{step.title}</h3>
                    <p className="mt-1.5 text-sm text-violet-950/55">{step.description}</p>
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight className="absolute -right-4 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 text-violet-300 md:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-20">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-violet-700 via-violet-600 to-fuchsia-600 px-8 py-12 text-white shadow-2xl shadow-violet-600/30 sm:px-12">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-fuchsia-300/20 blur-2xl" />
            <div className="relative flex flex-col items-center gap-8 md:flex-row md:justify-between">
              <div className="flex items-center gap-5">
                <span className="hidden h-20 w-20 shrink-0 animate-float items-center justify-center rounded-3xl bg-white/15 ring-1 ring-white/25 sm:flex">
                  <Rocket className="h-10 w-10" />
                </span>
                <div className="text-center md:text-left">
                  <h2 className="text-2xl font-bold sm:text-3xl">
                    আজই শুরু করুন আপনার স্মার্ট ব্যবসার যাত্রা
                  </h2>
                  <p className="mt-2 text-violet-100/90">
                    Amar Dokan দিয়ে আপনার দোকানকে আরও সংগঠিত ও লাভজনক করুন।
                  </p>
                </div>
              </div>
              <Button
                size="lg"
                asChild
                className="shrink-0 rounded-full bg-white px-7 font-semibold text-violet-700 shadow-lg hover:bg-violet-50"
              >
                <Link href="/register" className="inline-flex items-center justify-center gap-2">
                  এখনই শুরু করুন <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="support" className="border-t border-violet-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">
              <ShoppingBag className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-bold text-violet-950">Amar Dokan</span>
              <span className="block text-xs text-violet-950/50">স্মার্ট দোকান, স্মার্ট ভবিষ্যৎ</span>
            </span>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-violet-950/70">
            <a href="#" className="hover:text-violet-700">হোম</a>
            <span className="text-violet-200">|</span>
            <a href="#features" className="hover:text-violet-700">বৈশিষ্ট্য</a>
            <span className="text-violet-200">|</span>
            <a href="#support" className="hover:text-violet-700">সাপোর্ট</a>
            <span className="text-violet-200">|</span>
            <a href="#how" className="hover:text-violet-700">আমাদের সম্পর্কে</a>
          </nav>
          <div className="flex items-center gap-3">
            {[
              { icon: FacebookIcon, label: "Facebook" },
              { icon: YoutubeIcon, label: "YouTube" },
              { icon: InstagramIcon, label: "Instagram" },
              { icon: XIcon, label: "X (Twitter)" },
            ].map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-950 text-white transition-colors hover:bg-violet-600"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-violet-100 py-4 text-center text-xs text-violet-950/50">
          © 2026 Amar Dokan. সর্বস্বত্ব সংরক্ষিত।
        </div>
      </footer>
    </div>
  );
}
