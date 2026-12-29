import {
  Store,
  Package,
  Wallet,
  ShoppingCart,
  TriangleAlert,
  ArrowRight,
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  Search,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CountUp } from "@/components/landing/scroll-reveal";
import { InstallButton } from "@/components/landing/install-button";
import { Logo } from "@/components/brand/logo";
import { VideoButton } from "@/components/landing/video-modal";
import { Annotation } from "./shared";

const weekBars = [38, 52, 44, 66, 58, 82, 70];

export function DashboardMock({
  compact = false,
  elevated = false,
}: {
  compact?: boolean;
  elevated?: boolean;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[24px] border bg-white text-left",
        elevated
          ? "border-neutral-200/60 shadow-[0_40px_90px_-36px_rgba(74,60,140,0.35)]"
          : "border-neutral-200/80 shadow-[0_24px_60px_-24px_rgba(60,50,20,0.25)]",
      )}
    >
      {/* window bar */}
      <div className="flex items-center gap-2 border-b border-neutral-100 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#F2A49B]" />
        <span className="size-2.5 rounded-full bg-[#F5D76E]" />
        <span className="size-2.5 rounded-full bg-[#B8E986]" />
        <span className="ml-3 flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-[11px] text-neutral-500">
          <Search className="size-3" /> পণ্য খুঁজুন…
        </span>
        <span className="ml-auto rounded-full bg-[#EEF7DC] px-2.5 py-1 text-[10px] font-semibold text-[#5B8A2E]">
          ডেমো ডেটা
        </span>
      </div>

      <div className="flex">
        {/* mini sidebar */}
        <div className="hidden w-36 shrink-0 flex-col gap-1 border-r border-neutral-100 p-3 sm:flex">
          <div className="mb-2 flex items-center gap-1.5 px-1">
            <span className="flex size-6 items-center justify-center rounded-lg bg-neutral-900 text-white">
              <Store className="size-3.5" />
            </span>
            <span className="text-xs font-bold text-neutral-900">
              আমার দোকান
            </span>
          </div>
          {[
            { icon: LayoutDashboard, label: "ড্যাশবোর্ড", active: true },
            { icon: Package, label: "পণ্য", active: false },
            { icon: ShoppingCart, label: "বিক্রি (POS)", active: false },
            { icon: Wallet, label: "বাকি খাতা", active: false },
            { icon: Users, label: "গ্রাহক", active: false },
            { icon: FileText, label: "ইনভয়েস", active: false },
            { icon: Settings, label: "সেটিংস", active: false },
          ].map((item) => (
            <span
              key={item.label}
              className={cn(
                "flex items-center gap-2 rounded-full px-2.5 py-1.5 text-[11px] font-medium",
                item.active
                  ? "bg-[#F5D76E]/60 text-neutral-900"
                  : "text-neutral-500",
              )}
            >
              <item.icon className="size-3.5" />
              {item.label}
            </span>
          ))}
        </div>

        {/* main panel */}
        <div className="min-w-0 flex-1 p-4 sm:p-5">
          <p className="text-sm font-bold text-neutral-900">
            স্বাগতম, রহিম স্টোর 👋
          </p>
          <p className="text-[11px] text-neutral-400">
            আজকের হিসাব এক নজরে
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl bg-[#FFF6D9] p-3">
              <p className="text-[10px] font-medium text-neutral-500">
                আজকের বিক্রি
              </p>
              <p className="mt-0.5 text-base font-extrabold text-neutral-900 sm:text-lg">
                <CountUp value={12450} prefix="৳" />
              </p>
              <p className="flex items-center gap-0.5 text-[10px] font-semibold text-[#5B8A2E]">
                <TrendingUp className="size-3" /> গতকালের চেয়ে বেশি
              </p>
            </div>
            <div className="rounded-2xl bg-[#EFEAFB] p-3">
              <p className="text-[10px] font-medium text-neutral-500">
                মোট বাকি
              </p>
              <p className="mt-0.5 text-base font-extrabold text-neutral-900 sm:text-lg">
                <CountUp value={8320} prefix="৳" />
              </p>
              <p className="text-[10px] text-neutral-500">১৪ জন গ্রাহক</p>
            </div>
            <div className="rounded-2xl bg-[#EEF7DC] p-3">
              <p className="text-[10px] font-medium text-neutral-500">
                লো স্টক
              </p>
              <p className="mt-0.5 text-base font-extrabold text-neutral-900 sm:text-lg">
                ৫টি পণ্য
              </p>
              <p className="flex items-center gap-0.5 text-[10px] font-semibold text-[#B7791F]">
                <TriangleAlert className="size-3" /> অর্ডার দরকার
              </p>
            </div>
          </div>

          {!compact && (
            <div className="mt-3 grid gap-2.5 sm:grid-cols-5">
              {/* bar chart */}
              <div className="rounded-2xl border border-neutral-100 p-3 sm:col-span-3">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-bold text-neutral-800">
                    সপ্তাহের বিক্রি
                  </p>
                  <span className="rounded-full bg-[#EEF7DC] px-2 py-0.5 text-[10px] font-semibold text-[#5B8A2E]">
                    ৭ দিন
                  </span>
                </div>
                <div className="mt-3 flex h-20 items-end gap-2">
                  {weekBars.map((h, i) => (
                    <div
                      key={i}
                      className={cn(
                        "flex-1 rounded-t-lg",
                        i === 5 ? "bg-[#A8E063]" : "bg-[#D8F3B4]",
                      )}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="mt-1.5 flex justify-between text-[9px] text-neutral-400">
                  <span>শনি</span>
                  <span>রবি</span>
                  <span>সোম</span>
                  <span>মঙ্গল</span>
                  <span>বুধ</span>
                  <span>বৃহঃ</span>
                  <span>শুক্র</span>
                </div>
              </div>

              {/* due list */}
              <div className="rounded-2xl border border-neutral-100 p-3 sm:col-span-2">
                <p className="text-[11px] font-bold text-neutral-800">
                  সাম্প্রতিক বাকি
                </p>
                <ul className="mt-2.5 space-y-2">
                  {[
                    ["করিম মিয়া", "৳১,২০০"],
                    ["সালমা বেগম", "৳৮৫০"],
                    ["হাসান আলী", "৳২,৪০০"],
                  ].map(([name, amount]) => (
                    <li
                      key={name}
                      className="flex items-center gap-2 text-[11px]"
                    >
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#EFEAFB] text-[10px] font-bold text-[#6D5BB5]">
                        {name[0]}
                      </span>
                      <span className="min-w-0 flex-1 truncate font-medium text-neutral-700">
                        {name}
                      </span>
                      <span className="font-bold text-neutral-900">
                        {amount}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ nav ------------------------------ */

export function Nav() {
  return (
    <header className="sticky top-3 z-50 mx-auto w-full max-w-6xl px-3 sm:top-4 sm:px-6">
      <div className="flex items-center gap-2 rounded-full border border-white/70 bg-white/75 py-2 pr-2 pl-3 shadow-[0_10px_36px_rgba(60,50,20,0.10)] backdrop-blur-xl sm:gap-4 sm:py-2.5 sm:pr-2.5 sm:pl-4">
        <Link href="/" className="flex items-center gap-2.5">
          <Logo className="size-9 shrink-0 sm:size-10" />
          <span className="text-base font-extrabold tracking-tight whitespace-nowrap text-neutral-900 sm:text-lg">
            আমার দোকান
          </span>
        </Link>

        <nav className="mx-auto hidden items-center gap-1 text-[15px] font-semibold text-neutral-600 md:flex">
          {[
            ["#features", "ফিচার"],
            ["#dashboard", "ড্যাশবোর্ড"],
            ["#pricing", "দাম"],
            ["#faq", "জিজ্ঞাসা"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-4 py-2 transition hover:bg-[#F3EFE3] hover:text-neutral-900"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-1.5 md:ml-0">
          <InstallButton variant="nav" className="hidden md:inline-flex" />
          <Link
            href="/login"
            className="rounded-full px-3 py-2 text-sm font-semibold whitespace-nowrap text-neutral-700 transition hover:bg-[#F3EFE3] hover:text-neutral-900 sm:px-4"
          >
            লগইন
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-neutral-900 px-4 py-2.5 text-[13px] font-semibold whitespace-nowrap text-white transition hover:bg-[#0B6350] sm:px-5 sm:text-sm"
          >
            ফ্রি শুরু করুন
          </Link>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------ hero ------------------------------ */

export function Hero() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pt-8 pb-14 text-center sm:px-8 sm:pt-20 sm:pb-16">
      <p className="motion-safe:animate-fade-up flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[13px]">
        <span className="font-extrabold text-neutral-900">সহজ হিসাব</span>
        <span className="font-medium text-neutral-500">
          বাংলাদেশের ছোট দোকানের জন্য তৈরি
        </span>
      </p>

      {/* tags in flow on small screens so they never overlap the heading */}
      <div className="motion-safe:animate-fade-up mt-6 flex items-center justify-center gap-2.5 [animation-delay:80ms] lg:hidden">
        <span className="-rotate-3 rounded-full bg-[#C4B5FD] px-3.5 py-1.5 text-xs font-bold text-neutral-800 shadow-sm">
          বাকি খাতা সহ
        </span>
      </div>

      <h1 className="motion-safe:animate-fade-up relative mx-auto mt-5 [animation-delay:120ms] max-w-4xl text-[38px] leading-[1.25] font-extrabold [word-spacing:0.14em] text-neutral-900 sm:text-7xl sm:leading-[1.16] lg:mt-10">
        <span className="absolute -top-9 left-[10%] hidden -rotate-6 rounded-full bg-[#C4B5FD] px-3.5 py-1.5 text-xs font-bold text-neutral-800 shadow-sm lg:block">
          বাকি খাতা সহ
        </span>
        দোকানের হিসাব এখন
        <br />
        একদম{" "}
        <span className="relative inline-block px-2">
          <svg
            aria-hidden
            viewBox="0 0 220 96"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[1.45em] w-[calc(100%+0.55em)] -translate-x-1/2 -translate-y-[54%]"
          >
            <path
              className="hero-circle-draw"
              pathLength={1}
              d="M112 7 C160 3 211 15 214 40 C217 66 168 90 108 91 C52 92 7 78 6 51 C5 27 52 9 116 8 C150 7 188 13 205 27"
              fill="none"
              stroke="#0E7A5F"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="relative">সহজ</span>
        </span>
      </h1>

      <p className="motion-safe:animate-fade-up mx-auto mt-6 max-w-2xl text-base leading-[1.8] font-medium text-neutral-600 [animation-delay:220ms] sm:text-lg">
        পণ্যের স্টক, প্রতিদিনের বিক্রি, গ্রাহকের বাকি আর ইনভয়েস — সব হিসাব
        এক জায়গায়। মোবাইল থেকেই চলবে, আলাদা অ্যাপ ইনস্টল করার দরকার নেই।
      </p>

      <div className="motion-safe:animate-fade-up mx-auto mt-9 flex max-w-sm flex-col items-stretch justify-center gap-6 sm:gap-7 [animation-delay:320ms] sm:max-w-none sm:items-center">
        <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <VideoButton />
        <Link
          href="/register"
          className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-white/70 px-4 py-3.5 text-base font-bold text-neutral-800 transition hover:bg-white sm:bg-transparent sm:py-3"
        >
          ফ্রি অ্যাকাউন্ট খুলুন
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
        </div>
        <InstallButton variant="hero" />
      </div>

      <div data-reveal="zoom" className="relative mx-auto mt-16 max-w-4xl sm:mt-20">
        <div
          aria-hidden
          className="absolute inset-x-0 top-6 sm:-inset-x-10 -bottom-10 rounded-[48px] bg-[radial-gradient(55%_60%_at_30%_40%,rgba(196,181,253,0.35),transparent_70%),radial-gradient(50%_55%_at_75%_60%,rgba(168,224,99,0.28),transparent_70%)] blur-2xl"
        />
        <Annotation className="-top-[74px] right-1 text-right xl:-right-24" flip>
          Clean &amp; simple layout
        </Annotation>
        <div className="relative">
          <DashboardMock elevated />
        </div>
      </div>
    </section>
  );
}

/* -------------------------- payment bento -------------------------- */
