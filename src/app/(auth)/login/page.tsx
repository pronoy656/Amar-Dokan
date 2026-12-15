"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Crown, Eye, EyeOff, ShieldCheck, Store, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Quick-access demo logins for testing the owner / staff / platform
// admin experiences in one click. Always shown during the testing
// phase (including after deploy) at the owner's request — remove
// this section before the real production launch.
const QUICK_ACCESS_ACCOUNTS = [
  {
    key: "owner",
    label: "মালিক (Owner)",
    icon: Crown,
    tint: "bg-[#FEF3C7] text-[#B7791F]",
    email: "demo@amardokan.app",
    password: "demo1234",
    target: "/dashboard",
  },
  {
    key: "staff",
    label: "কর্মচারী (Staff)",
    icon: Users,
    tint: "bg-[#DCFCE7] text-[#15803D]",
    email: "staff@amardokan.app",
    password: "staff1234",
    target: "/dashboard",
  },
  {
    key: "admin",
    label: "Admin",
    icon: ShieldCheck,
    tint: "bg-[#EDE9FE] text-[#6D5BB5]",
    email: "admin@amardokan.app",
    password: "admin1234",
    target: "/platform-admin",
  },
] as const;

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [quickLoading, setQuickLoading] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  async function loginWithCredentials(
    userEmail: string,
    userPassword: string,
    target: string = callbackUrl
  ) {
    setError(null);
    setLoading(true);
    try {
      const result = await signIn("credentials", {
        email: userEmail,
        password: userPassword,
        redirect: false,
      });

      if (!result || result.error) {
        if (result?.code === "rate_limited") {
          setError(
            "অনেকবার চেষ্টা হয়েছে — কিছুক্ষণ (প্রায় ১৫ মিনিট) পরে আবার চেষ্টা করুন।"
          );
        } else if (
          result?.code === "server_error" ||
          result?.error === "Configuration"
        ) {
          // Configuration = server-side auth misconfiguration (e.g.
          // missing AUTH_SECRET on the deployment), not wrong
          // credentials — Auth.js returns it without a code, which
          // previously masqueraded as a missing demo account.
          setError(
            "Server-এ সমস্যা হচ্ছে — কিছুক্ষণ পরে আবার চেষ্টা করুন।"
          );
        } else {
          setError("ইমেইল বা পাসওয়ার্ড ঠিক হয়নি — আবার চেষ্টা করুন।");
        }
        return result?.code ?? result?.error ?? "invalid";
      }

      router.push(target);
      router.refresh();
      return "ok";
    } catch {
      setError("কিছু একটা সমস্যা হয়েছে — আবার চেষ্টা করুন।");
      return "invalid";
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await loginWithCredentials(email, password);
  }

  async function handleQuickAccess(
    account: (typeof QUICK_ACCESS_ACCOUNTS)[number]
  ) {
    setEmail(account.email);
    setPassword(account.password);
    setQuickLoading(account.key);
    const outcome = await loginWithCredentials(
      account.email,
      account.password,
      account.target
    );
    // Only plain credential failure suggests a missing seed; rate-limit
    // and server errors already set their own accurate message.
    if (outcome !== "ok" && outcome !== "rate_limited" && outcome !== "server_error" &&
      outcome !== "Configuration") {
      setError(
        "Quick login ব্যর্থ হয়েছে — demo account তৈরি হয়নি মনে হচ্ছে। Terminal-এ `npm run db:seed` চালিয়ে আবার চেষ্টা করুন।"
      );
    }
    setQuickLoading(null);
  }

  return (
    <div className="[font-family:var(--font-hind-siliguri),var(--font-jakarta),ui-sans-serif,system-ui,sans-serif]">
      {/* mobile brand row (desktop gets the side panel) */}
      <Link href="/" className="mb-6 flex items-center justify-center gap-2.5 lg:hidden">
        <span className="flex size-10 items-center justify-center rounded-2xl bg-neutral-900 text-white shadow-sm">
          <Store className="size-5" />
        </span>
        <span className="text-xl font-extrabold tracking-tight text-neutral-900">
          আমার দোকান
        </span>
      </Link>

      <div className="rounded-[28px] border border-[#E7DFC8] bg-white p-6 shadow-[0_28px_56px_-32px_rgba(60,50,20,0.45)] sm:p-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFCCB] px-3.5 py-1.5 text-[13px] font-extrabold text-[#44661F]">
            খাতা ছাড়াই দোকান চলছে!
          </span>
          <h1 className="mt-4 text-[28px] leading-tight font-extrabold text-neutral-900">
            আবার স্বাগতম 👋
          </h1>
          <p className="mt-1.5 text-base font-medium text-neutral-600">
            লগইন করে দোকানের হিসাব দেখুন — বিক্রি, বাকি আর স্টক এক জায়গায়।
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          {error && (
            <p
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed font-semibold text-red-700"
            >
              {error}
            </p>
          )}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-[15px] font-bold text-neutral-800">
              ইমেইল
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="you@shop.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
              className="h-12 rounded-2xl border-neutral-200 bg-[#FAF7F0] px-4 text-base focus-visible:border-[#0E7A5F] focus-visible:ring-[#0E7A5F]/25"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-[15px] font-bold text-neutral-800">
                পাসওয়ার্ড
              </Label>
              <Link
                href="/forgot-password"
                className="py-1 text-sm font-semibold text-[#0E7A5F] underline-offset-4 hover:underline"
              >
                পাসওয়ার্ড ভুলে গেছেন?
              </Link>
            </div>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
                className="h-12 rounded-2xl border-neutral-200 bg-[#FAF7F0] px-4 pr-12 text-base focus-visible:border-[#0E7A5F] focus-visible:ring-[#0E7A5F]/25"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"}
                className="absolute top-1/2 right-2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-neutral-500 transition hover:bg-white hover:text-neutral-800"
              >
                {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
              </button>
            </div>
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="h-12 w-full rounded-full bg-[#0E7A5F] text-base font-extrabold text-white shadow-[0_14px_30px_-12px_rgba(14,122,95,0.7)] transition hover:bg-[#0B6350]"
          >
            {loading && !quickLoading ? "ঢুকছে..." : "লগইন করুন"}
          </Button>
        </form>

        <div className="mt-7 space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-px flex-1 bg-neutral-200" />
            <span className="text-[13px] font-bold text-neutral-500">
              Quick Access (Test)
            </span>
            <span className="h-px flex-1 bg-neutral-200" />
          </div>
          <div className="grid grid-cols-1 gap-2.5">
            {QUICK_ACCESS_ACCOUNTS.map((account) => {
              const Icon = account.icon;
              return (
                <button
                  key={account.key}
                  type="button"
                  onClick={() => handleQuickAccess(account)}
                  disabled={loading}
                  className="flex w-full items-center gap-3 rounded-2xl border border-neutral-200 bg-[#FAF7F0] px-4 py-3.5 text-left transition hover:-translate-y-0.5 hover:border-[#0E7A5F]/40 hover:bg-white hover:shadow-[0_16px_32px_-20px_rgba(60,50,20,0.45)] disabled:opacity-60"
                >
                  <span className={`flex size-10 shrink-0 items-center justify-center rounded-2xl sm:size-11 ${account.tint}`}>
                    <Icon className="size-5.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-extrabold text-neutral-900">
                      {quickLoading === account.key ? "ঢুকছে..." : account.label}
                    </span>
                    <span className="block font-mono text-[11px] whitespace-nowrap text-neutral-500 sm:text-xs">
                      {account.email}
                    </span>
                    <span className="block font-mono text-xs text-neutral-500">
                      {account.password}
                    </span>
                  </span>
                  <span className="shrink-0 rounded-full bg-neutral-900 px-2.5 py-1.5 text-xs sm:px-3 font-extrabold text-white">
                    ঢুকুন
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-center text-[13px] font-medium text-neutral-500">
            এক click-এ demo account দিয়ে সরাসরি test করুন।
          </p>
        </div>
      </div>

      <p className="mt-6 text-center text-base font-medium text-neutral-600">
        নতুন দোকানদার?
        <Link
          href="/register"
          className="ml-1.5 font-extrabold text-[#0E7A5F] underline-offset-4 hover:underline"
        >
          ফ্রি অ্যাকাউন্ট খুলুন
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
