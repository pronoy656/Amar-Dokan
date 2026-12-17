import Link from "next/link";
import {
  Store,
  Package,
  Wallet,
  ShoppingCart,
  Bell,
  BarChart3,
  ScanBarcode,
  Smartphone,
  Printer,
  CreditCard,
  MessageSquareText,
  ShieldCheck,
  TriangleAlert,
  Check,
  Plus,
  ArrowRight,
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  Search,
  TrendingUp,
  Clock,
  Home,
  LayoutGrid,
  Download,
  Wifi,
  Mail,
  MessageCircleQuestion,
  Nfc,
  Moon,
  Lock,
  Globe,
  MoreVertical,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CountUp, ScrollReveal } from "@/components/landing/scroll-reveal";
import { InstallButton } from "@/components/landing/install-button";
import { Logo } from "@/components/brand/logo";
import { StoryVideo, VideoButton } from "@/components/landing/video-modal";
import { FaqItem } from "@/components/landing/faq-item";

/* ------------------------------------------------------------------ */
/*  Amar Dokan landing — warm cream + pastel (yellow / lime /        */
/*  lavender), rounded cards, handwritten annotations.               */
/*  All copy is honest: no invented ratings, testimonials or logos.  */
/* ------------------------------------------------------------------ */

const handwriting =
  "[font-family:'Segoe_Print','Bradley_Hand',var(--font-hind-siliguri),cursive]";

function Annotation({
  children,
  className,
  flip = false,
  up = false,
}: {
  children: React.ReactNode;
  className?: string;
  flip?: boolean;
  up?: boolean;
}) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute z-10 hidden select-none lg:block",
        className,
      )}
      aria-hidden
    >
      {!up && (
        <p
          className={cn(
            handwriting,
            "max-w-[150px] -rotate-6 text-[15px] leading-snug font-semibold text-neutral-800",
          )}
        >
          {children}
        </p>
      )}
      <svg
        width="52"
        height="40"
        viewBox="0 0 44 34"
        fill="none"
        className={cn(
          "text-neutral-800",
          !up && "mt-1",
          flip && "-scale-x-100",
          up && "-scale-y-100",
          up && flip && "scale-x-[-1]",
        )}
      >
        <path
          d="M4 3C16 16 28 24 38 26"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M31 20L39 27L30 29"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {up && (
        <p
          className={cn(
            handwriting,
            "mt-1 max-w-[150px] -rotate-6 text-[15px] leading-snug font-semibold text-neutral-800",
          )}
        >
          {children}
        </p>
      )}
    </div>
  );
}

function SectionHeading({
  title,
  sub,
  center = true,
}: {
  title: React.ReactNode;
  sub: string;
  center?: boolean;
}) {
  return (
    <div data-reveal className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <h2 className="text-3xl leading-snug font-extrabold text-neutral-900 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3.5 text-base leading-[1.75] font-medium text-neutral-600 sm:text-[17px]">
        {sub}
      </p>
    </div>
  );
}

/* ------------------------- dashboard mock ------------------------- */

const weekBars = [38, 52, 44, 66, 58, 82, 70];

function DashboardMock({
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

function Nav() {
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

function Hero() {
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

function CardChip({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 30" className={className} aria-hidden>
      <rect x="1" y="1" width="38" height="28" rx="6" fill="#F6D34A" />
      <path
        d="M1 10h13M1 20h13M26 10h13M26 20h13M14 1v9a6 6 0 0 0 12 0V1M14 29v-9a6 6 0 0 1 12 0v9"
        stroke="#B7791F"
        strokeWidth="1.6"
        fill="none"
      />
    </svg>
  );
}

/* stylized bird swoosh, drawn by hand — not the bKash logo */
function BkashBird({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 110" className={className} aria-hidden>
      <path
        d="M8 102C30 70 52 40 66 8l7 30 38-16-26 34-22-4-14 34-9-16-18 26z"
        fill="#fff"
      />
      <path d="M66 8l7 30-22 12z" fill="#FFD1E3" />
      <circle cx="72" cy="34" r="4" fill="#E2136E" />
    </svg>
  );
}

/* stylized flame, drawn by hand — not the Nagad logo */
function NagadFlame({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 120" className={className} aria-hidden>
      <path
        d="M52 4c4 22 34 34 34 68a36 36 0 1 1-72 0c0-18 11-27 17-40 4 8 8 12 14 14C42 32 44 16 52 4z"
        fill="#fff"
      />
      <path
        d="M50 58c3 10 16 14 16 28a16 16 0 1 1-32 0c0-9 6-13 9-20 2 4 4 6 7 7-2-6-2-10 0-15z"
        fill="#EE4023"
      />
      <circle cx="50" cy="94" r="6" fill="#F6D34A" />
    </svg>
  );
}

/* a proper little rocket taking off, with stars and exhaust */
function RocketArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 130 150" className={className} aria-hidden>
      <path d="M14 22l2.4 6 6 2.4-6 2.4L14 39l-2.4-6.2-6-2.4 6-2.4z" fill="#F6D34A" />
      <path d="M112 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#F6D34A" />
      <circle cx="104" cy="52" r="3" fill="#fff" opacity="0.8" />
      <circle cx="20" cy="66" r="2.6" fill="#fff" opacity="0.7" />
      <path
        d="M52 108c2 16 6 28 13 40 7-12 11-24 13-40-8 5-18 5-26 0z"
        fill="#F6D34A"
      />
      <path
        d="M58 110c1.4 10 3.6 18 7 26 3.4-8 5.6-16 7-26-4.4 3-9.6 3-14 0z"
        fill="#F97316"
      />
      <path d="M44 84C32 92 26 106 26 120c8-2 15-6 20-12z" fill="#F43F8E" />
      <path d="M86 84c12 8 18 22 18 36-8-2-15-6-20-12z" fill="#F43F8E" />
      <path
        d="M65 6c16 16 24 38 24 64 0 16-4 30-10 40H51c-6-10-10-24-10-40 0-26 8-48 24-64z"
        fill="#fff"
      />
      <path d="M65 6c10 10 17 23 21 38H44c4-15 11-28 21-38z" fill="#C084FC" />
      <circle cx="65" cy="66" r="15" fill="#8C3494" />
      <circle cx="65" cy="66" r="10.5" fill="#BFE3F7" />
      <circle cx="61" cy="62" r="3.4" fill="#fff" opacity="0.9" />
      <path d="M42 96h46l-3 14H45z" fill="#F6D34A" />
    </svg>
  );
}

/* cartoon customer happily holding out a fan of banknotes */
function CashAvatar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 210 170" className={className} aria-hidden>
      <path d="M18 170c2-34 24-52 54-52s52 18 54 52z" fill="#0E7A5F" />
      <path d="M58 122h28l-14 16z" fill="#fff" opacity="0.9" />
      <circle cx="72" cy="146" r="2.6" fill="#F6D34A" />
      <circle cx="72" cy="158" r="2.6" fill="#F6D34A" />
      <rect x="63" y="96" width="18" height="24" rx="7" fill="#C98A5E" />
      <circle cx="43" cy="72" r="7" fill="#C98A5E" />
      <circle cx="101" cy="72" r="7" fill="#C98A5E" />
      <circle cx="72" cy="70" r="31" fill="#D99E6F" />
      <path
        d="M41 68c0-20 13-31 31-31s31 11 31 31c-6-11-16-15-31-15s-25 4-31 15z"
        fill="#262626"
      />
      <circle cx="60" cy="72" r="3.2" fill="#262626" />
      <circle cx="84" cy="72" r="3.2" fill="#262626" />
      <path
        d="M62 86c3 3.6 6.4 5.2 10 5.2s7-1.6 10-5.2"
        stroke="#262626"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="52" cy="82" r="4.6" fill="#F9A8B8" opacity="0.7" />
      <circle cx="92" cy="82" r="4.6" fill="#F9A8B8" opacity="0.7" />
      <path
        d="M112 138c14-6 26-16 34-30l14 8c-8 18-24 32-42 40z"
        fill="#0B6350"
      />
      <g className="origin-[158px_104px] transition duration-500 group-hover:rotate-6">
        <g transform="rotate(-26 158 104)">
          <rect x="136" y="34" width="46" height="72" rx="6" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
          <circle cx="159" cy="66" r="12" fill="#BBF7D0" />
          <text x="159" y="72" textAnchor="middle" fontSize="15" fontWeight="800" fill="#166534">৳</text>
        </g>
        <g>
          <rect x="136" y="28" width="46" height="74" rx="6" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <circle cx="159" cy="60" r="12" fill="#DCFCE7" />
          <text x="159" y="66" textAnchor="middle" fontSize="15" fontWeight="800" fill="#166534">৳</text>
          <rect x="143" y="84" width="32" height="5" rx="2.5" fill="#BBF7D0" />
        </g>
        <g transform="rotate(26 158 104)">
          <rect x="136" y="34" width="46" height="72" rx="6" fill="#86EFAC" stroke="#15803D" strokeWidth="2.5" />
          <circle cx="159" cy="66" r="12" fill="#F0FDF4" />
          <text x="159" y="72" textAnchor="middle" fontSize="15" fontWeight="800" fill="#166534">৳</text>
        </g>
      </g>
      <circle cx="158" cy="106" r="12" fill="#D99E6F" />
      <path d="M148 100c6-4 14-4 20 0" stroke="#C98A5E" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M196 30l2 5.4 5.4 2-5.4 2-2 5.4-2-5.4-5.4-2 5.4-2z" fill="#F6D34A" />
      <path d="M118 22l1.6 4.2 4.2 1.6-4.2 1.6-1.6 4.2-1.6-4.2-4.2-1.6 4.2-1.6z" fill="#F6D34A" />
    </svg>
  );
}

function PaymentTile({
  className,
  delay = 0,
  children,
}: {
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <article
      data-reveal
      data-reveal-delay={delay}
      className={cn(
        "group relative overflow-hidden rounded-[28px] p-5 text-left text-white sm:p-6 transition duration-300 hover:-translate-y-1.5 sm:p-7",
        className,
      )}
    >
      {children}
    </article>
  );
}

