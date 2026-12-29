import {
  Smartphone,
  ShieldCheck,
  TrendingUp,
  Moon,
} from "lucide-react";
import { cn } from "@/lib/utils";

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

export function Benefits() {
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
