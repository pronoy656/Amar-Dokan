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
  Star,
  ShieldCheck,
  Zap,
  Quote,
  ChevronDown,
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
    chip: "from-violet-500 to-purple-600",
    glow: "group-hover:shadow-violet-200",
  },
  {
    icon: Package,
    title: "স্টক ম্যানেজমেন্ট",
    description: "কতগুলো পণ্য আছে, কোনটা লো স্টক — সবই দেখুন।",
    chip: "from-amber-500 to-orange-600",
    glow: "group-hover:shadow-amber-200",
  },
  {
    icon: Wallet,
    title: "বাকি হিসাব ট্র্যাক",
    description: "কোন গ্রাহকের কত বাকি, সব এক জায়গায়।",
    chip: "from-emerald-500 to-teal-600",
    glow: "group-hover:shadow-emerald-200",
  },
  {
    icon: Bell,
    title: "নোটিফিকেশন",
    description: "বাকি থাকলে গ্রাহককে অটোমেটিক নোটিফিকেশন দিন।",
    chip: "from-sky-500 to-blue-600",
    glow: "group-hover:shadow-sky-200",
  },
  {
    icon: Users,
    title: "গ্রাহক ব্যবস্থাপনা",
    description: "আপনার গ্রাহকদের সম্পূর্ণ তথ্য সংরক্ষণ করুন।",
    chip: "from-fuchsia-500 to-pink-600",
    glow: "group-hover:shadow-fuchsia-200",
  },
];

const reviews = [
  {
    name: "মোঃ রফিকুল ইসলাম",
    shop: "রফিক জেনারেল স্টোর, মিরপুর",
    initial: "র",
    color: "from-violet-500 to-purple-600",
    quote:
      "আগে খাতায় হিসাব রাখতাম, প্রায়ই ভুল হতো। Amar Dokan ব্যবহারের পর থেকে বাকির হিসাব একদম পরিষ্কার — কোন গ্রাহকের কত বাকি এক নজরেই দেখতে পাই।",
  },
  {
    name: "সুমন চন্দ্র দাস",
    shop: "সুমন মুদি দোকান, নারায়ণগঞ্জ",
    initial: "স",
    color: "from-amber-500 to-orange-600",
    quote:
      "কোন পণ্য শেষ হয়ে আসছে সেটা আগেই অ্যালার্ট পাই। স্টক ফুরিয়ে যাওয়ার আগেই অর্ডার করতে পারি — বিক্রি আর বন্ধ হয় না।",
  },
  {
    name: "আব্দুল করিম",
    shop: "করিম স্টোর, চট্টগ্রাম",
    initial: "ক",
    color: "from-emerald-500 to-teal-600",
    quote:
      "মোবাইল থেকেই সব হিসাব দেখতে পারি। দোকানে না থাকলেও আজকের বিক্রি কত হলো জানতে পারি। আমার মতো ছোট দোকানদারের জন্য একদম পারফেক্ট।",
  },
];

