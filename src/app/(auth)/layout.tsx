import Link from "next/link";
import { Store, ArrowUpRight, Package, Wallet } from "lucide-react";

/* Premium auth side panel: a realistic phone mockup of the Amar Dokan
   dashboard on a deep emerald field. No illustration — the product itself
   is the visual. All figures shown are demo data. */

const bars = [38, 52, 44, 63, 57, 78, 92];

function PhoneMock() {
  return (
    <div className="relative w-[272px] -rotate-2 rounded-[2.6rem] border border-white/15 bg-neutral-950 p-[10px] shadow-[0_50px_100px_-24px_rgba(0,0,0,0.75)]">
      <div className="overflow-hidden rounded-[2.1rem] bg-[#FAF6EE]">
        {/* status bar */}
        <div className="flex items-center justify-between px-5 pt-3.5 text-[10px] font-semibold text-neutral-500">
          <span>৯:৪১</span>
          <span className="h-[18px] w-20 rounded-full bg-neutral-950" />
          <span className="flex items-center gap-1">
            <span className="flex items-end gap-[2px]">
              <i className="block h-[5px] w-[3px] rounded bg-neutral-400" />
              <i className="block h-[7px] w-[3px] rounded bg-neutral-400" />
              <i className="block h-[9px] w-[3px] rounded bg-neutral-400" />
            </span>
            <span className="ml-1 h-[10px] w-[20px] rounded-[3px] border border-neutral-300 p-[2px]">
              <i className="block h-full w-3/4 rounded-[1px] bg-emerald-600" />
            </span>
          </span>
        </div>

        <div className="px-5 pt-4 pb-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-medium text-neutral-500">আজকের বিক্রি</p>
              <p className="mt-0.5 text-[26px] leading-none font-extrabold tracking-tight text-neutral-900">
                ৳১২,৪৫০
              </p>
            </div>
            <span className="flex items-center gap-0.5 rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-bold text-emerald-700">
              <ArrowUpRight className="size-3" />
              ১২%
            </span>
          </div>
          <p className="mt-1.5 text-[11px] text-neutral-500">
            Demo General Store · <span className="font-semibold">ডেমো তথ্য</span>
          </p>

          {/* weekly sales chart */}
          <div className="mt-4 rounded-2xl bg-white p-3.5 shadow-[0_1px_0_rgba(0,0,0,0.04),0_10px_24px_-16px_rgba(6,78,59,0.35)]">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-neutral-800">সাপ্তাহিক বিক্রি</p>
              <p className="text-[10px] font-medium text-neutral-400">গত ৭ দিন</p>
            </div>
            <div className="mt-3 flex h-[72px] items-end gap-[7px]">
              {bars.map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-t-[5px] ${
                    i === bars.length - 1
                      ? "bg-emerald-600"
                      : "bg-emerald-600/20"
                  }`}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[9px] font-medium text-neutral-400">
              <span>শনি</span><span>রবি</span><span>সোম</span><span>মঙ্গল</span>
              <span>বুধ</span><span>বৃহ</span><span className="font-bold text-emerald-700">আজ</span>
            </div>
          </div>

          {/* due list */}
          <div className="mt-3 rounded-2xl bg-white p-3.5 shadow-[0_1px_0_rgba(0,0,0,0.04),0_10px_24px_-16px_rgba(6,78,59,0.35)]">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-neutral-800">বাকি খাতা</p>
              <p className="text-[10px] font-bold text-amber-600">মোট ৳৩,২৮০</p>
            </div>
            {[
              ["রহিম উদ্দিন", "৳১,২০০", "bg-violet-100 text-violet-700"],
              ["করিম শেখ", "৳৮৫০", "bg-sky-100 text-sky-700"],
              ["সালমা বেগম", "৳১,২৩০", "bg-rose-100 text-rose-700"],
            ].map(([name, amount, tone]) => (
              <div key={name} className="mt-2.5 flex items-center gap-2.5">
                <span className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${tone}`}>
                  {name[0]}
                </span>
                <span className="flex-1 text-[12px] font-semibold text-neutral-700">{name}</span>
                <span className="text-[12px] font-bold text-neutral-900">{amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col overflow-hidden bg-[radial-gradient(120%_90%_at_85%_0%,#0B6B4F_0%,#065F46_38%,#04382B_72%,#032A20_100%)] p-12 text-white lg:flex [font-family:var(--font-hind-siliguri),var(--font-jakarta),ui-sans-serif,system-ui,sans-serif]">
        {/* fine grid + glow, kept very subtle */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.55] [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(75%_65%_at_50%_42%,black,transparent)]"
        />
        <span aria-hidden className="absolute top-[16%] left-1/2 size-[560px] -translate-x-1/2 rounded-full bg-emerald-300/10 blur-3xl" />
        <span aria-hidden className="absolute top-[24%] left-1/2 size-[430px] -translate-x-1/2 rounded-full border border-white/[0.07]" />
        <span aria-hidden className="absolute top-[24%] left-1/2 size-[560px] -translate-x-1/2 -translate-y-[65px] rounded-full border border-white/[0.05]" />

        <Link href="/" className="relative flex items-center gap-2.5 text-lg font-extrabold tracking-tight">
          <span className="flex size-9 items-center justify-center rounded-xl bg-white text-emerald-800 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.6)]">
            <Store className="size-[18px]" />
          </span>
          আমার দোকান
        </Link>

        <div className="relative mt-12 max-w-[460px]">
          <h1 className="text-[40px] leading-[1.22] font-extrabold tracking-tight">
            দোকানের পুরো হিসাব,
            <br />
            <span className="text-emerald-200">এক নজরে।</span>
          </h1>
          <p className="mt-4 max-w-[400px] text-[15px] leading-[1.8] font-medium text-emerald-50/75">
            বিক্রি, বাকি খাতা আর স্টক — খাতা-কলমের ঝামেলা ছাড়াই,
            প্রতিদিনের হিসাব থাকে হাতের মুঠোয়।
          </p>
        </div>

        {/* phone + floating glass cards */}
        <div className="relative mx-auto mt-10">
          <PhoneMock />
          <div className="absolute top-16 -left-44 hidden xl:flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.08] py-3 pr-5 pl-3.5 shadow-[0_24px_48px_-20px_rgba(0,0,0,0.65)] backdrop-blur-md">
            <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-200">
              <Wallet className="size-[18px]" />
            </span>
            <span>
              <span className="block text-[11px] font-medium text-emerald-50/70">বাকি আদায় হয়েছে</span>
              <span className="block text-[15px] font-extrabold">৳২,৪০০ <span className="text-[11px] font-semibold text-emerald-50/60">ডেমো</span></span>
            </span>
          </div>
          <div className="absolute -right-48 bottom-10 hidden xl:flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.08] py-3 pr-5 pl-3.5 shadow-[0_24px_48px_-20px_rgba(0,0,0,0.65)] backdrop-blur-md">
            <span className="flex size-9 items-center justify-center rounded-xl bg-amber-300/20 text-amber-200">
              <Package className="size-[18px]" />
            </span>
            <span>
              <span className="block text-[11px] font-medium text-emerald-50/70">স্টক কমে এসেছে</span>
              <span className="block text-[15px] font-extrabold">চিনি · ৪ কেজি বাকি</span>
            </span>
          </div>
        </div>

        <div className="relative mt-auto flex items-center justify-between pt-12">
          <p className="text-[13px] font-medium text-emerald-50/60">
            বাংলাদেশের ছোট দোকানদারদের জন্য তৈরি।
          </p>
          <div className="flex items-center gap-2" aria-label="পেমেন্ট মাধ্যম: বিকাশ, নগদ, রকেট">
            <span className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 text-[12px] font-extrabold text-[#FF8FAB]">bKash</span>
            <span className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 text-[12px] font-extrabold text-[#FFB25E]">Nagad</span>
            <span className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 text-[12px] font-extrabold text-[#C4A8FF]">Rocket</span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center bg-[#FAF6EE] px-4 py-8 sm:p-6">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
