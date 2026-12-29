import { DashboardMock } from "./hero";
import {
  Check,
  LayoutDashboard,
} from "lucide-react";
import { SectionHeading } from "./shared";

export function DashboardPanel() {
  return (
    <section id="dashboard" className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <SectionHeading
        title="পরিষ্কার ও সহজ ড্যাশবোর্ড"
        sub="দোকান খুলেই আজকের বিক্রি, বাকি আর লো স্টক — সবচেয়ে দরকারি হিসাবগুলো সবার আগে চোখে পড়বে।"
      />

      <div data-reveal="zoom" className="relative mt-12 overflow-hidden rounded-[32px] bg-[#B8A9E8] p-7 sm:p-10">
        <div className="grid items-center gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/40 px-3 py-1 text-[11px] font-bold text-[#4B3A8F]">
              <LayoutDashboard className="size-3.5" /> ড্যাশবোর্ড
            </p>
            <h3 className="mt-4 text-[26px] leading-snug font-extrabold text-neutral-900 sm:text-3xl">
              সব হিসাব এক পর্দায়
            </h3>
            <ul className="mt-5 space-y-3.5 text-base font-semibold text-neutral-800">
              {[
                "আজকের বিক্রি আর গতকালের সাথে তুলনা",
                "মোট বাকি ও বাকি গ্রাহকের তালিকা",
                "লো স্টক পণ্যের সতর্ক তালিকা",
                "সপ্তাহের বিক্রি-খরচের গ্রাফ",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white text-[#6D5BB5]">
                    <Check className="size-3" />
                  </span>
                  {line}
                </li>
              ))}
            </ul>

            <div className="mt-7 inline-flex items-center gap-4 rounded-3xl bg-white px-5 py-4 shadow-sm">
              <span className="text-3xl font-extrabold tracking-tight text-neutral-900">
                ১টি
              </span>
              <span className="text-xs leading-snug font-medium text-neutral-500">
                পর্দাতেই দোকানের
                <br />
                পুরো দিনের হিসাব
              </span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <DashboardMock compact />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- app introduction ------------------------ */