const faqs = [
  {
    question: "Amar Dokan ব্যবহার করতে কি কম্পিউটার লাগবে?",
    answer:
      "না, কম্পিউটার লাগবে না। মোবাইল, ট্যাবলেট বা কম্পিউটার — যেকোনো ডিভাইসের ব্রাউজার থেকেই Amar Dokan ব্যবহার করতে পারবেন। কোনো অ্যাপ ইনস্টল করারও দরকার নেই।",
  },
  {
    question: "আমার দোকানের তথ্য কি নিরাপদ থাকবে?",
    answer:
      "হ্যাঁ, সম্পূর্ণ নিরাপদ। আপনার সব তথ্য এনক্রিপ্ট করে সংরক্ষণ করা হয় এবং প্রতিদিন ব্যাকআপ নেওয়া হয়। আপনার দোকানের তথ্য শুধু আপনিই দেখতে পারবেন — অন্য কোনো দোকানদার বা তৃতীয় পক্ষের সাথে শেয়ার করা হয় না।",
  },
  {
    question: "বাকির হিসাব কীভাবে রাখব?",
    answer:
      "প্রথমে গ্রাহকের নাম ও মোবাইল নম্বর যোগ করুন। এরপর বিক্রির সময় 'বাকি' অপশন বেছে নিলেই সেই গ্রাহকের নামে বাকি জমা হবে। গ্রাহক টাকা পরিশোধ করলে এক ক্লিকেই হিসাব আপডেট হয়ে যাবে, আর বাকি থাকলে গ্রাহককে নোটিফিকেশনও পাঠাতে পারবেন।",
  },
  {
    question: "ফ্রি ট্রায়াল আছে কি?",
    answer:
      "হ্যাঁ, ১৪ দিনের সম্পূর্ণ ফ্রি ট্রায়াল আছে — কোনো কার্ড বা পেমেন্ট তথ্য লাগবে না। ট্রায়াল শেষে পছন্দ হলে সাবস্ক্রিপশন নিতে পারবেন, না নিলে কোনো চার্জ কাটা হবে না।",
  },
  {
    question: "আমার দোকানে অনেক পণ্য আছে, সব যোগ করতে কতক্ষণ লাগবে?",
    answer:
      "পণ্য একটা একটা করে যোগ করতে পারবেন, আবার এক্সেল/CSV ফাইল দিয়ে একসাথে অনেক পণ্যও আপলোড করতে পারবেন। সাধারণত একটি দোকানের সব পণ্য যোগ করতে ৩০ মিনিটের বেশি লাগে না।",
  },
  {
    question: "সাপোর্ট কীভাবে পাব?",
    answer:
      "আমাদের বাংলা সাপোর্ট টিম প্রতিদিন সকাল ৯টা থেকে রাত ১০টা পর্যন্ত লাইভ চ্যাট ও ফোনে সাহায্য করে। যেকোনো সমস্যায় ড্যাশবোর্ডের সাপোর্ট অপশন থেকে সরাসরি যোগাযোগ করতে পারবেন।",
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
    iconBg: "bg-gradient-to-br from-amber-400 to-orange-500 text-white",
    className: "left-0 top-6 sm:-left-8",
    delay: "0s",
  },
  {
    icon: BarChart3,
    label: "আজকের বিক্রি",
    value: "৳ 24,750",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-600 text-white",
    className: "bottom-28 left-0 sm:-left-12",
    delay: "1.2s",
  },
  {
    icon: Users,
    label: "মোট গ্রাহক",
    value: "850+",
    iconBg: "bg-gradient-to-br from-sky-400 to-blue-600 text-white",
    className: "right-0 top-16 sm:-right-8",
    delay: "0.6s",
  },
  {
    icon: TriangleAlert,
    label: "লো স্টক",
    value: "5 টি",
    iconBg: "bg-gradient-to-br from-rose-400 to-red-500 text-white",
    className: "bottom-10 right-0 sm:-right-6",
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
    <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_35px_80px_-20px_rgba(109,40,217,0.35)] ring-1 ring-violet-100">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-violet-100 bg-violet-50/70 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 flex-1 truncate rounded-full bg-white px-3 py-1 text-[11px] text-muted-foreground ring-1 ring-violet-100">
          amardokan.app/dashboard
        </span>
      </div>
      <div className="flex">
        {/* Mini sidebar */}
        <div className="hidden w-44 shrink-0 flex-col bg-gradient-to-b from-violet-950 to-violet-900 p-3 text-violet-100 sm:flex">
          <span className="mb-4 flex items-center gap-2 px-2 text-sm font-bold text-white">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500">
              <ShoppingBag className="h-4 w-4" />
            </span>
            Amar Dokan
          </span>
          {sidebarItems.map((item) => (
            <span
              key={item.label}
              className={cn(
                "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium",
                item.active
                  ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-900/40"
                  : "text-violet-200/70"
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
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-xs font-bold text-white">
              P
            </span>
          </div>

          <p className="mb-3 text-base font-bold text-violet-950">ড্যাশবোর্ড</p>

          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {dashboardStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-violet-100">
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
            <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-violet-100 lg:col-span-3">
              <p className="mb-2 text-xs font-semibold text-violet-950">
                বিক্রির প্রবণতা (শেষ ৭ দিন)
              </p>
              <svg viewBox="0 0 300 110" className="w-full">
                <defs>
                  <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="salesLine" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#7c3aed" />
                    <stop offset="100%" stopColor="#d946ef" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,80 L50,65 L100,75 L150,45 L200,55 L250,30 L300,40 L300,110 L0,110 Z"
                  fill="url(#salesFill)"
                />
                <path
                  d="M0,80 L50,65 L100,75 L150,45 L200,55 L250,30 L300,40"
                  fill="none"
                  stroke="url(#salesLine)"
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

            <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-violet-100 lg:col-span-2">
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
      <header className="sticky top-0 z-50 border-b border-violet-100/80 bg-white/85 shadow-[0_4px_30px_-12px_rgba(109,40,217,0.15)] backdrop-blur-xl">
        <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-violet-950">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-600/30">
              <ShoppingBag className="h-5 w-5" />
            </span>
            Amar Dokan
          </Link>
          <nav className="hidden items-center gap-9 text-sm font-medium md:flex">
            <a href="#" className="border-b-2 border-violet-600 pb-0.5 font-semibold text-violet-700">
              হোম
            </a>
            <a href="#features" className="text-violet-950/70 transition-colors hover:text-violet-700">
              বৈশিষ্ট্য
            </a>
            <a href="#how" className="text-violet-950/70 transition-colors hover:text-violet-700">
              কিভাবে কাজ করে
            </a>
            <a href="#support" className="text-violet-950/70 transition-colors hover:text-violet-700">
              সাপোর্ট
            </a>
          </nav>
          <Button
            asChild
            className="rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 shadow-lg shadow-violet-600/30 transition-transform hover:scale-[1.03] hover:from-violet-700 hover:to-fuchsia-700"
          >
            <Link href="/register" className="inline-flex items-center justify-center gap-1.5">
              এখনই শুরু করুন <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-violet-100/80 via-white to-fuchsia-50">
          {/* Dot pattern + glow orbs */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(124,58,237,0.18) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-300/40 blur-3xl" />
          <div className="pointer-events-none absolute -left-32 top-48 h-72 w-72 rounded-full bg-fuchsia-200/50 blur-3xl" />
          <div className="pointer-events-none absolute bottom-10 left-1/3 h-56 w-56 rounded-full bg-amber-100/60 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-32 pt-16 lg:grid-cols-2 lg:pt-24">
            <div>
              <p className="inline-flex animate-fade-up items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-sm font-semibold text-violet-700 shadow-sm ring-1 ring-violet-200/70 backdrop-blur">
                <Sparkles className="h-4 w-4 text-fuchsia-500" />
                স্মার্ট দোকান ব্যবস্থাপনার নতুন যুগ
              </p>
              <h1
                className="mt-6 animate-fade-up text-[2.6rem] font-bold leading-[1.15] tracking-tight text-violet-950 sm:text-6xl lg:text-[3.9rem]"
                style={{ animationDelay: "0.1s" }}
              >
                আপনার দোকানের সম্পূর্ণ হিসাব এখন{" "}
                <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-500 bg-clip-text text-transparent">
                  এক জায়গায়!
                </span>
              </h1>
              <p
                className="mt-5 max-w-lg animate-fade-up text-lg leading-relaxed text-violet-950/60"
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
                  className="h-13 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 text-base shadow-xl shadow-violet-600/35 transition-all hover:scale-[1.03] hover:shadow-2xl hover:shadow-violet-600/40"
                >
                  <Link href="/register" className="inline-flex items-center justify-center gap-2">
                    এখনই শুরু করুন <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="h-13 rounded-full border-violet-200 bg-white/80 px-8 text-base text-violet-700 shadow-sm backdrop-blur transition-all hover:scale-[1.03] hover:bg-violet-50 hover:text-violet-800"
                >
                  <Link href="/login" className="inline-flex items-center justify-center gap-2">
                    <Play className="h-4 w-4 shrink-0 fill-current" /> ডেমো দেখুন
                  </Link>
                </Button>
              </div>

              {/* Trust strip */}
              <div
                className="mt-10 flex animate-fade-up flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium text-violet-950/70"
                style={{ animationDelay: "0.4s" }}
              >
                <span className="flex items-center gap-2">
                  <span className="flex -space-x-2">
                    {["র", "ক", "স", "ম"].map((initial, i) => (
                      <span
                        key={initial}
                        className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white ring-2 ring-white",
                          ["bg-violet-500", "bg-fuchsia-500", "bg-sky-500", "bg-amber-500"][i]
                        )}
                      >
                        {initial}
                      </span>
                    ))}
                  </span>
                  ৫০০+ দোকানদার ব্যবহার করছেন
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </span>
                  ৪.৯ রেটিং
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  সম্পূর্ণ নিরাপদ
                </span>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative mx-auto w-full max-w-md animate-fade-up lg:max-w-none" style={{ animationDelay: "0.25s" }}>
              <div className="absolute inset-4 rounded-[3.5rem] bg-gradient-to-br from-violet-300/60 via-fuchsia-200/50 to-amber-100/60 blur-sm" />
              <div className="relative mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-[2.75rem] shadow-[0_40px_90px_-25px_rgba(109,40,217,0.45)] ring-1 ring-white/60">
                <Image
                  src="/images/shopkeeper-hero.webp"
                  alt="হাসিমুখে দোকানদার তার দোকানে"
                  fill
                  sizes="(max-width: 640px) 100vw, 400px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-violet-950/25 via-transparent to-transparent" />
              </div>
              {floatingCards.map((card) => (
                <div
                  key={card.label}
                  className={cn(
                    "absolute z-10 flex animate-float items-center gap-2.5 rounded-2xl bg-white/90 p-2.5 pr-4 shadow-[0_18px_40px_-12px_rgba(109,40,217,0.35)] ring-1 ring-white backdrop-blur-md",
                    card.className
                  )}
                  style={{ animationDelay: card.delay }}
                >
                  <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl shadow-md", card.iconBg)}>
                    <card.icon className="h-5 w-5" />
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
        <section id="features" className="relative py-20">
          <div className="mx-auto max-w-7xl px-6">
            <p className="flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-wider text-violet-600">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-violet-400" />
              কেন Amar Dokan?
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-violet-400" />
            </p>
            <h2 className="mt-3 text-center text-3xl font-bold tracking-tight text-violet-950 sm:text-[2.6rem] sm:leading-tight">
              একটি সিস্টেম,{" "}
              <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
                অসংখ্য সুবিধা
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-violet-950/60">
              আপনার দোকানকে আরও স্মার্ট ও সংগঠিত করতে আমাদের সলিউশন।
            </p>
            <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-5">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className={cn(
                    "group relative overflow-hidden rounded-[1.75rem] border border-violet-100 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl",
                    feature.glow
                  )}
                >
                  <span
                    className={cn(
                      "absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                      feature.chip
                    )}
                  />
                  <span
                    className={cn(
                      "mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3",
                      feature.chip
                    )}
                  >
                    <feature.icon className="h-8 w-8" />
                  </span>
                  <h3 className="mt-4 font-bold text-violet-950">{feature.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-violet-950/55">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dashboard showcase */}
        <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-fuchsia-50/60 py-24">
          <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-violet-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-fuchsia-200/40 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
            <div className="relative">
              <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-violet-300/30 to-fuchsia-300/30 blur-2xl" />
              <div className="relative animate-float-slow">
                <DashboardMockup />
              </div>
              <div
                className="absolute -bottom-5 -right-2 z-10 flex animate-float items-center gap-2.5 rounded-2xl bg-white/95 p-2.5 pr-4 shadow-[0_18px_40px_-12px_rgba(109,40,217,0.35)] ring-1 ring-white backdrop-blur-md sm:-right-5"
                style={{ animationDelay: "0.8s" }}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-white shadow-md">
                  <Wallet className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[11px] font-medium text-muted-foreground">বাকি সংগ্রহ</span>
                  <span className="block text-sm font-bold text-violet-950">৳ 8,450 আজ</span>
                </span>
              </div>
            </div>
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-violet-700 shadow-sm ring-1 ring-violet-200/70">
                <Sparkles className="h-4 w-4 text-fuchsia-500" />
                স্মার্ট ড্যাশবোর্ড
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-violet-950 sm:text-[2.6rem]">
                আপনার ব্যবসার পুরো চিত্র এখন{" "}
                <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
                  আপনার হাতে
                </span>
              </h2>
              <p className="mt-4 max-w-lg leading-relaxed text-violet-950/60">
                দোকানের বিক্রি, স্টক, বাকি হিসাব এবং গ্রাহকের তথ্য একটি সুন্দর
                ড্যাশবোর্ডে দেখুন এবং নিন স্মার্ট সিদ্ধান্ত।
              </p>
              <ul className="mt-7 space-y-3.5">
                {[
                  { icon: Zap, text: "রিয়েল-টাইম রিপোর্ট" },
                  { icon: TriangleAlert, text: "লো স্টক অ্যালার্ট" },
                  { icon: Check, text: "সহজে হিসাব মেলানো" },
                ].map((item) => (
                  <li key={item.text} className="flex items-center gap-3 font-medium text-violet-950">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-600/30">
                      <item.icon className="h-4 w-4" />
                    </span>
                    {item.text}
                  </li>
                ))}
              </ul>
              <Button
                size="lg"
                asChild
                className="mt-8 h-12 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-7 shadow-xl shadow-violet-600/30 transition-all hover:scale-[1.03] hover:shadow-2xl hover:shadow-violet-600/40"
              >
                <Link href="/login" className="inline-flex items-center justify-center gap-2">
                  ড্যাশবোর্ড দেখুন <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="py-24">
          <div className="mx-auto max-w-7xl px-6">
            <p className="flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-wider text-violet-600">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-violet-400" />
              গ্রাহকদের মতামত
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-violet-400" />
            </p>
            <h2 className="mt-3 text-center text-3xl font-bold tracking-tight text-violet-950 sm:text-[2.6rem]">
              দোকানদাররা যা{" "}
              <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
                বলছেন
              </span>
            </h2>
            <div className="mt-4 flex items-center justify-center gap-2 text-violet-950/70">
              <span className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </span>
              <span className="font-semibold text-violet-950">৪.৯/৫</span>
              <span>— ৫০০+ দোকানদারের রিভিউ</span>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {reviews.map((review) => (
                <figure
                  key={review.name}
                  className="group relative flex h-full flex-col rounded-[1.75rem] border border-violet-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-violet-100"
                >
                  <Quote className="absolute right-6 top-6 h-8 w-8 text-violet-100 transition-colors group-hover:text-violet-200" />
                  <span className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </span>
                  <blockquote className="mt-4 flex-1 leading-relaxed text-violet-950/70">
                    “{review.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-violet-100 pt-5">
                    <span
                      className={cn(
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-lg font-bold text-white shadow-md",
                        review.color
                      )}
                    >
                      {review.initial}
                    </span>
                    <span>
                      <span className="block font-bold text-violet-950">{review.name}</span>
                      <span className="block text-sm text-violet-950/55">{review.shop}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="py-24">
          <div className="mx-auto max-w-7xl px-6">
            <p className="flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-wider text-violet-600">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-violet-400" />
              কিভাবে কাজ করে?
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-violet-400" />
            </p>
            <h2 className="mt-3 text-center text-3xl font-bold tracking-tight text-violet-950 sm:text-[2.6rem]">
              শুরু করা{" "}
              <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
                খুবই সহজ!
              </span>
            </h2>
            <div className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-6">
              <span className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-violet-200 md:block" />
              {steps.map((step, index) => (
                <div key={step.title} className="relative">
                  <div className="group relative h-full rounded-[1.75rem] border border-violet-100 bg-white p-7 pt-12 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-violet-100">
                    <span className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-base font-bold text-white shadow-lg shadow-violet-600/40 ring-4 ring-white">
                      {index + 1}
                    </span>
                    <span className="mx-auto flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-[1.4rem] bg-gradient-to-br from-violet-100 to-fuchsia-100 text-violet-600 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                      <step.icon className="h-9 w-9" />
                    </span>
                    <h3 className="mt-4 font-bold text-violet-950">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-violet-950/55">{step.description}</p>
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight className="absolute -right-4 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 text-violet-300 md:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-fuchsia-50/60 py-24">
          <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-violet-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-fuchsia-200/40 blur-3xl" />
          <div className="relative mx-auto max-w-3xl px-6">
            <p className="flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-wider text-violet-600">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-violet-400" />
              সাধারণ জিজ্ঞাসা
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-violet-400" />
            </p>
            <h2 className="mt-3 text-center text-3xl font-bold tracking-tight text-violet-950 sm:text-[2.6rem]">
              আপনার{" "}
              <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
                প্রশ্নের উত্তর
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-violet-950/60">
              Amar Dokan সম্পর্কে সবচেয়ে বেশি জিজ্ঞাসিত প্রশ্নগুলোর উত্তর এখানে পাবেন।
            </p>
            <div className="mt-12 space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-3xl border border-violet-100 bg-white shadow-sm transition-shadow open:shadow-xl open:shadow-violet-100"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-bold text-violet-950 [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-600 transition-transform duration-300 group-open:rotate-180">
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </summary>
                  <p className="px-6 pb-6 leading-relaxed text-violet-950/65">{faq.answer}</p>
                </details>
              ))}
            </div>
            <p className="mt-10 text-center text-violet-950/60">
              আরও প্রশ্ন আছে?{" "}
              <a href="#support" className="font-semibold text-violet-700 underline-offset-4 hover:underline">
                আমাদের সাপোর্ট টিমের সাথে কথা বলুন
              </a>
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-24">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-violet-800 via-violet-600 to-fuchsia-600 px-8 py-14 text-white shadow-[0_40px_90px_-25px_rgba(109,40,217,0.55)] sm:px-12">
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-fuchsia-300/25 blur-3xl" />
            <div className="relative flex flex-col items-center gap-8 md:flex-row md:justify-between">
              <div className="flex items-center gap-6">
                <span className="hidden h-24 w-24 shrink-0 animate-float items-center justify-center rounded-[1.75rem] bg-white/15 shadow-inner ring-1 ring-white/30 backdrop-blur sm:flex">
                  <Rocket className="h-12 w-12" />
                </span>
                <div className="text-center md:text-left">
                  <h2 className="text-2xl font-bold leading-snug sm:text-[2rem]">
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
                className="h-13 shrink-0 rounded-full bg-white px-8 text-base font-semibold text-violet-700 shadow-2xl transition-all hover:scale-[1.04] hover:bg-violet-50"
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
      <footer id="support" className="bg-violet-950 text-violet-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-12 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-600/30">
              <ShoppingBag className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-bold text-white">Amar Dokan</span>
              <span className="block text-xs text-violet-300/70">স্মার্ট দোকান, স্মার্ট ভবিষ্যৎ</span>
            </span>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-violet-200/80">
            <a href="#" className="transition-colors hover:text-white">হোম</a>
            <span className="text-violet-700">|</span>
            <a href="#features" className="transition-colors hover:text-white">বৈশিষ্ট্য</a>
            <span className="text-violet-700">|</span>
            <a href="#support" className="transition-colors hover:text-white">সাপোর্ট</a>
            <span className="text-violet-700">|</span>
            <a href="#how" className="transition-colors hover:text-white">আমাদের সম্পর্কে</a>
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
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition-all hover:scale-110 hover:bg-gradient-to-br hover:from-violet-500 hover:to-fuchsia-500"
              >
                <social.icon className="h-4.5 w-4.5" />
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-violet-300/60">
          © 2026 Amar Dokan. সর্বস্বত্ব সংরক্ষিত।
        </div>
      </footer>
    </div>
  );
}