function PaymentStrip() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pt-2 pb-16 sm:pt-4 sm:pb-24 text-center sm:px-8">
      <h2 data-reveal className="mx-auto max-w-2xl text-2xl leading-snug font-extrabold text-neutral-900 sm:text-[32px]">
        গ্রাহক যেভাবেই টাকা দিক,
        <br className="hidden sm:block" /> হিসাব মিলবে এক জায়গায়
      </h2>
      <p data-reveal data-reveal-delay={100} className="mx-auto mt-3 max-w-xl text-base leading-[1.75] font-medium text-neutral-600">
        বিকাশ, নগদ, রকেট, কার্ড কিংবা নগদ টাকা — যেভাবেই পেমেন্ট আসুক,
        সব হিসাব এক জায়গাতেই জমা হবে।
      </p>

      <div className="mx-auto mt-10 grid max-w-md gap-4 text-left min-[560px]:max-w-none min-[560px]:grid-cols-2 lg:grid-cols-4">
        {/* bKash — wide tile, big bird */}
        <PaymentTile delay={0} className="bg-gradient-to-br from-[#F43F8E] via-[#E2136E] to-[#A4133C] shadow-[0_24px_40px_-18px_rgba(226,19,110,0.65)] min-[560px]:col-span-2">
          <span
            aria-hidden
            className="absolute -top-12 -right-10 size-44 rounded-full bg-white/15 transition duration-500 group-hover:scale-125"
          />
          <span
            aria-hidden
            className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/15 blur-md transition-all duration-700 group-hover:left-[110%]"
          />
          <div className="relative flex items-center justify-between gap-4">
            <div>
              <p className="text-[34px] leading-none font-extrabold tracking-tight italic">
                bKash
              </p>
              <p className="mt-2.5 text-base leading-[1.65] font-semibold text-white/90">
                বিকাশে টাকা এলেই হিসাবের খাতায় নিজে নিজে উঠে যাবে।
              </p>
              <p className="mt-3 inline-flex rounded-full bg-white/20 px-3 py-1 font-mono text-[13px] font-bold tracking-wider">
                ০১৭•• ••• •••
              </p>
            </div>
            <BkashBird className="h-28 w-auto shrink-0 drop-shadow-[0_10px_16px_rgba(0,0,0,0.25)] transition duration-500 group-hover:-translate-y-2 group-hover:rotate-3 sm:h-32" />
          </div>
        </PaymentTile>

        {/* Nagad — flame tile */}
        <PaymentTile delay={80} className="bg-gradient-to-br from-[#F97316] via-[#EE4023] to-[#B91C1C] shadow-[0_24px_40px_-18px_rgba(238,64,35,0.6)]">
          <span
            aria-hidden
            className="absolute -right-8 -bottom-12 size-36 rounded-full bg-black/10 transition duration-500 group-hover:scale-125"
          />
          <div className="relative flex h-full flex-col">
            <NagadFlame className="h-24 w-auto self-start drop-shadow-[0_10px_16px_rgba(0,0,0,0.25)] transition duration-500 group-hover:scale-110 sm:h-28" />
            <p className="mt-4 text-[28px] leading-none font-extrabold tracking-tight">
              Nagad
            </p>
            <p className="mt-2 text-base leading-[1.65] font-semibold text-white/90">
              নগদ পেমেন্টও একই হিসাবেই মিলবে।
            </p>
          </div>
        </PaymentTile>

        {/* Rocket — actual rocket taking off */}
        <PaymentTile delay={160} className="bg-gradient-to-b from-[#7C3AED] via-[#8C3494] to-[#4C1D95] shadow-[0_24px_40px_-18px_rgba(140,52,148,0.65)]">
          <span
            aria-hidden
            className="absolute -top-10 -left-10 size-36 rounded-full bg-white/10 transition duration-500 group-hover:scale-125"
          />
          <div className="relative flex h-full flex-col">
            <RocketArt className="h-28 w-auto self-center drop-shadow-[0_12px_18px_rgba(0,0,0,0.3)] transition duration-500 group-hover:-translate-y-2.5 sm:h-32" />
            <p className="mt-3 text-[28px] leading-none font-extrabold tracking-tight">
              Rocket
            </p>
            <p className="mt-2 text-base leading-[1.65] font-semibold text-white/90">
              রকেটের টাকাও ছুটে এসে হিসাবেই জমবে।
            </p>
          </div>
        </PaymentTile>

        {/* bank card — realistic card visual */}
        <PaymentTile delay={240} className="bg-gradient-to-br from-[#334155] via-[#1E293B] to-[#0F172A] shadow-[0_24px_40px_-18px_rgba(15,23,42,0.65)] min-[560px]:col-span-2">
          <span
            aria-hidden
            className="absolute -top-12 -right-8 size-44 rounded-full bg-white/10 transition duration-500 group-hover:scale-125"
          />
          <span
            aria-hidden
            className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/15 blur-md transition-all duration-700 group-hover:left-[110%]"
          />
          <div className="relative">
            <div className="flex items-start justify-between gap-3">
              <p className="text-[22px] leading-snug font-extrabold sm:text-[26px] sm:leading-none">
                ডেবিট / ক্রেডিট কার্ড
              </p>
              <span className="flex items-center gap-2.5">
                <Nfc className="size-6 rotate-90 opacity-90" aria-hidden />
                <span className="relative flex w-12 items-center" aria-hidden>
                  <span className="size-7 rounded-full bg-[#F6D34A]/90" />
                  <span className="-ml-3 size-7 rounded-full bg-[#F43F8E]/80 mix-blend-screen" />
                </span>
              </span>
            </div>
            <CardChip className="mt-7 h-9 w-12 transition duration-500 group-hover:scale-110" />
            <p className="mt-4 font-mono text-base tracking-[0.18em] text-white/85">
              •••• •••• •••• ৪২
            </p>
            <p className="mt-2 text-base leading-[1.65] font-semibold text-white/90">
              কার্ডে পেমেন্ট নিলেও হিসাব এক জায়গাতেই থাকবে।
            </p>
          </div>
        </PaymentTile>

        {/* cash — avatar holding banknotes */}
        <PaymentTile delay={320} className="bg-gradient-to-br from-[#A8E063] via-[#56AB2F] to-[#2F7D1F] shadow-[0_24px_40px_-18px_rgba(86,171,47,0.65)] min-[560px]:col-span-2">
          <span
            aria-hidden
            className="absolute -bottom-14 -left-10 size-44 rounded-full bg-white/15 transition duration-500 group-hover:scale-125"
          />
          <div className="relative flex items-end justify-between gap-3">
            <div className="pb-1">
              <p className="text-[26px] leading-none font-extrabold whitespace-nowrap sm:text-[30px]">নগদ টাকা</p>
              <p className="mt-2.5 max-w-[170px] text-base sm:max-w-[240px] leading-[1.65] font-semibold text-white/95">
                হাতে হাতে টাকা নিলেও এক ট্যাপেই হিসাব শেষ।
              </p>
              <p className="mt-3 inline-flex rounded-full bg-white/25 px-3 py-1 text-[13px] font-bold whitespace-nowrap">
                ৳ ৫০০ • ৳ ১০০০
              </p>
            </div>
            <div className="motion-safe:animate-float-slow shrink-0">
              <CashAvatar className="h-32 w-auto drop-shadow-[0_12px_18px_rgba(0,0,0,0.22)] sm:h-40" />
            </div>
          </div>
        </PaymentTile>
      </div>
    </section>
  );
}

/* ----------------------- what makes us different ----------------------- */

