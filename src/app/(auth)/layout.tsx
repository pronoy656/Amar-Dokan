import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  Boxes,
  Store,
  TrendingUp,
  Wallet,
} from "lucide-react";

/* Auth layout: illustrated left panel as a plain flex column —
   header, headline + features, artwork centered in the remaining
   space, wave footer. No absolute positioning for the artwork, so
   it stays balanced at every viewport height.
   Artwork: public/Your Business in One Place.png (transparent). */

const FEATURES = [
  { icon: TrendingUp, label: "বিক্রি ট্র্যাক করুন", color: "bg-emerald-100 text-emerald-700" },
  { icon: Wallet, label: "খরচ সামলান", color: "bg-lime-100 text-lime-700" },
  { icon: Boxes, label: "স্টক নিয়ন্ত্রণ করুন", color: "bg-amber-100 text-amber-700" },
  { icon: BarChart3, label: "রিপোর্ট দেখুন", color: "bg-teal-100 text-teal-700" },
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen bg-white lg:h-screen lg:grid-cols-[55fr_45fr] [font-family:var(--font-hind-siliguri),var(--font-jakarta),ui-sans-serif,system-ui,sans-serif]">
      {/* ---------- Left illustrated panel ---------- */}
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#EAF7FF] via-[#E6F6EC] to-[#D2F0DC] lg:block">
        {/* soft blobs */}
        <div aria-hidden className="absolute -top-20 right-10 h-64 w-64 rounded-full bg-emerald-200/50 blur-3xl" />
        <div aria-hidden className="absolute top-1/3 -left-24 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
        {/* dotted pattern top-right */}
        <div
          aria-hidden
          className="absolute top-8 right-8 h-24 w-32 opacity-40 [background-image:radial-gradient(circle,#0E7A5F_1.6px,transparent_1.6px)] [background-size:14px_14px]"
        />

        <div className="relative z-10 flex h-full flex-col">
          {/* header */}
          <div className="shrink-0 px-10 pt-8 xl:px-14 xl:pt-10">
            <Link href="/" className="flex w-fit items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-[#0E7A5F] text-white shadow-[0_12px_24px_-10px_rgba(14,122,95,0.8)]">
                <Store className="size-6" />
              </span>
              <span>
                <span className="block text-[26px] leading-none font-extrabold tracking-tight text-neutral-900">
                  আমার <span className="text-[#0E7A5F]">দোকান</span>
                </span>
                <span className="mt-1 block text-[13px] font-semibold text-neutral-600">
                  স্মার্ট ব্যবসা, সহজ হিসাব।
                </span>
              </span>
            </Link>

            {/* headline + features */}
            <h2 className="mt-8 max-w-[560px] text-[36px] leading-[1.15] font-extrabold text-neutral-900 xl:mt-10 xl:text-[44px]">
              দোকানের পুরো ব্যবসা{" "}
              <span className="relative inline-block text-[#0E7A5F]">
                এক জায়গায়
                <svg aria-hidden viewBox="0 0 200 12" className="absolute -bottom-2 left-0 w-full" fill="none">
                  <path d="M3 9C60 3 140 3 197 8" stroke="#F5B921" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
            <ul className="mt-7 grid max-w-[560px] grid-cols-2 gap-x-8 gap-y-4 xl:mt-9">
              {FEATURES.map((f) => (
                <li key={f.label} className="flex items-center gap-3">
                  <span className={`flex size-10 shrink-0 items-center justify-center rounded-full shadow-sm ${f.color}`}>
                    <f.icon className="size-5" />
                  </span>
                  <span className="text-[16px] font-bold whitespace-nowrap text-neutral-800 xl:text-[17px]">
                    {f.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* artwork: centered in whatever space remains */}
          <div className="flex min-h-0 flex-1 items-center justify-center px-10 py-4 xl:px-14">
            <div className="relative h-full max-h-[520px] w-full">
              <Image
                src="/login-artwork-transparent.png"
                alt="দোকানদার ফোনে বিক্রি, খরচ, স্টক আর রিপোর্ট দেখছেন"
                fill
                priority
                sizes="45vw"
                className="object-contain object-center drop-shadow-[0_24px_36px_rgba(6,78,59,0.28)]"
              />
            </div>
          </div>

          {/* wave footer with tagline */}
          <div className="relative h-24 shrink-0 xl:h-28">
            <svg
              aria-hidden
              viewBox="0 0 800 160"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <path d="M0,90 C180,30 320,150 520,105 C650,76 740,60 800,80 L800,160 L0,160 Z" fill="#0E7A5F" opacity="0.25" />
              <path d="M0,115 C200,55 360,160 560,120 C680,96 760,90 800,105 L800,160 L0,160 Z" fill="#0B6350" />
            </svg>
            <p className="absolute bottom-11 left-10 z-10 -rotate-2 rounded-full bg-[#0B6350] px-5 py-2 text-[19px] font-extrabold text-white italic shadow-lg shadow-emerald-900/25 xl:bottom-12 xl:left-14 xl:text-[21px]">
              খাতা ছাড়াই দোকান চলছে! ✨
            </p>
          </div>
        </div>
      </div>

      {/* ---------- Right card side ---------- */}
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-4 py-8 sm:px-6 lg:min-h-0">
        <div
          aria-hidden
          className="absolute top-8 right-8 hidden h-24 w-32 opacity-30 [background-image:radial-gradient(circle,#0E7A5F_1.6px,transparent_1.6px)] [background-size:14px_14px] lg:block"
        />
        <div aria-hidden className="absolute -right-24 -bottom-24 hidden h-72 w-72 rounded-full bg-emerald-100/70 blur-3xl lg:block" />
        <div className="relative w-full max-w-[480px]">{children}</div>
      </div>
    </div>
  );
}
