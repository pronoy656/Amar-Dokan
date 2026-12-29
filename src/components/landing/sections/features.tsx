import {
  Package,
  Wallet,
  ShoppingCart,
  Bell,
  BarChart3,
  ScanBarcode,
  Check,
  FileText,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./shared";

export function Different() {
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

export function PowerfulFeatures() {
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
