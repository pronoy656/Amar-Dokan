import {
  Printer,
  ShieldCheck,
  Check,
  Download,
  Moon,
  Lock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./shared";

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

export function Integrations() {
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
