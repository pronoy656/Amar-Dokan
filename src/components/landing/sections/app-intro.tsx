import {
  Store,
  Package,
  Wallet,
  ScanBarcode,
  Smartphone,
  MessageSquareText,
  Plus,
  TrendingUp,
  Home,
  LayoutGrid,
  Download,
  Wifi,
  Lock,
  Globe,
  MoreVertical,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { InstallButton } from "@/components/landing/install-button";
import { Annotation, SectionHeading } from "./shared";

function PhoneMock() {
  const tabs = [
    { icon: Home, label: "হোম", active: true },
    { icon: Package, label: "পণ্য", active: false },
    { icon: Wallet, label: "বাকি", active: false },
    { icon: LayoutGrid, label: "আরও", active: false },
  ];
  return (
    <div className="relative mx-auto w-[280px] rounded-[44px] border border-neutral-900/10 bg-neutral-900 p-2.5 shadow-[0_40px_80px_-32px_rgba(60,50,20,0.45)]">
      <div className="relative overflow-hidden rounded-[36px] bg-[#FAF6EE]">
        {/* status bar */}
        <div className="flex items-center justify-between px-6 pt-4 text-[10px] font-bold text-neutral-700">
          <span>৯:৪১</span>
          <span className="h-5 w-20 rounded-full bg-neutral-900" />
          <span className="flex items-center gap-1">
            <Wifi className="size-3" /> ১০০%
          </span>
        </div>

        <div className="px-5 pt-4 pb-3">
          <p className="flex items-center gap-1.5 text-sm font-extrabold text-neutral-900">
            <span className="flex size-6 items-center justify-center rounded-lg bg-neutral-900 text-white">
              <Store className="size-3.5" />
            </span>
            আমার দোকান
          </p>
          <p className="mt-1 text-[11px] font-medium text-neutral-500">
            স্বাগতম, রহিম স্টোর 👋
          </p>

          <div className="mt-4 rounded-3xl bg-[#F6D34A] p-4">
            <p className="text-[11px] font-bold text-neutral-700">আজকের বিক্রি</p>
            <p className="mt-1 text-2xl font-extrabold tracking-tight text-neutral-900">
              ৳১২,৪৫০
            </p>
            <p className="mt-1 flex items-center gap-1 text-[11px] font-bold text-neutral-700">
              <TrendingUp className="size-3.5" /> গতকালের চেয়ে বেশি
            </p>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-3xl bg-[#E4DBFA] p-3.5">
              <p className="text-[10px] font-bold text-neutral-600">মোট বাকি</p>
              <p className="mt-0.5 text-base font-extrabold text-neutral-900">৳৮,৩২০</p>
            </div>
            <div className="rounded-3xl bg-[#E3F3C8] p-3.5">
              <p className="text-[10px] font-bold text-neutral-600">লো স্টক</p>
              <p className="mt-0.5 text-base font-extrabold text-neutral-900">৫টি পণ্য</p>
            </div>
          </div>

          <p className="mt-4 text-[11px] font-extrabold text-neutral-900">সাম্প্রতিক বাকি</p>
          <ul className="mt-2 space-y-2">
            {[
              ["ক", "করিম মিয়া", "৳১,২০০", "bg-[#F9C6DE]"],
              ["স", "সালমা বেগম", "৳৮৫০", "bg-[#BFE3F7]"],
            ].map(([initial, name, amount, bg]) => (
              <li
                key={name}
                className="flex items-center gap-2.5 rounded-2xl bg-white px-3 py-2.5 shadow-sm"
              >
                <span
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-neutral-800",
                    bg,
                  )}
                >
                  {initial}
                </span>
                <span className="flex-1 text-xs font-bold text-neutral-800">{name}</span>
                <span className="text-xs font-extrabold text-neutral-900">{amount}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-right text-[9px] font-medium text-neutral-400">ডেমো ডেটা</p>
        </div>

        {/* bottom tab bar — mirrors the real app shell */}
        <div className="relative flex items-end justify-between border-t border-neutral-200/80 bg-white px-5 pt-2 pb-4">
          {tabs.slice(0, 2).map((tab) => (
            <span
              key={tab.label}
              className={cn(
                "flex w-11 flex-col items-center gap-0.5 text-[10px] font-bold",
                tab.active ? "text-neutral-900" : "text-neutral-400",
              )}
            >
              <tab.icon className="size-5" />
              {tab.label}
            </span>
          ))}
          <span className="flex w-11 flex-col items-center gap-0.5 text-[10px] font-bold text-neutral-900">
            <span className="-mt-7 flex size-12 items-center justify-center rounded-full bg-[#F6D34A] shadow-[0_10px_24px_-8px_rgba(180,140,0,0.6)] ring-4 ring-white">
              <Plus className="size-6" />
            </span>
            বিক্রি
          </span>
          {tabs.slice(2).map((tab) => (
            <span
              key={tab.label}
              className="flex w-11 flex-col items-center gap-0.5 text-[10px] font-bold text-neutral-400"
            >
              <tab.icon className="size-5" />
              {tab.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AppIntro() {
  const points = [
    {
      icon: Download,
      bg: "bg-[#F7DC6F] text-[#7A5C00]",
      title: "হোম স্ক্রিনে install করুন",
      text: "Browser থেকেই install করে app-এর মতো চালান — Play Store থেকে নামানোর ঝামেলা নেই।",
    },
    {
      icon: Smartphone,
      bg: "bg-[#D9CFF5] text-[#4B3A8F]",
      title: "এক হাতে চালানো যায়",
      text: "নিচের navigation দিয়ে হোম, পণ্য, বিক্রি আর বাকি — সব এক আঙুলের নাগালে।",
    },
    {
      icon: ScanBarcode,
      bg: "bg-[#CDEFA3] text-[#44661F]",
      title: "Barcode scan করে বিল",
      text: "ফোনের camera দিয়ে barcode scan করলেই পণ্য বিলে যোগ হয়ে যাবে।",
    },
    {
      icon: MessageSquareText,
      bg: "bg-[#F9C6DE] text-[#A4133C]",
      title: "বাকি reminder SMS",
      text: "Pro-তে বাকি গ্রাহককে SMS reminder আর payment link পাঠানো যায় ফোন থেকেই।",
    },
  ];
  const steps = [
    {
      n: "১",
      bg: "bg-[#FDF3C8]",
      badge: "bg-[#F6D34A] text-neutral-900",
      title: "Browser-এ website খুলুন",
      text: "ফোনের Chrome বা যেকোনো browser-এ আমার দোকানের website-এ যান।",
      art: <InstallStepBrowser />,
    },
    {
      n: "২",
      bg: "bg-[#EDE7FC]",
      badge: "bg-[#B7A6F2] text-neutral-900",
      title: "“Install app” চাপুন",
      text: "Browser-এর menu থেকে “Install app” বা “হোম স্ক্রিনে যোগ করুন” বেছে নিন।",
      art: <InstallStepMenu />,
    },
    {
      n: "৩",
      bg: "bg-[#EAF6D2]",
      badge: "bg-[#A8DC6B] text-neutral-900",
      title: "হোম স্ক্রিন থেকে চালান",
      text: "ব্যস! হোম স্ক্রিনের icon-এ চাপ দিলেই app-এর মতো খুলবে।",
      art: <InstallStepHome />,
    },
  ];
  return (
    <section id="app" className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <SectionHeading
        title="ফোনেই আপনার পুরো দোকান"
        sub="আলাদা app নামাতে হবে না — browser থেকে install করলেই ফোনে app-এর মতো চলবে, দোকানের সব হিসাব পকেটে।"
      />

      <div className="relative mt-12 grid items-center gap-12 lg:grid-cols-2">
        <div data-reveal="left" className="relative">
          <div
            aria-hidden
            className="absolute top-1/2 left-1/2 size-[min(380px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E4DBFA] blur-3xl"
          />
          <div className="relative">
            <PhoneMock />
          </div>
          <Annotation className="top-20 -left-2 text-left [&>p]:max-w-[108px]">
            app-এর মতোই চলবে!
          </Annotation>
        </div>

        <div>
          <ul className="space-y-5">
            {points.map((point, i) => (
              <li key={point.title} data-reveal="right" data-reveal-delay={i * 100} className="flex items-start gap-4">
                <span
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-2xl",
                    point.bg,
                  )}
                >
                  <point.icon className="size-5" />
                </span>
                <span>
                  <span className="block text-lg font-extrabold text-neutral-900">
                    {point.title}
                  </span>
                  <span className="mt-1 block text-base leading-[1.75] font-medium text-neutral-600">
                    {point.text}
                  </span>
                </span>
              </li>
            ))}
          </ul>

        </div>
      </div>

      {/* install steps — visual cards with a dashed path */}
      <div className="mt-16">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-3">
          <h3 className="text-2xl font-extrabold text-neutral-900 sm:text-3xl">
            কীভাবে install করবেন
          </h3>
          <p className="text-base font-semibold text-neutral-500">
            মাত্র ৩ ধাপে — এক মিনিটেই হয়ে যাবে
          </p>
        </div>

        <ol className="relative mt-8 grid gap-6 sm:grid-cols-3 sm:gap-5 lg:gap-8">
          {/* dashed connector path (desktop) */}
          <svg
            aria-hidden
            className="pointer-events-none absolute top-24 right-[16%] left-[16%] hidden h-6 w-[68%] text-neutral-400 sm:block"
            viewBox="0 0 600 24"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M4 12 C 150 2, 250 22, 300 12 S 480 2, 596 12"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray="1 9"
              strokeLinecap="round"
            />
          </svg>
          {steps.map((step, i) => (
            <li
              key={step.n}
              data-reveal
              data-reveal-delay={i * 120}
              className={cn(
                "group relative rounded-[28px] p-6 pt-8 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_48px_-26px_rgba(60,50,20,0.45)]",
                step.bg,
              )}
            >
              <span
                className={cn(
                  "absolute -top-4 left-6 flex size-10 items-center justify-center rounded-full text-lg font-extrabold shadow-[0_10px_20px_-8px_rgba(60,50,20,0.5)] ring-4 ring-[#FAF6EE]",
                  step.badge,
                )}
              >
                {step.n}
              </span>
              <div className="flex h-40 items-center justify-center transition duration-300 group-hover:scale-[1.04]">
                {step.art}
              </div>
              <h4 className="mt-5 text-lg font-extrabold text-neutral-900">
                {step.title}
              </h4>
              <p className="mt-1.5 text-base leading-[1.75] font-medium text-neutral-600">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-10 text-center">
          <InstallButton variant="section" />
        </div>
      </div>
    </section>
  );
}

/* Install step 1 — browser window with address bar */
function InstallStepBrowser() {
  return (
    <div className="w-52 overflow-hidden rounded-2xl bg-white shadow-[0_20px_36px_-20px_rgba(60,50,20,0.45)]">
      <div className="flex items-center gap-2 bg-neutral-100 px-3 py-2">
        <span className="flex gap-1">
          <span className="size-2 rounded-full bg-[#F28B82]" />
          <span className="size-2 rounded-full bg-[#F6D34A]" />
          <span className="size-2 rounded-full bg-[#A8DC6B]" />
        </span>
        <span className="flex flex-1 items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-neutral-600">
          <Lock className="size-3 text-emerald-600" />
          amardokan.app
        </span>
        <Globe className="size-3.5 text-neutral-400" />
      </div>
      <div className="px-4 py-3.5">
        <p className="flex items-center gap-1.5 text-xs font-extrabold text-neutral-900">
          <span className="flex size-5 items-center justify-center rounded-md bg-neutral-900 text-white">
            <Store className="size-3" />
          </span>
          আমার দোকান
        </p>
        <div className="mt-3 space-y-1.5">
          <div className="h-2 w-4/5 rounded-full bg-neutral-200" />
          <div className="h-2 w-3/5 rounded-full bg-neutral-200" />
        </div>
        <span className="mt-3 inline-block rounded-full bg-[#F6D34A] px-3 py-1.5 text-[10px] font-extrabold text-neutral-900">
          ফ্রি শুরু করুন
        </span>
      </div>
    </div>
  );
}

/* Install step 2 — browser menu with Install highlighted + tap */
function InstallStepMenu() {
  return (
    <div className="relative w-52">
      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_20px_36px_-20px_rgba(60,50,20,0.45)]">
        <div className="flex items-center justify-between bg-neutral-100 px-3 py-2">
          <span className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-neutral-600">
            <Lock className="size-3 text-emerald-600" />
            amardokan.app
          </span>
          <MoreVertical className="size-4 text-neutral-700" />
        </div>
        <ul className="space-y-1 p-2 text-[11px] font-bold text-neutral-400">
          <li className="rounded-lg px-2.5 py-1.5">নতুন ট্যাব</li>
          <li className="rounded-lg px-2.5 py-1.5">বুকমার্ক করুন</li>
          <li className="flex items-center gap-2 rounded-lg bg-[#F6D34A] px-2.5 py-2 text-neutral-900 shadow-sm">
            <Download className="size-3.5" />
            Install app
            <span className="ml-auto rounded-full bg-neutral-900 px-1.5 py-0.5 text-[8px] font-extrabold text-white">
              এখানে চাপুন
            </span>
          </li>
          <li className="rounded-lg px-2.5 py-1.5">শেয়ার করুন</li>
        </ul>
      </div>
    </div>
  );
}

/* Install step 3 — phone home screen with Amar Dokan icon */
function InstallStepHome() {
  const apps = [
    "bg-[#BFE3F7]",
    "bg-[#F9C6DE]",
    "bg-[#F6D34A]",
    "bg-[#D9CFF5]",
    "bg-[#FBC9A8]",
    "bg-[#CDEFA3]",
    "bg-[#BFE3F7]",
  ];
  return (
    <div className="w-40 rounded-[28px] border border-neutral-900/10 bg-neutral-900 p-1.5 shadow-[0_24px_40px_-22px_rgba(60,50,20,0.55)]">
      <div className="rounded-[23px] bg-gradient-to-b from-[#E4DBFA] to-[#FAF6EE] px-3 pt-3 pb-3.5">
        <div className="mx-auto mb-3 h-3.5 w-12 rounded-full bg-neutral-900" />
        <div className="grid grid-cols-4 gap-2">
          {apps.slice(0, 4).map((bg, i) => (
            <span key={i} className={cn("aspect-square rounded-[10px]", bg)} />
          ))}
          {apps.slice(4, 6).map((bg, i) => (
            <span key={i} className={cn("aspect-square rounded-[10px]", bg)} />
          ))}
          {/* Amar Dokan icon — highlighted */}
          <span className="relative col-span-1 flex flex-col items-center">
            <span className="relative flex aspect-square w-full items-center justify-center rounded-[10px] bg-neutral-900 text-white ring-2 ring-[#7C63D8] ring-offset-2 ring-offset-[#F3EFE2]">
              <Store className="size-4" />
              <span
                aria-hidden
                className="absolute -right-1.5 -bottom-1.5 size-4 animate-ping rounded-full bg-[#A8DC6B]/70 motion-reduce:animate-none"
              />
              <span
                aria-hidden
                className="absolute -right-0.5 -bottom-0.5 size-2 rounded-full bg-[#5E9B2E] ring-2 ring-white"
              />
            </span>
          </span>
          <span className={cn("aspect-square rounded-[10px]", apps[6])} />
        </div>
        <p className="mt-2 text-center text-[9px] font-extrabold text-neutral-800">
          আমার দোকান
        </p>
        <div className="mx-auto mt-2.5 flex w-fit gap-1">
          <span className="size-1.5 rounded-full bg-neutral-800" />
          <span className="size-1.5 rounded-full bg-neutral-300" />
        </div>
      </div>
    </div>
  );
}

/* -------------------------- feature bento -------------------------- */
