import {
  Nfc,
} from "lucide-react";
import { cn } from "@/lib/utils";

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

export function PaymentStrip() {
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
