import {
  Check,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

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

export function Branding() {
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