function Different() {
  return (
    <section id="features" className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <SectionHeading
        title="কেন আমার দোকান আলাদা"
        sub="খাতা-কলমের হিসাবের ঝামেলা শেষ। দোকানের প্রতিদিনের কাজগুলো সহজ করে সাজানো হয়েছে, যাতে হিসাব রাখতে আলাদা সময় না লাগে।"
      />

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {/* stock card */}
        <article data-reveal data-reveal-delay={0} className="rounded-[24px] border border-neutral-200/70 bg-white p-6 shadow-[0_16px_40px sm:p-7_-24px_rgba(60,50,20,0.25)]">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-[#FFF3C4] text-[#B7791F]">
            <Package className="size-5" />
          </span>
          <h3 className="mt-5 text-xl font-extrabold text-neutral-900">
            পণ্য ও স্টক হিসাব
          </h3>
          <p className="mt-2 text-base leading-[1.75] font-medium text-neutral-600">
            কোন পণ্য কতটা আছে, কোনটা শেষ হয়ে আসছে — বিক্রির সাথে সাথে স্টক
            নিজে নিজেই কমে যাবে।
          </p>
          <div className="mt-5 space-y-3 rounded-2xl bg-[#FAF7F0] p-4">
            {[
              ["চাল (মিনিকেট) ৫০ কেজি", "৮২%", "bg-[#8FD14F]"],
              ["সয়াবিন তেল ৫ লিটার", "২৪%", "bg-[#F5D76E]"],
              ["চিনি ১ কেজি", "৯%", "bg-[#F2A49B]"],
            ].map(([name, pct, bar]) => (
              <div key={name}>
                <div className="flex justify-between text-[11px] font-medium text-neutral-600">
                  <span>{name}</span>
                  <span className="font-bold text-neutral-800">{pct}</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-neutral-200/70">
                  <div
                    className={cn("h-full rounded-full", bar)}
                    style={{ width: pct }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* due card */}
        <article data-reveal data-reveal-delay={100} className="rounded-[24px] border border-neutral-200/70 bg-white p-6 shadow-[0_16px_40px sm:p-7_-24px_rgba(60,50,20,0.25)]">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-[#EFEAFB] text-[#6D5BB5]">
            <Wallet className="size-5" />
          </span>
          <h3 className="mt-5 text-xl font-extrabold text-neutral-900">
            বাকি খাতা
          </h3>
          <p className="mt-2 text-base leading-[1.75] font-medium text-neutral-600">
            কার কত বাকি, কবে নিয়েছে — সব এক জায়গায়। টাকা পেলে এক ক্লিকেই
            হিসাব আপডেট।
          </p>
          <div className="mt-5 rounded-2xl bg-[#FAF7F0] p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-neutral-500">
                এই মাসে বাকি আদায়
              </span>
              <span className="rounded-full bg-[#EEF7DC] px-2 py-0.5 text-[11px] font-bold text-[#5B8A2E]">
                ৮৪%
              </span>
            </div>
            <div className="mt-3 flex -space-x-2">
              {["ক", "স", "হ", "র", "ম"].map((letter, i) => (
                <span
                  key={i}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-full border-2 border-[#FAF7F0] text-xs font-bold",
                    [
                      "bg-[#FFF3C4] text-[#B7791F]",
                      "bg-[#EFEAFB] text-[#6D5BB5]",
                      "bg-[#EEF7DC] text-[#5B8A2E]",
                      "bg-[#FCE7F1] text-[#D6336C]",
                      "bg-[#E3F0FB] text-[#2470B8]",
                    ][i],
                  )}
                >
                  {letter}
                </span>
              ))}
              <span className="flex size-8 items-center justify-center rounded-full border-2 border-[#FAF7F0] bg-neutral-900 text-[10px] font-bold text-white">
                +৯
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-center">
              <div className="rounded-xl bg-white py-2">
                <p className="text-sm font-extrabold text-neutral-900">১৪ জন</p>
                <p className="text-[10px] text-neutral-400">বাকি গ্রাহক</p>
              </div>
              <div className="rounded-xl bg-white py-2">
                <p className="text-sm font-extrabold text-neutral-900">৳৮,৩২০</p>
                <p className="text-[10px] text-neutral-400">মোট বাকি</p>
              </div>
            </div>
          </div>
        </article>

        {/* POS card */}
        <article data-reveal data-reveal-delay={200} className="rounded-[24px] border border-neutral-200/70 bg-white p-6 shadow-[0_16px_40px sm:p-7_-24px_rgba(60,50,20,0.25)]">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-[#EEF7DC] text-[#5B8A2E]">
            <ShoppingCart className="size-5" />
          </span>
          <h3 className="mt-5 text-xl font-extrabold text-neutral-900">
            বিক্রি ও ইনভয়েস
          </h3>
          <p className="mt-2 text-base leading-[1.75] font-medium text-neutral-600">
            পণ্য বেছে নিন, টাকা নিন বা বাকি রাখুন — ইনভয়েস তৈরি হয়ে যাবে
            সাথে সাথে, প্রিন্টও করা যাবে।
          </p>
          <div className="mt-5 space-y-2 rounded-2xl bg-[#FAF7F0] p-4 text-[11px]">
            {[
              ["INV-1024", "নগদ পরিশোধ", "৳১,৪৫০", "bg-[#EEF7DC] text-[#5B8A2E]"],
              ["INV-1023", "আংশিক বাকি", "৳২,৩০০", "bg-[#FFF3C4] text-[#B7791F]"],
              ["INV-1022", "বাকি", "৳৮৫০", "bg-[#FCE7F1] text-[#D6336C]"],
            ].map(([no, status, amount, chip]) => (
              <div
                key={no}
                className="flex items-center gap-2 rounded-xl bg-white px-3 py-2"
              >
                <FileText className="size-3.5 text-neutral-400" />
                <span className="font-bold text-neutral-800">{no}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                    chip,
                  )}
                >
                  {status}
                </span>
                <span className="ml-auto font-bold text-neutral-900">
                  {amount}
                </span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

/* ----------------------- powerful features ----------------------- */

function PowerfulFeatures() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <SectionHeading
        title={
          <>
            দোকান চালানোর শক্তিশালী
            <br className="hidden sm:block" /> সব ফিচার একসাথে
          </>
        }
        sub="বাকি আদায়ের রিমাইন্ডার থেকে শুরু করে দিনের শেষের রিপোর্ট — যা যা দরকার, সবই আছে।"
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {/* lavender — due reminder */}
        <article data-reveal data-reveal-delay={0} className="rounded-[28px] bg-[#C9BDF2] p-6 sm:p-9">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/50 px-3 py-1 text-[11px] font-bold text-[#4B3A8F]">
            <Bell className="size-3.5" /> Pro ফিচার
          </p>
          <h3 className="mt-4 text-[26px] leading-snug font-extrabold text-neutral-900">
            বাকি আদায়ের রিমাইন্ডার
          </h3>
          <p className="mt-2.5 max-w-md text-base leading-[1.75] font-medium text-neutral-700">
            বাকি থাকলে গ্রাহককে SMS-এ মনে করিয়ে দিন, সাথে পেমেন্ট লিংক —
            গ্রাহক মোবাইল থেকেই বাকি শোধ করতে পারবে।
          </p>

          <div className="mt-7 space-y-3">
            <div className="max-w-xs rounded-3xl rounded-bl-md bg-white p-4 shadow-sm">
              <p className="text-[13px] leading-relaxed text-neutral-700">
                আসসালামু আলাইকুম করিম ভাই, রহিম স্টোরে আপনার বাকি{" "}
                <b className="text-neutral-900">৳১,২০০</b>। সুবিধামতো শোধ
                করলেই হবে। ধন্যবাদ!
              </p>
              <p className="mt-2 flex items-center gap-1 text-[10px] text-neutral-400">
                <Clock className="size-3" /> SMS পাঠানো হয়েছে
              </p>
            </div>
            <div className="ml-auto max-w-[220px] rounded-3xl rounded-br-md bg-neutral-900 p-4 text-white shadow-sm">
              <p className="text-[13px] leading-relaxed">
                ঠিক আছে ভাই, আজই পাঠিয়ে দিচ্ছি 👍
              </p>
            </div>
            <div className="flex max-w-xs items-center gap-2.5 rounded-2xl bg-white/70 px-4 py-3">
              <span className="flex size-8 items-center justify-center rounded-full bg-[#EEF7DC] text-[#5B8A2E]">
                <Check className="size-4" />
              </span>
              <p className="text-xs font-semibold text-neutral-800">
                বাকি শোধ হয়েছে — হিসাব আপডেট
              </p>
            </div>
          </div>
        </article>

        {/* yellow — reports */}
        <article data-reveal data-reveal-delay={100} className="rounded-[28px] bg-[#F7DC6F] p-6 sm:p-9">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/50 px-3 py-1 text-[11px] font-bold text-[#7A5C00]">
            <BarChart3 className="size-3.5" /> রিপোর্ট
          </p>
          <h3 className="mt-4 text-[26px] leading-snug font-extrabold text-neutral-900">
            হিসাবের পুরো ছবি
          </h3>
          <p className="mt-2.5 max-w-md text-base leading-[1.75] font-medium text-neutral-700">
            দিন, সপ্তাহ বা মাস ধরে বিক্রি, খরচ আর লাভ দেখুন। কোন পণ্য
            সবচেয়ে বেশি চলছে তাও জানা যাবে।
          </p>

          <div className="mt-7 rounded-3xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3 sm:gap-5">
              {/* donut */}
              <div className="relative size-24 shrink-0 sm:size-28">
                <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#F1EAD8"
                    strokeWidth="13"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#B8A9E8"
                    strokeWidth="13"
                    strokeLinecap="round"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 * (1 - 0.85)}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-extrabold text-neutral-900">
                    ৮৫%
                  </span>
                  <span className="text-[9px] text-neutral-400">
                    বাকি আদায়
                  </span>
                </div>
              </div>
              <div className="grid flex-1 grid-cols-3 gap-2 text-center">
                {[
                  ["৳৪২ হা.", "বিক্রি"],
                  ["৳৯ হা.", "খরচ"],
                  ["৳৩৩ হা.", "নিট"],
                ].map(([value, label]) => (
                  <div key={label} className="min-w-0 rounded-2xl bg-[#FAF7F0] px-1 py-3">
                    <p className="text-[13px] font-extrabold whitespace-nowrap text-neutral-900 sm:text-sm">
                      {value}
                    </p>
                    <p className="text-[10px] text-neutral-400">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-3 text-right text-[10px] text-neutral-400">
              উদাহরণ হিসাব
            </p>
          </div>
        </article>

        {/* lime — POS + barcode (full width) */}
        <article data-reveal data-reveal-delay={200} className="rounded-[28px] bg-[#CDEFA3] p-6 sm:p-9 lg:col-span-2">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="inline-flex items-center gap-1.5 rounded-full bg-white/50 px-3 py-1 text-[11px] font-bold text-[#44661F]">
                <ScanBarcode className="size-3.5" /> দ্রুত বিক্রি
              </p>
              <h3 className="mt-4 text-[26px] leading-snug font-extrabold text-neutral-900">
                বারকোড স্ক্যান করেই বিল
              </h3>
              <p className="mt-2.5 max-w-md text-base leading-[1.75] font-medium text-neutral-700">
                ফোনের ক্যামেরা দিয়ে পণ্যের বারকোড স্ক্যান করুন, পণ্য নিজে
                নিজেই বিলে যোগ হয়ে যাবে। ভিড়ের সময়ও বিক্রি থামবে না।
              </p>
              <ul className="mt-5 space-y-3 text-base font-semibold text-neutral-800">
                {[
                  "ক্যামেরা দিয়ে স্ক্যান, আলাদা মেশিন লাগবে না",
                  "নগদ, বাকি বা আংশিক — যেভাবে খুশি বিল",
                  "বিক্রি হলেই স্টক সাথে সাথে আপডেট",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white">
                      <Check className="size-3" />
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            {/* mini POS mock */}
            <div className="rounded-3xl bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-neutral-900">
                  নতুন বিক্রি
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF7DC] px-3 py-1 text-[11px] font-bold text-[#44661F]">
                  <ScanBarcode className="size-3.5" /> স্ক্যান করুন
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-[13px]">
                {[
                  ["সয়াবিন তেল ৫ লিটার", "× ১", "৳৯২০"],
                  ["চাল মিনিকেট ৫ কেজি", "× ২", "৳৭৮০"],
                  ["চিনি ১ কেজি", "× ১", "৳১৪৫"],
                ].map(([name, qty, price]) => (
                  <li
                    key={name}
                    className="flex items-center gap-2 rounded-2xl bg-[#FAF7F0] px-3.5 py-2.5"
                  >
                    <span className="min-w-0 flex-1 truncate font-medium text-neutral-700">
                      {name}
                    </span>
                    <span className="text-neutral-400">{qty}</span>
                    <span className="font-bold text-neutral-900">{price}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-dashed border-neutral-200 pt-3.5">
                <span className="text-sm font-medium text-neutral-500">
                  মোট বিল
                </span>
                <span className="text-lg font-extrabold text-neutral-900">
                  ৳১,৮৪৫
                </span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

/* --------------------------- benefits --------------------------- */


/* relaxed shopkeeper at home in the evening — tea in hand, mind at ease.
   Deliberately a different person/pose from ShopkeeperMascot (branding). */
function EveningAvatar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 384" className={className} role="img" aria-label="সন্ধ্যায় বাসায় চা হাতে নিশ্চিন্ত দোকানদার">
      {/* crescent moon + stars */}
      <path d="M306 34a30 30 0 1 0 20 52 36 36 0 0 1-20-52z" fill="#F6D34A" />
      <path d="M52 62l2.6 7 7 2.6-7 2.6-2.6 7-2.6-7-7-2.6 7-2.6z" fill="#D97706" />
      <path d="M96 30l2 5.4 5.4 2-5.4 2-2 5.4-2-5.4-5.4-2 5.4-2z" fill="#F2A49B" />
      <circle cx="268" cy="52" r="4" fill="#D97706" opacity="0.7" />
      {/* house silhouette behind */}
      <path d="M56 384V236l54-44 54 44v148z" fill="#F3D9B0" opacity="0.85" />
      <path d="M44 242l66-56 66 56-10 12-56-46-56 46z" fill="#E8B978" />
      <rect x="92" y="262" width="36" height="40" rx="6" fill="#FFF3C4" />
      <path d="M110 262v40M92 282h36" stroke="#E8B978" strokeWidth="4" />
      {/* plant pot right */}
      <path d="M306 384l6-52h44l6 52z" fill="#C96F4A" />
      <path d="M334 332c0-26-8-44-24-56M334 332c2-30 14-48 32-58M334 332c-14-20-32-28-48-26" stroke="#5B8A2E" strokeWidth="7" strokeLinecap="round" fill="none" />
      <circle cx="308" cy="272" r="11" fill="#8FD14F" />
      <circle cx="368" cy="270" r="11" fill="#8FD14F" />
      <circle cx="284" cy="306" r="10" fill="#A8DC6B" />
      {/* torso — mustard panjabi, seated relaxed */}
      <path d="M118 384c0-66 16-118 42-144 12-12 28-18 44-18s32 6 44 18c26 26 42 78 42 144z" fill="#E8A33D" />
      <path d="M118 384c0-66 16-118 42-144 5-5 11-9 17-12-20 32-29 86-29 156z" fill="#D18A26" opacity="0.6" />
      <path d="M178 222h52l-26 30z" fill="#FFF8EA" />
      <rect x="200" y="252" width="8" height="96" rx="4" fill="#D18A26" />
      <circle cx="204" cy="268" r="4" fill="#FFF8EA" />
      <circle cx="204" cy="292" r="4" fill="#FFF8EA" />
      <circle cx="204" cy="316" r="4" fill="#FFF8EA" />
      {/* arms holding a tea cup */}
      <path d="M146 262c-18 22-20 48-8 70l34-8c-8-18-6-36 4-52z" fill="#D18A26" />
      <path d="M262 262c18 22 20 48 8 70l-34-8c8-18 6-36-4-52z" fill="#D18A26" />
      <g>
        <path d="M176 316h56l-6 34a10 10 0 0 1-10 8h-24a10 10 0 0 1-10-8z" fill="#fff" />
        <path d="M232 324h8a12 12 0 0 1 0 24h-12" fill="none" stroke="#fff" strokeWidth="7" />
        <ellipse cx="204" cy="316" rx="28" ry="6" fill="#B7791F" />
        <path d="M192 300c-4-8 4-12 0-20M212 300c-4-8 4-12 0-20" stroke="#D97706" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.75" />
      </g>
      <circle cx="170" cy="338" r="13" fill="#C98A5E" />
      <circle cx="240" cy="338" r="13" fill="#C98A5E" />
      {/* neck + head with beard and glasses */}
      <rect x="188" y="176" width="32" height="42" rx="12" fill="#B97A4C" />
      <circle cx="148" cy="130" r="11" fill="#B97A4C" />
      <circle cx="260" cy="130" r="11" fill="#B97A4C" />
      <circle cx="204" cy="126" r="56" fill="#C98A5E" />
      <path d="M150 150c4 34 26 54 54 54s50-20 54-54c-14 16-32 22-54 22s-40-6-54-22z" fill="#3F3F46" />
      <path d="M148 122c0-36 24-56 56-56s56 20 56 56c-9-18-28-27-56-27s-47 9-56 27z" fill="#3F3F46" />
      <circle cx="180" cy="130" r="17" fill="none" stroke="#262626" strokeWidth="4" />
      <circle cx="228" cy="130" r="17" fill="none" stroke="#262626" strokeWidth="4" />
      <path d="M197 130h14M163 126l-14-4M245 126l14-4" stroke="#262626" strokeWidth="4" strokeLinecap="round" />
      <circle cx="180" cy="132" r="4.5" fill="#262626" />
      <circle cx="228" cy="132" r="4.5" fill="#262626" />
      <path d="M204 136c3 7 3 12-2 15" stroke="#A96A3F" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M188 164c5 7 11 10 16 10s11-3 16-10" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="164" cy="152" r="7" fill="#F9A8B8" opacity="0.6" />
      <circle cx="244" cy="152" r="7" fill="#F9A8B8" opacity="0.6" />
    </svg>
  );
}

function Benefits() {
  // Outcome-focused rows: what changes in the shopkeeper's daily life.
  // (The feature list itself lives in the "কেন আমার দোকান আলাদা" section.)
  const rows = [
    {
      icon: Moon,
      tile: "bg-[#F6D34A] text-[#7A5B00]",
      title: "রাতে হিসাব মেলানোর ঝামেলা শেষ",
      text: "আগে দোকান বন্ধ করে খাতা নিয়ে বসতে হতো। এখন দিনের হিসাব সারাদিন নিজে নিজেই তৈরি — রাতে বাড়ি ফিরে পরিবারকে সময় দিন।",
      widget: (
        <div className="w-full shrink-0 space-y-1.5 sm:w-44" aria-hidden>
          <p className="flex items-center justify-between rounded-lg bg-[#F7EBD7] px-2.5 py-1.5 text-xs font-bold text-neutral-500">
            <span>আগে</span>
            <span className="line-through">খাতা মেলানো</span>
          </p>
          <p className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-xs font-bold text-neutral-700">
            <span>এখন</span>
            <span className="text-[#5B8A2E]">হিসাব তৈরি ✓</span>
          </p>
        </div>
      ),
    },
    {
      icon: Smartphone,
      tile: "bg-[#A8DC6B] text-[#33550F]",
      title: "দোকানে না থাকলেও মন শান্ত",
      text: "বাজারে, বাসায় বা বাইরে — যেখানেই থাকুন, ফোনেই দেখুন আজ কত বিক্রি হলো। কর্মচারী দোকান চালালেও হিসাব আপনার হাতেই।",
      widget: (
        <div className="w-full shrink-0 rounded-xl bg-white px-3.5 py-3 sm:w-44" aria-hidden>
          <p className="text-[11px] font-bold text-neutral-500">আজকের বিক্রি</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xl font-extrabold text-neutral-900">
            ৳১২,৪৫০
            <TrendingUp className="size-4 text-[#5B8A2E]" />
          </p>
          <p className="text-[10px] font-medium text-neutral-400">ডেমো ডেটা</p>
        </div>
      ),
    },
    {
      icon: ShieldCheck,
      tile: "bg-[#F2A49B] text-[#8F2D22]",
      title: "বাকি ভুলে যাওয়ার ভয় নেই",
      text: "কার কাছে কত বাকি, মাথায় রাখতে হয় না। ভুলে যাওয়া বা হিসাব গুলিয়ে যাওয়ার চাপ ছাড়াই নিশ্চিন্তে দোকান চালান।",
      widget: (
        <div className="w-full shrink-0 space-y-1.5 sm:w-44" aria-hidden>
          {[
            ["রহিম উদ্দিন", "৳২,৪০০"],
            ["করিম শেখ", "৳৮৫০"],
          ].map(([name, amount]) => (
            <p
              key={name}
              className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-xs font-bold text-neutral-700"
            >
              <span>{name}</span>
              <span className="text-[#B7791F]">{amount}</span>
            </p>
          ))}
          <p className="text-right text-[10px] font-medium text-neutral-400">ডেমো ডেটা</p>
        </div>
      ),
    },
  ];
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div
        data-reveal="zoom"
        className="relative overflow-hidden rounded-[32px] border border-[#E7DFC8] bg-[linear-gradient(120deg,#EDE9FE_0%,#FAF6EE_48%,#ECFCCB_100%)] p-7 shadow-[0_28px_56px_-32px_rgba(60,50,20,0.4)] sm:p-10"
      >
        <span
          aria-hidden
          className="absolute -top-24 -right-24 size-72 rounded-full bg-[#F6D34A]/30 blur-2xl"
        />
        <span
          aria-hidden
          className="absolute -bottom-32 -left-16 size-72 rounded-full bg-[#B8A9E8]/30 blur-2xl"
        />
        <div className="relative grid items-center gap-10 lg:grid-cols-5">
          {/* shopkeeper avatar + heading */}
          <div className="lg:col-span-2">
            <div className="relative mx-auto w-fit lg:mx-0">
              <span
                aria-hidden
                className="absolute inset-x-2 bottom-0 h-[82%] rounded-t-full bg-[#FDE68A]/70"
              />
              <EveningAvatar className="relative h-56 w-auto drop-shadow-[0_20px_28px_rgba(60,50,20,0.28)] sm:h-64" />
              <p className="absolute -right-16 bottom-16 hidden rotate-3 rounded-2xl rounded-bl-sm bg-white px-3.5 py-2 text-sm font-extrabold text-neutral-900 shadow-lg sm:block">
                এখন মন শান্ত!
              </p>
            </div>
            <h2 className="mt-7 text-center text-[28px] leading-snug font-extrabold text-neutral-900 sm:text-4xl lg:text-left">
              প্রতিদিনের জীবনে যা বদলে যাবে
            </h2>
            <p className="mt-3 text-center text-base leading-[1.75] font-medium text-neutral-600 lg:text-left">
              ফিচারের তালিকা নয় — দোকানদারের প্রতিদিনের জীবনে আসলে
              কী বদল আসে, সেটাই এখানে।
            </p>
          </div>

          {/* dashboard-style benefit rows */}
          <div className="space-y-4 lg:col-span-3">
            {rows.map((row, i) => (
              <article
                key={row.title}
                data-reveal
                data-reveal-delay={i * 100}
                tabIndex={0}
                className="group flex flex-col gap-4 rounded-3xl border border-[#E7DFC8]/80 bg-white/85 p-5 shadow-[0_16px_36px_-28px_rgba(60,50,20,0.45)] outline-none transition duration-300 hover:-translate-y-1 hover:bg-white focus-visible:-translate-y-1 focus-visible:border-[#D97706]/50 sm:flex-row sm:items-center sm:p-6"
              >
                <span
                  className={cn(
                    "flex size-12 shrink-0 items-center justify-center rounded-2xl transition duration-300 group-hover:scale-110 group-hover:-rotate-6",
                    row.tile,
                  )}
                >
                  <row.icon className="size-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-extrabold text-neutral-900 sm:text-xl">
                    {row.title}
                  </h3>
                  <p className="mt-1 text-base leading-[1.7] font-medium text-neutral-600">
                    {row.text}
                  </p>
                </div>
                {row.widget}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------ dashboard panel ------------------------ */

function DashboardPanel() {
  return (
    <section id="dashboard" className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <SectionHeading
        title="পরিষ্কার ও সহজ ড্যাশবোর্ড"
        sub="দোকান খুলেই আজকের বিক্রি, বাকি আর লো স্টক — সবচেয়ে দরকারি হিসাবগুলো সবার আগে চোখে পড়বে।"
      />

      <div data-reveal="zoom" className="relative mt-12 overflow-hidden rounded-[32px] bg-[#B8A9E8] p-7 sm:p-10">
        <div className="grid items-center gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/40 px-3 py-1 text-[11px] font-bold text-[#4B3A8F]">
              <LayoutDashboard className="size-3.5" /> ড্যাশবোর্ড
            </p>
            <h3 className="mt-4 text-[26px] leading-snug font-extrabold text-neutral-900 sm:text-3xl">
              সব হিসাব এক পর্দায়
            </h3>
            <ul className="mt-5 space-y-3.5 text-base font-semibold text-neutral-800">
              {[
                "আজকের বিক্রি আর গতকালের সাথে তুলনা",
                "মোট বাকি ও বাকি গ্রাহকের তালিকা",
                "লো স্টক পণ্যের সতর্ক তালিকা",
                "সপ্তাহের বিক্রি-খরচের গ্রাফ",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white text-[#6D5BB5]">
                    <Check className="size-3" />
                  </span>
                  {line}
                </li>
              ))}
            </ul>

            <div className="mt-7 inline-flex items-center gap-4 rounded-3xl bg-white px-5 py-4 shadow-sm">
              <span className="text-3xl font-extrabold tracking-tight text-neutral-900">
                ১টি
              </span>
              <span className="text-xs leading-snug font-medium text-neutral-500">
                পর্দাতেই দোকানের
                <br />
                পুরো দিনের হিসাব
              </span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <DashboardMock compact />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- app introduction ------------------------ */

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

function AppIntro() {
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

function CartoonPerson({
  skin,
  hair,
  shirt,
  hairStyle = "short",
}: {
  skin: string;
  hair: string;
  shirt: string;
  hairStyle?: "short" | "bun" | "cap";
}) {
  return (
    <svg viewBox="0 0 80 84" className="h-20 w-auto sm:h-24" aria-hidden>
      {/* body / shirt */}
      <path d="M8 84c0-16 14-24 32-24s32 8 32 24z" fill={shirt} />
      <path d="M32 62h16l-8 9z" fill="#fff" opacity="0.85" />
      {/* neck + head */}
      <rect x="34" y="48" width="12" height="14" rx="5" fill={skin} />
      <circle cx="40" cy="34" r="19" fill={skin} />
      {/* ears */}
      <circle cx="21" cy="36" r="4" fill={skin} />
      <circle cx="59" cy="36" r="4" fill={skin} />
      {/* hair */}
      {hairStyle === "short" && (
        <path d="M21 34c0-12 8-19 19-19s19 7 19 19c-4-7-10-9-19-9s-15 2-19 9z" fill={hair} />
      )}
      {hairStyle === "bun" && (
        <>
          <circle cx="40" cy="12" r="7" fill={hair} />
          <path d="M21 36c0-13 8-20 19-20s19 7 19 20l-3 10h-4c1-8-3-13-12-13s-13 5-12 13h-4z" fill={hair} />
        </>
      )}
      {hairStyle === "cap" && (
        <>
          <path d="M20 30c2-10 10-15 20-15s18 5 20 15z" fill={hair} />
          <rect x="15" y="29" width="50" height="5" rx="2.5" fill={hair} />
        </>
      )}
      {/* face */}
      <circle cx="33" cy="36" r="2.2" fill="#262626" />
      <circle cx="47" cy="36" r="2.2" fill="#262626" />
      <path
        d="M34 44c2 2.4 4 3.4 6 3.4s4-1 6-3.4"
        stroke="#262626"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="28" cy="42" r="3" fill="#F9A8B8" opacity="0.65" />
      <circle cx="52" cy="42" r="3" fill="#F9A8B8" opacity="0.65" />
    </svg>
  );
}

function BentoTile({
  className,
  delay = 0,
  children,
}: {
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <article
      data-reveal
      data-reveal-delay={delay}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[28px] p-5 text-left sm:p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_44px_-24px_rgba(60,50,20,0.45)] sm:p-7",
        className,
      )}
    >
      {children}
    </article>
  );
}

function TileText({
  title,
  text,
  dark = false,
}: {
  title: string;
  text: string;
  dark?: boolean;
}) {
  return (
    <>
      <h3
        className={cn(
          "text-xl leading-snug font-extrabold",
          dark ? "text-white" : "text-neutral-900",
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          "mt-1.5 text-base leading-[1.7] font-medium",
          dark ? "text-white/80" : "text-neutral-700",
        )}
      >
        {text}
      </p>
    </>
  );
}

function Integrations() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-24 text-center sm:px-8">
      <SectionHeading
        title={
          <>
            যা যা দরকার,{" "}
            <span className="relative inline-block px-2.5">
              <svg
                aria-hidden
                viewBox="0 0 330 96"
                preserveAspectRatio="none"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[1.5em] w-[calc(100%+0.6em)] -translate-x-1/2 -translate-y-[54%]"
              >
                <path
                  className="bento-circle-draw"
                  pathLength={1}
                  d="M168 7 C238 3 322 14 325 40 C328 67 248 90 162 91 C80 92 7 78 6 50 C5 26 78 9 172 8 C224 7 288 12 312 27"
                  fill="none"
                  stroke="#D97706"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="relative">সব একসাথে</span>
            </span>
          </>
        }
        sub="পেমেন্ট নেওয়া থেকে বাকি রিমাইন্ডার — আলাদা আলাদা সফটওয়্যার লাগবে না, আমার দোকানেই সব পাবেন।"
      />

      <div className="relative mx-auto mt-12 max-w-5xl">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* কর্মচারী অ্যাকাউন্ট — wide, cartoon people */}
          <BentoTile delay={0} className="bg-[#BFE3F7] sm:col-span-2">
            <div className="flex h-full flex-col justify-between gap-4 sm:flex-row sm:items-end sm:gap-3">
              <div className="sm:max-w-[215px]">
                <TileText
                  title="কর্মচারী অ্যাকাউন্ট"
                  text="কর্মচারীকে আলাদা লগইন দিন — সে বিক্রি করবে, হিসাব থাকবে আপনার হাতে।"
                />
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-neutral-900 px-3 py-1 text-[13px] font-bold text-white">
                    মালিক · সব অ্যাক্সেস
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-[13px] font-bold text-[#175E8C]">
                    কর্মচারী · বিক্রি ও হিসাব
                  </span>
                </div>
              </div>
              <div className="flex shrink-0 items-end justify-center -space-x-4 transition duration-300 group-hover:-space-x-2 sm:justify-start">
                <span className="-rotate-3">
                  <CartoonPerson skin="#C68642" hair="#262626" shirt="#F6D34A" hairStyle="cap" />
                </span>
                <span className="z-10">
                  <CartoonPerson skin="#F2C49B" hair="#3B2314" shirt="#E2136E" hairStyle="bun" />
                </span>
                <span className="rotate-3">
                  <CartoonPerson skin="#8D5524" hair="#171717" shirt="#16A34A" />
                </span>
              </div>
            </div>
          </BentoTile>

          {/* বারকোড স্ক্যান */}
          <BentoTile delay={70} className="bg-[#D9CFF5]">
            <TileText
              title="বারকোড স্ক্যান"
              text="ক্যামেরা ধরলেই পণ্য বিলে যোগ।"
            />
            <div className="relative mt-auto rounded-2xl bg-white px-4 py-3.5 shadow-sm" style={{ marginTop: "auto" }}>
              <span aria-hidden className="absolute top-1.5 left-1.5 size-4 rounded-tl-lg border-t-[3px] border-l-[3px] border-[#6D5BB5]" />
              <span aria-hidden className="absolute top-1.5 right-1.5 size-4 rounded-tr-lg border-t-[3px] border-r-[3px] border-[#6D5BB5]" />
              <span aria-hidden className="absolute bottom-1.5 left-1.5 size-4 rounded-bl-lg border-b-[3px] border-l-[3px] border-[#6D5BB5]" />
              <span aria-hidden className="absolute right-1.5 bottom-1.5 size-4 rounded-br-lg border-r-[3px] border-b-[3px] border-[#6D5BB5]" />
              <div className="relative flex h-12 items-stretch justify-center gap-[3px]" aria-hidden>
                {[3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2, 1].map(
                  (w, i) => (
                    <span key={i} className="bg-neutral-900" style={{ width: w * 2 }} />
                  ),
                )}
                <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded bg-[#E2136E] shadow-[0_0_12px_rgba(226,19,110,0.8)] transition duration-500 group-hover:top-[18%]" />
              </div>
              <p className="mt-2 text-center font-mono text-[11px] tracking-[0.3em] text-neutral-500">
                ৮৯০১২৩৪৫৬৭
              </p>
            </div>
          </BentoTile>

          {/* SMS রিমাইন্ডার — tall phone */}
          <BentoTile delay={140} className="bg-[#CDEFA3] lg:row-span-2">
            <TileText
              title="SMS রিমাইন্ডার"
              text="বাকি থাকলে SMS-এ মনে করিয়ে দিন, সাথে পেমেন্ট লিংক।"
            />
            <div className="mx-auto mt-auto w-[184px] rounded-[28px] bg-neutral-900 p-2 shadow-[0_24px_40px_-20px_rgba(60,50,20,0.55)] transition duration-300 group-hover:-rotate-2">
              <div className="rounded-[22px] bg-[#FAF6EE] px-3.5 pt-4 pb-4">
                <span className="mx-auto block h-4 w-14 rounded-full bg-neutral-900" />
                <div className="mt-4 rounded-2xl rounded-bl-md bg-white p-3 shadow-sm">
                  <p className="text-[12px] leading-relaxed font-medium text-neutral-700">
                    আপনার বাকি <b className="text-neutral-900">৳১,২০০</b>।
                    এখানে চাপ দিয়ে শোধ করুন 👇
                  </p>
                  <span className="mt-2 block rounded-full bg-[#16A34A] py-1.5 text-center text-[11px] font-extrabold text-white">
                    বাকি শোধ করুন
                  </span>
                </div>
                <p className="mt-3 flex items-center gap-1.5 rounded-2xl bg-[#EEF7DC] px-3 py-2 text-[11px] font-bold text-[#44661F]">
                  <Check className="size-3.5" /> পরিশোধ হয়েছে
                </p>
              </div>
            </div>
          </BentoTile>

          {/* ইনভয়েস প্রিন্ট */}
          <BentoTile delay={210} className="bg-[#F7DC6F]">
            <TileText
              title="ইনভয়েস প্রিন্ট"
              text="বিল হলেই ইনভয়েস তৈরি, প্রিন্টও যাবে।"
            />
            <div className="relative mx-auto mt-auto w-[150px] -rotate-2 rounded-t-xl bg-white px-4 pt-3.5 pb-5 shadow-sm transition duration-300 group-hover:rotate-0">
              <p className="flex items-center justify-between text-[11px] font-extrabold text-neutral-900">
                রহিম স্টোর
                <Printer className="size-3.5 text-neutral-400" />
              </p>
              <div className="mt-2.5 space-y-1.5" aria-hidden>
                <span className="block h-1.5 w-full rounded bg-neutral-200" />
                <span className="block h-1.5 w-4/5 rounded bg-neutral-200" />
                <span className="block h-1.5 w-full rounded bg-neutral-200" />
              </div>
              <p className="mt-2.5 flex justify-between border-t border-dashed border-neutral-300 pt-2 text-[12px] font-extrabold text-neutral-900">
                মোট <span>৳১,৮৪৫</span>
              </p>
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-1 h-2 bg-[linear-gradient(-45deg,transparent_6px,#fff_0),linear-gradient(45deg,transparent_6px,#fff_0)] bg-[length:12px_12px] bg-repeat-x"
              />
            </div>
          </BentoTile>

          {/* রিপোর্ট এক্সপোর্ট — wide chart */}
          <BentoTile delay={280} className="bg-[#FBD9AE] sm:col-span-2">
            <div className="flex h-full flex-col justify-between gap-5 sm:flex-row sm:items-center sm:gap-4">
              <div className="sm:max-w-[195px]">
                <TileText
                  title="রিপোর্ট এক্সপোর্ট"
                  text="বিক্রি-খরচ-লাভের রিপোর্ট এক ক্লিকে CSV ফাইলে নামিয়ে নিন।"
                />
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-extrabold text-[#9A4A00] shadow-sm">
                  <Download className="size-4" /> CSV ডাউনলোড
                </span>
              </div>
              <div className="flex items-end gap-4">
                <div className="flex h-28 items-end gap-1.5" aria-hidden>
                  {[34, 52, 42, 68, 58, 88, 74].map((h, i) => (
                    <span
                      key={i}
                      className={cn(
                        "w-4 rounded-t-lg transition-all duration-500 group-hover:scale-y-105",
                        i === 5 ? "bg-[#EE4023]" : "bg-white/85",
                      )}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="relative size-20 shrink-0" aria-hidden>
                  <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#fff" strokeWidth="14" opacity="0.7" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#16A34A"
                      strokeWidth="14"
                      strokeLinecap="round"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 * (1 - 0.84)}
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-lg font-extrabold text-neutral-900">
                    ৮৪%
                  </span>
                </div>
              </div>
            </div>
          </BentoTile>

          {/* পেমেন্ট — fanned mini cards */}
          <BentoTile delay={350} className="bg-[#F9C6DE] sm:col-span-2">
            <div className="flex h-full flex-col justify-between gap-5 sm:flex-row sm:items-center sm:gap-4">
              <div className="sm:max-w-[195px]">
                <TileText
                  title="সব পেমেন্ট একসাথে"
                  text="বিকাশ, নগদ, রকেট, কার্ড — গ্রাহক যেভাবেই দিক, হিসাব মিলবে।"
                />
              </div>
              <div className="relative h-28 w-[210px]" aria-hidden>
                <span className="absolute top-5 left-0 flex h-[76px] w-[128px] -rotate-[10deg] items-start rounded-2xl bg-gradient-to-br from-[#A855F7] to-[#5B21B6] p-3 text-sm font-extrabold text-white shadow-lg transition duration-300 group-hover:-rotate-[16deg]">
                  Rocket
                </span>
                <span className="absolute top-2.5 left-10 z-10 flex h-[76px] w-[128px] rotate-[3deg] items-start rounded-2xl bg-gradient-to-br from-[#F97316] to-[#B91C1C] p-3 text-sm font-extrabold text-white shadow-lg transition duration-300 group-hover:rotate-[7deg]">
                  Nagad
                </span>
                <span className="absolute top-6 left-[84px] z-20 flex h-[76px] w-[128px] rotate-[12deg] items-start rounded-2xl bg-gradient-to-br from-[#F43F8E] to-[#A4133C] p-3 text-sm font-extrabold text-white italic shadow-lg transition duration-300 group-hover:rotate-[18deg]">
                  bKash
                </span>
              </div>
            </div>
          </BentoTile>

          {/* নিরাপদ ডেটা */}
          <BentoTile delay={420} className="bg-[#CDEFA3]">
            <TileText
              title="নিরাপদ ডেটা"
              text="প্রতিটা দোকানের হিসাব আলাদা ও সুরক্ষিত।"
            />
            <div className="relative mx-auto mt-auto w-fit" aria-hidden>
              <span className="flex size-20 items-center justify-center rounded-[26px] bg-white shadow-sm transition duration-300 group-hover:scale-105">
                <ShieldCheck className="size-10 text-[#44661F]" />
              </span>
              <span className="absolute -right-3 -bottom-2 flex size-9 items-center justify-center rounded-full bg-neutral-900 text-white shadow">
                <Lock className="size-4" />
              </span>
            </div>
          </BentoTile>

          {/* রাতের রিপোর্ট */}
          <BentoTile delay={480} className="bg-[#312E5E]">
            <TileText
              dark
              title="রাতের রিপোর্ট"
              text="দিন শেষে পুরো হিসাব ইমেইলে পৌঁছে যাবে।"
            />
            <div className="relative mt-auto flex items-end justify-between pt-5" aria-hidden>
              <span className="relative flex size-20 items-center justify-center rounded-full bg-[#F6D34A] shadow-[0_0_36px_rgba(246,211,74,0.45)] transition duration-300 group-hover:scale-105">
                <Moon className="size-10 fill-[#312E5E] text-[#312E5E]" />
              </span>
              <span className="space-y-1.5">
                <span className="block h-2 w-20 rounded-full bg-white/35" />
                <span className="block h-2 w-14 rounded-full bg-white/25" />
                <span className="block h-2 w-16 rounded-full bg-white/20" />
              </span>
              <span className="absolute top-0 right-6 size-1.5 rounded-full bg-white" />
              <span className="absolute top-4 right-16 size-1 rounded-full bg-white/80" />
              <span className="absolute -top-2 left-24 size-1 rounded-full bg-white/70" />
            </div>
          </BentoTile>
        </div>
      </div>

    </section>
  );
}

/* --------------------- branding / mascot section --------------------- */

/* friendly Bangladeshi shopkeeper in a panjabi, holding up his phone */
function ShopkeeperMascot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 384" className={className} role="img" aria-label="আমার দোকান অ্যাপ হাতে হাসিমুখ দোকানদার">
      {/* raised arm (viewer right) behind the phone */}
      <path
        d="M248 232c26-14 44-38 52-70l30 12c-10 40-34 72-64 92z"
        fill="#0B6350"
      />
      {/* thumbs-up arm (viewer left) */}
      <path
        d="M112 238c-24-8-40-26-46-52l32-10c6 20 18 34 36 42z"
        fill="#0B6350"
      />
      {/* torso — emerald panjabi */}
      <path
        d="M84 384c0-72 18-128 46-156 14-14 32-20 50-20s36 6 50 20c28 28 46 84 46 156z"
        fill="#0E7A5F"
      />
      <path
        d="M84 384c0-72 18-128 46-156 6-6 13-10 20-13-22 34-32 92-32 169z"
        fill="#0B6350"
        opacity="0.55"
      />
      {/* collar + placket + buttons */}
      <path d="M152 214h56l-28 34z" fill="#F5EFE0" />
      <path d="M152 214l28 34 28-34-10-8-18 22-18-22z" fill="#0B6350" />
      <rect x="176" y="248" width="8" height="104" rx="4" fill="#0B6350" />
      <circle cx="180" cy="264" r="4" fill="#F6D34A" />
      <circle cx="180" cy="288" r="4" fill="#F6D34A" />
      <circle cx="180" cy="312" r="4" fill="#F6D34A" />
      <circle cx="180" cy="336" r="4" fill="#F6D34A" />
      {/* chest pocket with a pen */}
      <rect x="216" y="282" width="38" height="42" rx="7" fill="#0B6350" />
      <rect x="216" y="282" width="38" height="10" rx="5" fill="#09503F" />
      <rect x="238" y="264" width="7" height="30" rx="3.5" transform="rotate(10 241 279)" fill="#F6D34A" />
      {/* neck + head */}
      <rect x="163" y="168" width="34" height="44" rx="13" fill="#C98A5E" />
      <circle cx="121" cy="122" r="12" fill="#C98A5E" />
      <circle cx="239" cy="122" r="12" fill="#C98A5E" />
      <circle cx="180" cy="118" r="60" fill="#D99E6F" />
      {/* hair */}
      <path
        d="M120 114c0-38 26-60 60-60s60 22 60 60c-10-20-30-29-60-29s-50 9-60 29z"
        fill="#262626"
      />
      <path d="M120 114c2 10 6 18 12 24-2-14 0-26 6-36-8 2-14 6-18 12z" fill="#262626" />
      <path d="M240 114c-2 10-6 18-12 24 2-14 0-26-6-36 8 2 14 6 18 12z" fill="#262626" />
      {/* brows + eyes */}
      <path d="M140 112c6-4 14-4 20 0" stroke="#262626" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M200 112c6-4 14-4 20 0" stroke="#262626" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <circle cx="150" cy="124" r="5" fill="#262626" />
      <circle cx="210" cy="124" r="5" fill="#262626" />
      <circle cx="152" cy="122" r="1.8" fill="#fff" />
      <circle cx="212" cy="122" r="1.8" fill="#fff" />
      {/* nose + warm smile */}
      <path d="M180 128c3 8 3 13-2 17" stroke="#B97A4C" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path
        d="M158 152c6 9 14 13 22 13s16-4 22-13"
        stroke="#262626"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="138" cy="144" r="8" fill="#F9A8B8" opacity="0.65" />
      <circle cx="222" cy="144" r="8" fill="#F9A8B8" opacity="0.65" />
      {/* thumbs-up hand */}
      <g>
        <rect x="52" y="150" width="17" height="42" rx="8.5" transform="rotate(-8 60 171)" fill="#D99E6F" />
        <rect x="40" y="182" width="46" height="42" rx="16" fill="#D99E6F" />
        <path d="M48 196h30M48 208h30" stroke="#C98A5E" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* smartphone with the Amar Dokan app */}
      <g transform="rotate(7 300 150)">
        <rect x="262" y="66" width="78" height="156" rx="16" fill="#1F2937" />
        <rect x="269" y="75" width="64" height="138" rx="10" fill="#fff" />
        <path d="M269 85a10 10 0 0 1 10-10h44a10 10 0 0 1 10 10v26h-64z" fill="#0E7A5F" />
        <circle cx="282" cy="93" r="6" fill="#F6D34A" />
        <rect x="292" y="88" width="32" height="6" rx="3" fill="#fff" />
        <rect x="292" y="98" width="22" height="5" rx="2.5" fill="#A7F3D0" />
        <text x="301" y="136" textAnchor="middle" fontSize="17" fontWeight="800" fill="#14532D">৳১২,৪৫০</text>
        <rect x="281" y="146" width="40" height="6" rx="3" fill="#E5E7EB" />
        {/* mini bar chart */}
        <rect x="278" y="178" width="9" height="18" rx="3" fill="#B8A9E8" />
        <rect x="291" y="168" width="9" height="28" rx="3" fill="#A8E063" />
        <rect x="304" y="174" width="9" height="22" rx="3" fill="#F6D34A" />
        <rect x="317" y="160" width="9" height="36" rx="3" fill="#0E7A5F" />
        <rect x="276" y="200" width="50" height="5" rx="2.5" fill="#E5E7EB" />
      </g>
      {/* fingers gripping the phone */}
      <circle cx="266" cy="196" r="11" fill="#D99E6F" />
      <circle cx="338" cy="182" r="10" fill="#D99E6F" />
      {/* sparkles */}
      <path d="M36 96l2.6 7 7 2.6-7 2.6-2.6 7-2.6-7-7-2.6 7-2.6z" fill="#F6D34A" />
      <path d="M330 36l2.2 6 6 2.2-6 2.2-2.2 6-2.2-6-6-2.2 6-2.2z" fill="#F6D34A" />
    </svg>
  );
}

function Branding() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div data-reveal="zoom" className="relative overflow-hidden rounded-[36px] border border-[#E7DFC8] bg-[linear-gradient(120deg,#EDE9FE_0%,#FAF6EE_48%,#ECFCCB_100%)] px-5 py-10 shadow-[0_28px_56px sm:px-12 sm:py-12_-32px_rgba(60,50,20,0.4)] sm:px-12">
        <span
          aria-hidden
          className="absolute -top-20 -right-16 size-64 rounded-full bg-[#F6D34A]/30 blur-2xl"
        />
        <span
          aria-hidden
          className="absolute -bottom-24 -left-16 size-64 rounded-full bg-[#B8A9E8]/30 blur-2xl"
        />
        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          {/* mascot scene */}
          <div data-reveal="left" data-reveal-delay={120} className="relative mx-auto w-full max-w-[420px]">
            <span
              aria-hidden
              className="absolute top-8 left-1/2 size-[250px] -translate-x-1/2 rounded-full bg-[#FDE68A]/70 sm:size-[340px]"
            />
            <span
              aria-hidden
              className="absolute top-8 left-1/2 size-[250px] -translate-x-1/2 rounded-full border-2 border-dashed border-[#B7791F]/40 sm:size-[340px]"
            />
            <div className="relative">
              <ShopkeeperMascot className="mx-auto h-[300px] w-auto drop-shadow-[0_20px_28px_rgba(60,50,20,0.28)] sm:h-[384px]" />
            </div>
            {/* speech bubble */}
            <div className="absolute top-2 left-0 -rotate-3 rounded-2xl rounded-bl-sm bg-white px-3.5 py-2.5 sm:px-4 shadow-[0_14px_30px_-14px_rgba(60,50,20,0.45)] sm:left-2">
              <p className="text-sm font-extrabold whitespace-nowrap text-neutral-900 sm:text-base">
                খাতা ছাড়াই দোকান চলছে!
              </p>
            </div>
            {/* floating proof chips */}
            <div className="absolute top-44 -right-2 hidden items-center gap-2 rounded-full bg-white py-1.5 pr-4 pl-1.5 shadow-[0_14px_30px_-14px_rgba(60,50,20,0.45)] sm:flex">
              <span className="flex size-7 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D]">
                <Check className="size-4" />
              </span>
              <span className="text-sm font-extrabold whitespace-nowrap text-neutral-800">
                বাকি হিসাব মিলেছে
              </span>
            </div>
            <div className="absolute bottom-16 -left-1 hidden items-center gap-2 rounded-full bg-neutral-900 py-1.5 pr-4 pl-1.5 shadow-[0_14px_30px_-14px_rgba(60,50,20,0.55)] sm:flex">
              <span className="flex size-7 items-center justify-center rounded-full bg-[#F6D34A] text-neutral-900">
                <TrendingUp className="size-4" />
              </span>
              <span className="text-sm font-extrabold whitespace-nowrap text-white">
                আজকের বিক্রি ৳১২,৪৫০
              </span>
            </div>
          </div>

          {/* marketing copy */}
          <div data-reveal="right" data-reveal-delay={220} className="text-center lg:text-left">
            <p className="inline-flex rounded-full bg-white px-4 py-1.5 text-sm font-extrabold text-[#0E7A5F] shadow-sm">
              দোকানদারদের জন্য তৈরি
            </p>
            <h2 className="mt-5 text-3xl leading-snug font-extrabold text-neutral-900 sm:text-4xl">
              খাতা ছাড়াই দোকান,
              <br />
              হিসাব একদম পাক্কা
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-[1.75] font-medium text-neutral-700 lg:mx-0">
              সারাদিনের বিক্রি, বাকি আর স্টক — সব হিসাব এখন আপনার ফোনেই।
              খাতা হারানোর ভয় নেই, হিসাব মেলানোর ঝামেলাও নেই।
            </p>
            <ul className="mx-auto mt-7 max-w-md space-y-3.5 text-left lg:mx-0">
              {[
                "বিক্রি, বাকি, স্টক — সব এক অ্যাপেই",
                "ফোন থেকেই দোকান চালান, যেখানেই থাকুন",
                "কর্মচারী বিক্রি করবে, হিসাব থাকবে আপনার হাতে",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0E7A5F] text-white">
                    <Check className="size-4.5" />
                  </span>
                  <span className="text-base font-bold text-neutral-800">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-7 py-3.5 text-base font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-neutral-800"
              >
                ফ্রি শুরু করুন
                <ArrowRight className="size-5" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-extrabold text-neutral-900 shadow-sm transition hover:-translate-y-0.5"
              >
                ফিচার দেখুন
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------- story video --------------------------- */

function StorySection() {
  return (
    <section id="story" className="mx-auto w-full max-w-6xl scroll-mt-24 px-5 pb-16 sm:px-8 sm:pb-24">
      <SectionHeading
        title="একজন দোকানদারের গল্প"
        sub="খাতায় হিসাবের গরমিল থেকে ফোনেই সব হিসাব — ছোট্ট গল্পে দেখুন আমার দোকান কীভাবে কাজ করে।"
      />
      <div data-reveal="zoom" className="mx-auto mt-10 max-w-4xl sm:mt-12">
        <StoryVideo />
      </div>
    </section>
  );
}

/* ----------------------------- pricing ----------------------------- */

function Pricing() {
  return (
    <section id="pricing" className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <SectionHeading
        title="সহজ ও পরিষ্কার দাম"
        sub="মূল হিসাব সবসময় বিনামূল্যে। বাড়তি সুবিধা চাইলে Pro নিন — কোনো লুকানো খরচ নেই।"
      />

      <div className="mx-auto mt-12 grid max-w-3xl sm:mt-14 items-stretch gap-5 sm:grid-cols-2">
        <article data-reveal="left" className="flex flex-col rounded-[28px] border border-neutral-200/70 bg-white p-6 shadow-[0_16px_40px sm:p-7_-24px_rgba(60,50,20,0.25)]">
          <h3 className="text-lg font-bold text-neutral-900">Free</h3>
          <p className="mt-2 text-4xl font-extrabold tracking-tight text-neutral-900">
            ৳০
            <span className="text-sm font-medium text-neutral-400"> / মাস</span>
          </p>
          <ul className="mt-6 mb-7 space-y-3 text-[15px] font-medium text-neutral-600">
            {[
              "পণ্য ও স্টক হিসাব",
              "বিক্রি (POS) ও ইনভয়েস",
              "বাকি খাতা ও গ্রাহক হিসাব",
              "খরচ ও ড্যাশবোর্ড রিপোর্ট",
            ].map((line) => (
              <li key={line} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-[#5B8A2E]" />
                {line}
              </li>
            ))}
          </ul>
          <Link
            href="/register"
            className="mt-auto block rounded-full border border-neutral-300 py-3.5 text-center text-base font-bold text-neutral-800 transition hover:bg-[#FAF7F0]"
          >
            ফ্রি শুরু করুন
          </Link>
        </article>

        <div data-reveal="right" data-reveal-delay={140} className="relative shadow-[0_24px_50px_-24px_rgba(0,0,0,0.55)]">
          <span className="absolute top-0 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B8E986] px-4 py-1.5 text-[13px] font-extrabold whitespace-nowrap text-neutral-900 shadow-[0_8px_20px_-8px_rgba(120,180,60,0.9)] ring-4 ring-[#FAF6EE]">
            সবচেয়ে কাজের
          </span>
          <div className="pro-neon relative h-full overflow-hidden rounded-[28px] bg-neutral-900 p-[2.5px]">
          <article className="relative flex h-full flex-col overflow-hidden rounded-[26px] bg-neutral-900 p-6 pt-9 sm:p-7 sm:pt-9 text-white">
          <h3 className="text-lg font-bold">Pro</h3>
          <p className="mt-2 text-4xl font-extrabold tracking-tight">
            ৳৪৯৯
            <span className="text-sm font-medium text-neutral-400"> / মাস</span>
          </p>
          <ul className="mt-6 mb-7 space-y-3 text-[15px] font-medium text-neutral-200">
            {[
              "Free-এর সব ফিচার",
              "বাকি আদায়ের SMS রিমাইন্ডার + পেমেন্ট লিংক",
              "রাতে দিনের রিপোর্ট ইমেইলে",
              "আগে আগে নতুন ফিচার",
            ].map((line) => (
              <li key={line} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-[#B8E986]" />
                {line}
              </li>
            ))}
          </ul>
          <Link
            href="/register"
            className="mt-auto block rounded-full bg-[#F5D76E] py-3.5 text-center text-base font-bold text-neutral-900 transition hover:bg-[#f0cd4e]"
          >
            Pro দিয়ে শুরু করুন
          </Link>
          </article>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- FAQ ------------------------------- */

const faqs = [
  {
    tag: "শুরু করা",
    tint: "bg-[#FEF3C7]",
    openTint: "bg-[#FFF8E1] border-[#F6D34A]/50",
    question: "আমার দোকান ব্যবহার করতে কি কম্পিউটার লাগবে?",
    answer:
      "না, কম্পিউটার লাগবে না। মোবাইল, ট্যাবলেট বা কম্পিউটার — যেকোনো ডিভাইসের ব্রাউজার থেকেই চলবে। চাইলে ফোনের হোম স্ক্রিনে অ্যাপের মতো করে বসিয়েও নিতে পারবেন, আলাদা ইনস্টলের ঝামেলা নেই।",
  },
  {
    tag: "দাম",
    tint: "bg-[#ECFCCB]",
    openTint: "bg-[#F7FEE7] border-[#A8E063]/50",
    question: "ব্যবহার করতে কি টাকা লাগবে?",
    answer:
      "মূল হিসাব — পণ্য, বিক্রি, বাকি, ইনভয়েস — সবসময় বিনামূল্যে। Pro plan মাসে ৳৪৯৯, তাতে বাকি আদায়ের SMS রিমাইন্ডার আর রাতের রিপোর্টের মতো বাড়তি সুবিধা পাবেন।",
  },
  {
    tag: "বাকি খাতা",
    tint: "bg-[#EDE9FE]",
    openTint: "bg-[#F5F3FF] border-[#C4B5FD]/60",
    question: "বাকির হিসাব কীভাবে রাখব?",
    answer:
      "গ্রাহকের নাম ও মোবাইল নম্বর যোগ করে রাখুন। বিক্রির সময় 'বাকি' বেছে নিলেই সেই গ্রাহকের নামে বাকি জমা হবে। টাকা পেলে এক ক্লিকেই হিসাব আপডেট, আর Pro থাকলে গ্রাহককে SMS রিমাইন্ডারও পাঠাতে পারবেন।",
  },
  {
    tag: "নিরাপত্তা",
    tint: "bg-[#FEF3C7]",
    openTint: "bg-[#FFF8E1] border-[#F6D34A]/50",
    question: "আমার দোকানের তথ্য কি নিরাপদ থাকবে?",
    answer:
      "হ্যাঁ। প্রতিটা দোকানের হিসাব আলাদা থাকে — আপনার তথ্য শুধু আপনিই দেখতে পারবেন, অন্য কোনো দোকানদার দেখতে পাবে না। পাসওয়ার্ড এনক্রিপ্ট করে সংরক্ষণ করা হয়।",
  },
  {
    tag: "কর্মচারী",
    tint: "bg-[#ECFCCB]",
    openTint: "bg-[#F7FEE7] border-[#A8E063]/50",
    question: "কর্মচারীকে কি আলাদা লগইন দেওয়া যাবে?",
    answer:
      "যাবে। মালিক কর্মচারীকে ইমেইলে আমন্ত্রণ পাঠাতে পারবেন। কর্মচারী বিক্রি ও হিসাবের কাজ করতে পারবে, কিন্তু বিলিং বা অ্যাডমিন অংশে ঢুকতে পারবে না — সেটা শুধু মালিকের জন্য।",
  },
];

function Faq() {
  return (
    <section id="faq" className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDE9FE] px-3.5 py-1.5 text-xs font-bold text-neutral-800">
            <MessageCircleQuestion className="size-3.5" />
            জিজ্ঞাসা ও উত্তর
          </span>
          <h2 className="mt-5 text-3xl leading-snug font-extrabold text-neutral-900 sm:text-4xl">
            সাধারণ
            <br />
            জিজ্ঞাসা
          </h2>
          <p className="mt-3 max-w-sm text-base leading-[1.75] font-medium text-neutral-600">
            দোকানদাররা যেসব প্রশ্ন সবচেয়ে বেশি করেন, সেগুলোর উত্তর এখানে।
          </p>

          <div data-reveal="left" className="relative mt-10 max-w-sm rounded-[24px] border border-neutral-200/70 bg-white p-6 pt-9 shadow-[0_16px_40px_-24px_rgba(60,50,20,0.35)]">
            <p
              className={cn(
                handwriting,
                "absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F6D34A] px-4 py-1.5 text-[15px] font-bold whitespace-nowrap text-neutral-900 shadow-[0_8px_20px_-8px_rgba(214,178,40,0.9)] ring-4 ring-[#FAF6EE]",
              )}
            >
              আমরা আছি পাশে!
            </p>
            <span className="flex size-11 items-center justify-center rounded-2xl bg-[#F6D34A]">
              <Mail className="size-5 text-neutral-900" />
            </span>
            <h3 className="mt-4 text-lg font-extrabold text-neutral-900">
              আরও প্রশ্ন আছে?
            </h3>
            <p className="mt-2 text-base leading-[1.75] font-medium text-neutral-600">
              মেইল করুন, উত্তর দেবো। অথবা ফ্রি অ্যাকাউন্ট খুলে সরাসরি ব্যবহার
              করে দেখুন।
            </p>
            <a
              href="mailto:hello@amardokan.app"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-6 py-3 text-base font-bold text-white transition hover:bg-neutral-700"
            >
              মেইল করুন
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>

        <div className="space-y-3.5 lg:col-span-3">
          {faqs.map((faq, i) => (
            <FaqItem
              key={faq.question}
              tag={faq.tag}
              tint={faq.tint}
              openTint={faq.openTint}
              question={faq.question}
              answer={faq.answer}
              revealDelay={i * 70}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- CTA ------------------------------- */

function Cta() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div data-reveal="zoom" className="relative overflow-hidden rounded-[32px] bg-[#F7DC6F] p-6 sm:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p
              className={cn(
                handwriting,
                "-rotate-2 text-sm text-neutral-700",
              )}
            >
              আজই শুরু করুন!
            </p>
            <h2 className="mt-3 text-3xl leading-snug font-extrabold text-neutral-900 sm:text-4xl">
              আজই আপনার দোকান
              <br />
              ডিজিটাল করুন
            </h2>
            <p className="mt-3 max-w-md text-base leading-[1.75] font-medium text-neutral-700">
              খাতার হিসাবের ঝামেলা শেষ। ফ্রি অ্যাকাউন্ট খুলে আজকের বিক্রি
              থেকেই হিসাব রাখা শুরু করুন।
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/register"
                className="rounded-full bg-neutral-900 px-7 py-3.5 text-center text-base font-bold text-white transition hover:bg-neutral-700 sm:py-3 sm:text-sm"
              >
                ফ্রি শুরু করুন
              </Link>
              <Link
                href="/login"
                className="rounded-full bg-white px-7 py-3.5 text-center text-base font-bold text-neutral-900 transition hover:bg-neutral-50 sm:py-3 sm:text-sm"
              >
                লগইন করুন
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              ["আজকের বিক্রি", "৳১২,৪৫০", "bg-white"],
              ["বাকি আদায়", "৮৪%", "bg-white"],
              ["মোট পণ্য", "৩২৮টি", "bg-white"],
              ["লো স্টক", "৫টি", "bg-white"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="text-[11px] font-medium text-neutral-500">
                  {label}
                </p>
                <p className="mt-1 text-2xl font-extrabold tracking-tight text-neutral-900">
                  {value}
                </p>
              </div>
            ))}
            <p className="col-span-2 text-right text-[10px] text-neutral-600">
              উদাহরণ হিসাব
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ footer ------------------------------ */

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#065F46] to-[#064E3B] text-emerald-50/85">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-12 sm:px-8 sm:py-14 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2">
            <Logo className="size-9 shrink-0" />
            <span className="text-lg font-extrabold tracking-tight text-white">
              আমার দোকান
            </span>
          </div>
          <p className="mt-4 max-w-xs text-[15px] leading-[1.75] text-emerald-50/70">
            বাংলাদেশের ছোট দোকানের জন্য সহজ হিসাবের সফটওয়্যার — স্টক, বিক্রি,
            বাকি আর ইনভয়েস এক জায়গায়।
          </p>
        </div>

        <nav>
          <h3 className="text-sm font-bold text-white">দ্রুত লিংক</h3>
          <ul className="mt-4 space-y-1 text-[15px] font-medium [&_a]:inline-block [&_a]:py-1.5">
            <li>
              <a href="#features" className="transition hover:text-[#F6D34A]">
                ফিচার
              </a>
            </li>
            <li>
              <a href="#dashboard" className="transition hover:text-[#F6D34A]">
                ড্যাশবোর্ড
              </a>
            </li>
            <li>
              <a href="#pricing" className="transition hover:text-[#F6D34A]">
                দাম
              </a>
            </li>
            <li>
              <a href="#faq" className="transition hover:text-[#F6D34A]">
                সাধারণ জিজ্ঞাসা
              </a>
            </li>
          </ul>
        </nav>

        <nav>
          <h3 className="text-sm font-bold text-white">অ্যাকাউন্ট</h3>
          <ul className="mt-4 space-y-1 text-[15px] font-medium [&_a]:inline-block [&_a]:py-1.5">
            <li>
              <Link href="/register" className="transition hover:text-[#F6D34A]">
                ফ্রি অ্যাকাউন্ট খুলুন
              </Link>
            </li>
            <li>
              <Link href="/login" className="transition hover:text-[#F6D34A]">
                লগইন
              </Link>
            </li>
            <li>
              <Link href="/portal" className="transition hover:text-[#F6D34A]">
                গ্রাহক পোর্টাল
              </Link>
            </li>
          </ul>
        </nav>

        <div className="col-span-2 md:col-span-1">
          <h3 className="text-sm font-bold text-white">খবর পেতে চান?</h3>
          <p className="mt-4 text-[15px] leading-[1.75] text-emerald-50/70">
            নতুন ফিচারের খবর ইমেইলে পেতে চাইলে আমাদের লিখুন।
          </p>
          <a
            href="mailto:hello@amardokan.app?subject=Amar%20Dokan%20updates"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#B8A9E8] px-5 py-2.5 text-sm font-bold text-neutral-900 transition hover:bg-[#a894e0]"
          >
            ইমেইল করুন
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-5 text-xs text-emerald-50/60 sm:px-8">
          <p>© Amar Dokan — সর্বস্বত্ব সংরক্ষিত</p>
          <p>বাংলাদেশের দোকানদারদের জন্য ভালোবাসা দিয়ে তৈরি</p>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------- page ------------------------------- */

export default function LandingPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-clip bg-[#FAF6EE] [font-family:var(--font-hind-siliguri),var(--font-jakarta),ui-sans-serif,system-ui,sans-serif]">
      <ScrollReveal />
      <Nav />
      <Hero />
      <PaymentStrip />
      <Different />
      <PowerfulFeatures />
      <Benefits />
      <DashboardPanel />
      <AppIntro />
      <Integrations />
      <Branding />
      <StorySection />
      <Pricing />
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}
