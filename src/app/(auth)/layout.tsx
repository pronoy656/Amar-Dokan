import Link from "next/link";
import { Store, Check, TrendingUp } from "lucide-react";

/* friendly Bangladeshi shopkeeper in a panjabi, holding up his phone
   (same mascot as the landing branding section) */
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

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-[linear-gradient(160deg,#0E7A5F_0%,#065F46_55%,#064E3B_100%)] p-10 text-white lg:flex [font-family:var(--font-hind-siliguri),var(--font-jakarta),ui-sans-serif,system-ui,sans-serif]">
        {/* shop awning stripes */}
        <div aria-hidden className="absolute inset-x-0 top-0 flex h-4">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} className={`flex-1 ${i % 2 ? "bg-[#F6D34A]" : "bg-[#FAF6EE]"}`} />
          ))}
        </div>
        <span aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-[#F6D34A]/20 blur-2xl" />
        <span aria-hidden className="absolute -bottom-28 -left-20 size-80 rounded-full bg-[#A8E063]/20 blur-2xl" />
        <Link href="/" className="relative mt-2 flex items-center gap-2.5 text-xl font-extrabold tracking-tight">
          <span className="flex size-10 items-center justify-center rounded-2xl bg-[#F6D34A] text-neutral-900">
            <Store className="size-5" />
          </span>
          আমার দোকান
        </Link>

        {/* mascot scene: shopkeeper in front of his shop shelves */}
        <div className="relative mx-auto w-full max-w-[440px]">
          {/* shelves with products behind him */}
          <svg viewBox="0 0 440 300" aria-hidden className="absolute inset-x-0 top-6 w-full opacity-90">
            <rect x="10" y="86" width="420" height="10" rx="5" fill="#064E3B" />
            <rect x="10" y="176" width="420" height="10" rx="5" fill="#064E3B" />
            {/* jars and boxes, top shelf */}
            <rect x="34" y="44" width="34" height="42" rx="8" fill="#F6D34A" />
            <rect x="40" y="34" width="22" height="12" rx="4" fill="#B7791F" />
            <rect x="82" y="52" width="28" height="34" rx="6" fill="#F9A8B8" />
            <rect x="124" y="40" width="36" height="46" rx="8" fill="#A8E063" />
            <rect x="132" y="30" width="20" height="12" rx="4" fill="#44661F" />
            <rect x="292" y="46" width="32" height="40" rx="8" fill="#B8A9E8" />
            <rect x="338" y="54" width="26" height="32" rx="6" fill="#FDE68A" />
            <rect x="378" y="42" width="34" height="44" rx="8" fill="#7DD3FC" />
            {/* bottom shelf */}
            <rect x="30" y="140" width="30" height="36" rx="7" fill="#A8E063" />
            <rect x="74" y="132" width="36" height="44" rx="8" fill="#F6D34A" />
            <rect x="82" y="122" width="20" height="12" rx="4" fill="#B7791F" />
            <rect x="330" y="138" width="32" height="38" rx="7" fill="#F9A8B8" />
            <rect x="376" y="130" width="34" height="46" rx="8" fill="#FDE68A" />
          </svg>
          <span aria-hidden className="absolute top-10 left-1/2 size-[320px] -translate-x-1/2 rounded-full bg-[#FDE68A]/25" />
          <span aria-hidden className="absolute top-10 left-1/2 size-[320px] -translate-x-1/2 rounded-full border-2 border-dashed border-[#F6D34A]/50" />
          <div className="motion-safe:animate-float relative">
            <ShopkeeperMascot className="mx-auto h-[360px] w-auto drop-shadow-[0_24px_32px_rgba(0,0,0,0.35)]" />
          </div>
          {/* speech bubble */}
          <div className="absolute top-0 left-0 -rotate-3 rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5)]">
            <p className="text-base font-extrabold whitespace-nowrap text-neutral-900">
              খাতা ছাড়াই দোকান চলছে!
            </p>
          </div>
          {/* niche chips: what the app does, at a glance */}
          <div className="motion-safe:animate-float-slow absolute top-40 -right-1 flex items-center gap-2 rounded-full bg-white py-1.5 pr-4 pl-1.5 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5)]">
            <span className="flex size-7 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D]">
              <Check className="size-4" />
            </span>
            <span className="text-sm font-extrabold whitespace-nowrap text-neutral-800">
              বাকি হিসাব মিলেছে
            </span>
          </div>
          <div className="motion-safe:animate-float absolute bottom-14 -left-1 flex items-center gap-2 rounded-full bg-neutral-900 py-1.5 pr-4 pl-1.5 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.55)]">
            <span className="flex size-7 items-center justify-center rounded-full bg-[#F6D34A] text-neutral-900">
              <TrendingUp className="size-4" />
            </span>
            <span className="text-sm font-extrabold whitespace-nowrap text-white">
              আজকের বিক্রি ৳১২,৪৫০
            </span>
          </div>
        </div>

        <div className="relative text-center">
          <h1 className="text-[34px] leading-snug font-extrabold">
            ছোট দোকানের হিসাব,
            <br />
            এখন ফোনেই।
          </h1>
          <p className="mx-auto mt-3 max-w-md text-base leading-[1.75] font-medium text-emerald-50/90">
            বিক্রি, বাকি খাতা আর স্টক — সারাদিনের হিসাব এক অ্যাপেই,
            খাতা হারানোর ভয় ছাড়াই।
          </p>
          <p className="mt-5 text-sm font-medium text-emerald-50/70">
            বাংলাদেশের ছোট দোকানদারদের জন্য তৈরি।
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center bg-[#FAF6EE] px-4 py-8 sm:p-6">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
