import Image from "next/image";
import Link from "next/link";
import { Store } from "lucide-react";

/* Auth side panel: Pronoy's own login artwork
   (public/Your Business in One Place.png) framed on a deep emerald field. */

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col overflow-hidden bg-[radial-gradient(120%_90%_at_85%_0%,#0B6B4F_0%,#065F46_38%,#04382B_72%,#032A20_100%)] p-12 text-white lg:flex [font-family:var(--font-hind-siliguri),var(--font-jakarta),ui-sans-serif,system-ui,sans-serif]">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.55] [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(75%_65%_at_50%_42%,black,transparent)]"
        />
        <span aria-hidden className="absolute top-[18%] left-1/2 size-[560px] -translate-x-1/2 rounded-full bg-emerald-300/10 blur-3xl" />

        <Link href="/" className="relative flex items-center gap-2.5 text-lg font-extrabold tracking-tight">
          <span className="flex size-9 items-center justify-center rounded-xl bg-white text-emerald-800 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.6)]">
            <Store className="size-[18px]" />
          </span>
          আমার দোকান
        </Link>

        <div className="relative mt-10 max-w-[460px]">
          <h1 className="text-[38px] leading-[1.22] font-extrabold tracking-tight">
            দোকানের পুরো হিসাব,
            <br />
            <span className="text-emerald-200">এক নজরে।</span>
          </h1>
          <p className="mt-3 max-w-[400px] text-[15px] leading-[1.8] font-medium text-emerald-50/75">
            বিক্রি, বাকি খাতা আর স্টক — খাতা-কলমের ঝামেলা ছাড়াই,
            প্রতিদিনের হিসাব থাকে হাতের মুঠোয়।
          </p>
        </div>

        <div className="relative mx-auto mt-9 w-full max-w-[520px]">
          <div className="overflow-hidden rounded-[1.75rem] border border-white/15 shadow-[0_50px_100px_-24px_rgba(0,0,0,0.75)]">
            <Image
              src="/Your%20Business%20in%20One%20Place.png"
              alt="দোকানদার ফোনে বিক্রি, খরচ, স্টক আর রিপোর্ট দেখছেন"
              width={1312}
              height={1199}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        <div className="relative mt-auto flex items-center justify-between pt-10">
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
