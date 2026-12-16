import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  Boxes,
  Store,
  TrendingUp,
  Wallet,
} from "lucide-react";

/* Auth layout matching the reference composition, adapted to the
   Amar Dokan brand: illustrated left panel (logo, headline, feature
   list, shopkeeper artwork, wave footer) + white right side with a
   large rounded card. Artwork: public/Your Business in One Place.png
   (transparent version; upload pending). */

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
    <div className="grid min-h-screen bg-white lg:grid-cols-[55fr_45fr] [font-family:var(--font-hind-siliguri),var(--font-jakarta),ui-sans-serif,system-ui,sans-serif]">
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

        <div className="relative z-10 flex h-full flex-col px-10 pt-9 xl:px-14">
          {/* logo */}
          <Link href="/" className="flex items-center gap-3">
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
          <div className="mt-12 max-w-[46%] xl:mt-16">
            <h2 className="text-[40px] leading-[1.15] font-extrabold text-neutral-900 xl:text-[46px]">
              দোকানের পুরো ব্যবসা{" "}
              <span className="relative inline-block text-[#0E7A5F]">
                এক জায়গায়
                <svg aria-hidden viewBox="0 0 200 12" className="absolute -bottom-2 left-0 w-full" fill="none">
                  <path d="M3 9C60 3 140 3 197 8" stroke="#F5B921" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
            <ul className="mt-10 space-y-5">
              {FEATURES.map((f) => (
                <li key={f.label} className="flex items-center gap-3.5">
                  <span className={`flex size-10 shrink-0 items-center justify-center rounded-full shadow-sm ${f.color}`}>
                    <f.icon className="size-5" />
                  </span>
                  <span className="text-[17px] font-bold text-neutral-800">{f.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* shopkeeper artwork, vertically centered */}
        <div className="absolute top-1/2 right-0 z-[5] h-[62%] w-[68%] -translate-y-1/2">
          <Image
            src="/Your%20Business%20in%20One%20Place.png"
            alt="দোকানদার ফোনে বিক্রি, খরচ, স্টক আর রিপোর্ট দেখছেন"
            fill
            priority
            sizes="40vw"
            className="object-contain object-center drop-shadow-[0_24px_36px_rgba(6,78,59,0.28)]"
          />
        </div>

        {/* wave footer with tagline */}
        <svg
          aria-hidden
          viewBox="0 0 800 160"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 z-[6] h-32 w-full xl:h-36"
        >
          <path d="M0,90 C180,30 320,150 520,105 C650,76 740,60 800,80 L800,160 L0,160 Z" fill="#0E7A5F" opacity="0.25" />
          <path d="M0,115 C200,55 360,160 560,120 C680,96 760,90 800,105 L800,160 L0,160 Z" fill="#0B6350" />
        </svg>
        <p className="absolute bottom-10 left-10 z-10 -rotate-2 text-[19px] font-extrabold text-white italic xl:left-14 xl:text-[21px]">
          খাতা ছাড়াই দোকান চলছে! ✨
        </p>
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
