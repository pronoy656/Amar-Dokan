import Link from "next/link";
import { Store, Package, FileText, BarChart3 } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-[linear-gradient(150deg,#0E7A5F_0%,#065F46_55%,#064E3B_100%)] p-10 text-white lg:flex [font-family:var(--font-hind-siliguri),var(--font-jakarta),ui-sans-serif,system-ui,sans-serif]">
        <span aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-[#F6D34A]/20 blur-2xl" />
        <span aria-hidden className="absolute -bottom-28 -left-20 size-80 rounded-full bg-[#A8E063]/20 blur-2xl" />
        <Link href="/" className="relative flex items-center gap-2.5 text-xl font-extrabold tracking-tight">
          <span className="flex size-10 items-center justify-center rounded-2xl bg-[#F6D34A] text-neutral-900">
            <Store className="size-5" />
          </span>
          আমার দোকান
        </Link>
        <div className="relative space-y-6">
          <h1 className="text-4xl font-bold leading-tight">
            আপনার দোকানের হিসাব,
            <br />
            এখন এক জায়গায়।
          </h1>
          <ul className="space-y-4 text-base font-medium text-emerald-50/90">
            <li className="flex items-center gap-3">
              <Package className="h-5 w-5 shrink-0" />
              পণ্য, স্টক আর লো-স্টক সতর্কতা
            </li>
            <li className="flex items-center gap-3">
              <FileText className="h-5 w-5 shrink-0" />
              ইনভয়েস, PDF আর বাকির হিসাব
            </li>
            <li className="flex items-center gap-3">
              <BarChart3 className="h-5 w-5 shrink-0" />
              প্রতিদিনের বিক্রির রিপোর্ট আর গ্রাফ
            </li>
          </ul>
        </div>
        <p className="relative text-sm font-medium text-emerald-50/70">
          বাংলাদেশের ছোট দোকানদারদের জন্য তৈরি।
        </p>
      </div>
      <div className="flex items-center justify-center bg-[#FAF6EE] px-4 py-8 sm:p-6">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
