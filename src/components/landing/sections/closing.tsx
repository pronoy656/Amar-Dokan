import {
  Check,
  ArrowRight,
  Mail,
  MessageCircleQuestion,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";
import { StoryVideo } from "@/components/landing/video-modal";
import { FaqItem } from "@/components/landing/faq-item";
import { handwriting, SectionHeading } from "./shared";

export function StorySection() {
  return (
    <section id="story" className="mx-auto w-full max-w-6xl scroll-mt-24 px-5 pb-16 sm:px-8 sm:pb-24">
      <SectionHeading
        title="একজন দোকানদারের গল্প"
        sub="খাতায় হিসাবের গরমিল থেকে ফোনেই সব হিসাব — ছোট্ট গল্পে দেখুন আমার দোকান কীভাবে কাজ করে।"
      />
      <div data-reveal="zoom" className="mx-auto mt-10 max-w-4xl sm:mt-12">
        <StoryVideo />
      </div>
    </section>
  );
}

/* ----------------------------- pricing ----------------------------- */

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <SectionHeading
        title="সহজ ও পরিষ্কার দাম"
        sub="মূল হিসাব সবসময় বিনামূল্যে। বাড়তি সুবিধা চাইলে Pro নিন — কোনো লুকানো খরচ নেই।"
      />

      <div className="mx-auto mt-12 grid max-w-3xl sm:mt-14 items-stretch gap-5 sm:grid-cols-2">
        <article data-reveal="left" className="flex flex-col rounded-[28px] border border-neutral-200/70 bg-white p-6 shadow-[0_16px_40px sm:p-7_-24px_rgba(60,50,20,0.25)]">
          <h3 className="text-lg font-bold text-neutral-900">Free</h3>
          <p className="mt-2 text-4xl font-extrabold tracking-tight text-neutral-900">
            ৳০
            <span className="text-sm font-medium text-neutral-400"> / মাস</span>
          </p>
          <ul className="mt-6 mb-7 space-y-3 text-[15px] font-medium text-neutral-600">
            {[
              "পণ্য ও স্টক হিসাব",
              "বিক্রি (POS) ও ইনভয়েস",
              "বাকি খাতা ও গ্রাহক হিসাব",
              "খরচ ও ড্যাশবোর্ড রিপোর্ট",
            ].map((line) => (
              <li key={line} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-[#5B8A2E]" />
                {line}
              </li>
            ))}
          </ul>
          <Link
            href="/register"
            className="mt-auto block rounded-full border border-neutral-300 py-3.5 text-center text-base font-bold text-neutral-800 transition hover:bg-[#FAF7F0]"
          >
            ফ্রি শুরু করুন
          </Link>
        </article>

        <div data-reveal="right" data-reveal-delay={140} className="relative shadow-[0_24px_50px_-24px_rgba(0,0,0,0.55)]">
          <span className="absolute top-0 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B8E986] px-4 py-1.5 text-[13px] font-extrabold whitespace-nowrap text-neutral-900 shadow-[0_8px_20px_-8px_rgba(120,180,60,0.9)] ring-4 ring-[#FAF6EE]">
            সবচেয়ে কাজের
          </span>
          <div className="pro-neon relative h-full overflow-hidden rounded-[28px] bg-neutral-900 p-[2.5px]">
          <article className="relative flex h-full flex-col overflow-hidden rounded-[26px] bg-neutral-900 p-6 pt-9 sm:p-7 sm:pt-9 text-white">
          <h3 className="text-lg font-bold">Pro</h3>
          <p className="mt-2 text-4xl font-extrabold tracking-tight">
            ৳৪৯৯
            <span className="text-sm font-medium text-neutral-400"> / মাস</span>
          </p>
          <ul className="mt-6 mb-7 space-y-3 text-[15px] font-medium text-neutral-200">
            {[
              "Free-এর সব ফিচার",
              "বাকি আদায়ের SMS রিমাইন্ডার + পেমেন্ট লিংক",
              "রাতে দিনের রিপোর্ট ইমেইলে",
              "আগে আগে নতুন ফিচার",
            ].map((line) => (
              <li key={line} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-[#B8E986]" />
                {line}
              </li>
            ))}
          </ul>
          <Link
            href="/register"
            className="mt-auto block rounded-full bg-[#F5D76E] py-3.5 text-center text-base font-bold text-neutral-900 transition hover:bg-[#f0cd4e]"
          >
            Pro দিয়ে শুরু করুন
          </Link>
          </article>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- FAQ ------------------------------- */

const faqs = [
  {
    tag: "শুরু করা",
    tint: "bg-[#FEF3C7]",
    openTint: "bg-[#FFF8E1] border-[#F6D34A]/50",
    question: "আমার দোকান ব্যবহার করতে কি কম্পিউটার লাগবে?",
    answer:
      "না, কম্পিউটার লাগবে না। মোবাইল, ট্যাবলেট বা কম্পিউটার — যেকোনো ডিভাইসের ব্রাউজার থেকেই চলবে। চাইলে ফোনের হোম স্ক্রিনে অ্যাপের মতো করে বসিয়েও নিতে পারবেন, আলাদা ইনস্টলের ঝামেলা নেই।",
  },
  {
    tag: "দাম",
    tint: "bg-[#ECFCCB]",
    openTint: "bg-[#F7FEE7] border-[#A8E063]/50",
    question: "ব্যবহার করতে কি টাকা লাগবে?",
    answer:
      "মূল হিসাব — পণ্য, বিক্রি, বাকি, ইনভয়েস — সবসময় বিনামূল্যে। Pro plan মাসে ৳৪৯৯, তাতে বাকি আদায়ের SMS রিমাইন্ডার আর রাতের রিপোর্টের মতো বাড়তি সুবিধা পাবেন।",
  },
  {
    tag: "বাকি খাতা",
    tint: "bg-[#EDE9FE]",
    openTint: "bg-[#F5F3FF] border-[#C4B5FD]/60",
    question: "বাকির হিসাব কীভাবে রাখব?",
    answer:
      "গ্রাহকের নাম ও মোবাইল নম্বর যোগ করে রাখুন। বিক্রির সময় 'বাকি' বেছে নিলেই সেই গ্রাহকের নামে বাকি জমা হবে। টাকা পেলে এক ক্লিকেই হিসাব আপডেট, আর Pro থাকলে গ্রাহককে SMS রিমাইন্ডারও পাঠাতে পারবেন।",
  },
  {
    tag: "নিরাপত্তা",
    tint: "bg-[#FEF3C7]",
    openTint: "bg-[#FFF8E1] border-[#F6D34A]/50",
    question: "আমার দোকানের তথ্য কি নিরাপদ থাকবে?",
    answer:
      "হ্যাঁ। প্রতিটা দোকানের হিসাব আলাদা থাকে — আপনার তথ্য শুধু আপনিই দেখতে পারবেন, অন্য কোনো দোকানদার দেখতে পাবে না। পাসওয়ার্ড এনক্রিপ্ট করে সংরক্ষণ করা হয়।",
  },
  {
    tag: "কর্মচারী",
    tint: "bg-[#ECFCCB]",
    openTint: "bg-[#F7FEE7] border-[#A8E063]/50",
    question: "কর্মচারীকে কি আলাদা লগইন দেওয়া যাবে?",
    answer:
      "যাবে। মালিক কর্মচারীকে ইমেইলে আমন্ত্রণ পাঠাতে পারবেন। কর্মচারী বিক্রি ও হিসাবের কাজ করতে পারবে, কিন্তু বিলিং বা অ্যাডমিন অংশে ঢুকতে পারবে না — সেটা শুধু মালিকের জন্য।",
  },
];

export function Faq() {
  return (
    <section id="faq" className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDE9FE] px-3.5 py-1.5 text-xs font-bold text-neutral-800">
            <MessageCircleQuestion className="size-3.5" />
            জিজ্ঞাসা ও উত্তর
          </span>
          <h2 className="mt-5 text-3xl leading-snug font-extrabold text-neutral-900 sm:text-4xl">
            সাধারণ
            <br />
            জিজ্ঞাসা
          </h2>
          <p className="mt-3 max-w-sm text-base leading-[1.75] font-medium text-neutral-600">
            দোকানদাররা যেসব প্রশ্ন সবচেয়ে বেশি করেন, সেগুলোর উত্তর এখানে।
          </p>

          <div data-reveal="left" className="relative mt-10 max-w-sm rounded-[24px] border border-neutral-200/70 bg-white p-6 pt-9 shadow-[0_16px_40px_-24px_rgba(60,50,20,0.35)]">
            <p
              className={cn(
                handwriting,
                "absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F6D34A] px-4 py-1.5 text-[15px] font-bold whitespace-nowrap text-neutral-900 shadow-[0_8px_20px_-8px_rgba(214,178,40,0.9)] ring-4 ring-[#FAF6EE]",
              )}
            >
              আমরা আছি পাশে!
            </p>
            <span className="flex size-11 items-center justify-center rounded-2xl bg-[#F6D34A]">
              <Mail className="size-5 text-neutral-900" />
            </span>
            <h3 className="mt-4 text-lg font-extrabold text-neutral-900">
              আরও প্রশ্ন আছে?
            </h3>
            <p className="mt-2 text-base leading-[1.75] font-medium text-neutral-600">
              মেইল করুন, উত্তর দেবো। অথবা ফ্রি অ্যাকাউন্ট খুলে সরাসরি ব্যবহার
              করে দেখুন।
            </p>
            <a
              href="mailto:hello@amardokan.app"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-6 py-3 text-base font-bold text-white transition hover:bg-neutral-700"
            >
              মেইল করুন
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>

        <div className="space-y-3.5 lg:col-span-3">
          {faqs.map((faq, i) => (
            <FaqItem
              key={faq.question}
              tag={faq.tag}
              tint={faq.tint}
              openTint={faq.openTint}
              question={faq.question}
              answer={faq.answer}
              revealDelay={i * 70}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- CTA ------------------------------- */

export function Cta() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div data-reveal="zoom" className="relative overflow-hidden rounded-[32px] bg-[#F7DC6F] p-6 sm:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p
              className={cn(
                handwriting,
                "-rotate-2 text-sm text-neutral-700",
              )}
            >
              আজই শুরু করুন!
            </p>
            <h2 className="mt-3 text-3xl leading-snug font-extrabold text-neutral-900 sm:text-4xl">
              আজই আপনার দোকান
              <br />
              ডিজিটাল করুন
            </h2>
            <p className="mt-3 max-w-md text-base leading-[1.75] font-medium text-neutral-700">
              খাতার হিসাবের ঝামেলা শেষ। ফ্রি অ্যাকাউন্ট খুলে আজকের বিক্রি
              থেকেই হিসাব রাখা শুরু করুন।
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/register"
                className="rounded-full bg-neutral-900 px-7 py-3.5 text-center text-base font-bold text-white transition hover:bg-neutral-700 sm:py-3 sm:text-sm"
              >
                ফ্রি শুরু করুন
              </Link>
              <Link
                href="/login"
                className="rounded-full bg-white px-7 py-3.5 text-center text-base font-bold text-neutral-900 transition hover:bg-neutral-50 sm:py-3 sm:text-sm"
              >
                লগইন করুন
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              ["আজকের বিক্রি", "৳১২,৪৫০", "bg-white"],
              ["বাকি আদায়", "৮৪%", "bg-white"],
              ["মোট পণ্য", "৩২৮টি", "bg-white"],
              ["লো স্টক", "৫টি", "bg-white"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="text-[11px] font-medium text-neutral-500">
                  {label}
                </p>
                <p className="mt-1 text-2xl font-extrabold tracking-tight text-neutral-900">
                  {value}
                </p>
              </div>
            ))}
            <p className="col-span-2 text-right text-[10px] text-neutral-600">
              উদাহরণ হিসাব
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ footer ------------------------------ */

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#065F46] to-[#064E3B] text-emerald-50/85">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-12 sm:px-8 sm:py-14 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2">
            <Logo className="size-9 shrink-0" />
            <span className="text-lg font-extrabold tracking-tight text-white">
              আমার দোকান
            </span>
          </div>
          <p className="mt-4 max-w-xs text-[15px] leading-[1.75] text-emerald-50/70">
            বাংলাদেশের ছোট দোকানের জন্য সহজ হিসাবের সফটওয়্যার — স্টক, বিক্রি,
            বাকি আর ইনভয়েস এক জায়গায়।
          </p>
        </div>

        <nav>
          <h3 className="text-sm font-bold text-white">দ্রুত লিংক</h3>
          <ul className="mt-4 space-y-1 text-[15px] font-medium [&_a]:inline-block [&_a]:py-1.5">
            <li>
              <a href="#features" className="transition hover:text-[#F6D34A]">
                ফিচার
              </a>
            </li>
            <li>
              <a href="#dashboard" className="transition hover:text-[#F6D34A]">
                ড্যাশবোর্ড
              </a>
            </li>
            <li>
              <a href="#pricing" className="transition hover:text-[#F6D34A]">
                দাম
              </a>
            </li>
            <li>
              <a href="#faq" className="transition hover:text-[#F6D34A]">
                সাধারণ জিজ্ঞাসা
              </a>
            </li>
          </ul>
        </nav>

        <nav>
          <h3 className="text-sm font-bold text-white">অ্যাকাউন্ট</h3>
          <ul className="mt-4 space-y-1 text-[15px] font-medium [&_a]:inline-block [&_a]:py-1.5">
            <li>
              <Link href="/register" className="transition hover:text-[#F6D34A]">
                ফ্রি অ্যাকাউন্ট খুলুন
              </Link>
            </li>
            <li>
              <Link href="/login" className="transition hover:text-[#F6D34A]">
                লগইন
              </Link>
            </li>
            <li>
              <Link href="/portal" className="transition hover:text-[#F6D34A]">
                গ্রাহক পোর্টাল
              </Link>
            </li>
          </ul>
        </nav>

        <div className="col-span-2 md:col-span-1">
          <h3 className="text-sm font-bold text-white">খবর পেতে চান?</h3>
          <p className="mt-4 text-[15px] leading-[1.75] text-emerald-50/70">
            নতুন ফিচারের খবর ইমেইলে পেতে চাইলে আমাদের লিখুন।
          </p>
          <a
            href="mailto:hello@amardokan.app?subject=Amar%20Dokan%20updates"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#B8A9E8] px-5 py-2.5 text-sm font-bold text-neutral-900 transition hover:bg-[#a894e0]"
          >
            ইমেইল করুন
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-5 text-xs text-emerald-50/60 sm:px-8">
          <p>© Amar Dokan — সর্বস্বত্ব সংরক্ষিত</p>
          <p>বাংলাদেশের দোকানদারদের জন্য ভালোবাসা দিয়ে তৈরি</p>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------- page ------------------------------- */
