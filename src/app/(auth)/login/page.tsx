"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Eye, EyeOff, Lock, LogIn, Mail, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Quick-access demo logins for testing the owner / staff / platform
// admin experiences in one click. Always shown during the testing
// phase (including after deploy) at the owner's request — remove
// this section before the real production launch.
const QUICK_ACCESS_ACCOUNTS = [
  {
    key: "owner",
    label: "মালিক",
    email: "demo@amardokan.app",
    password: "demo1234",
    target: "/dashboard",
  },
  {
    key: "staff",
    label: "কর্মচারী",
    email: "staff@amardokan.app",
    password: "staff1234",
    target: "/dashboard",
  },
  {
    key: "admin",
    label: "Admin",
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
  const [remember, setRemember] = useState(true);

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
    <div>
      {/* mobile brand row (desktop gets the side panel) */}
      <Link href="/" className="mb-5 flex items-center justify-center gap-2.5 lg:hidden">
        <span className="flex size-10 items-center justify-center rounded-2xl bg-[#0E7A5F] text-white shadow-sm">
          <Store className="size-5" />
        </span>
        <span className="text-xl font-extrabold tracking-tight text-neutral-900">
          আমার <span className="text-[#0E7A5F]">দোকান</span>
        </span>
      </Link>

      <div className="rounded-[32px] border border-neutral-100 bg-white p-6 shadow-[0_32px_64px_-28px_rgba(6,78,59,0.35)] sm:p-9">
        <div className="text-center">
          <span className="mx-auto flex size-[72px] items-center justify-center rounded-full bg-[#E6F6EC] text-[#0E7A5F]">
            <Store className="size-9" />
          </span>
          <h1 className="mt-5 text-[32px] leading-tight font-extrabold text-neutral-900">
            আবার <span className="text-[#0E7A5F]">স্বাগতম!</span>
          </h1>
          <p className="mt-1.5 text-base font-medium text-neutral-600">
            আপনার আমার দোকান অ্যাকাউন্টে লগইন করুন
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          {error && (
            <p
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed font-semibold text-red-700"
            >
              {error}
            </p>
          )}
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-neutral-400" />
            <Input
              id="email"
              type="email"
              placeholder="ইমেইল"
              aria-label="ইমেইল"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
              className="h-[52px] rounded-2xl border-neutral-200 bg-white pr-4 pl-12 text-base shadow-sm focus-visible:border-[#0E7A5F] focus-visible:ring-[#0E7A5F]/25"
            />
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-neutral-400" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="পাসওয়ার্ড"
              aria-label="পাসওয়ার্ড"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              required
              className="h-[52px] rounded-2xl border-neutral-200 bg-white pr-12 pl-12 text-base shadow-sm focus-visible:border-[#0E7A5F] focus-visible:ring-[#0E7A5F]/25"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"}
              className="absolute top-1/2 right-2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-800"
            >
              {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="flex cursor-pointer items-center gap-2 text-[15px] font-semibold text-neutral-700">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="size-[18px] rounded accent-[#0E7A5F]"
              />
              মনে রাখুন
            </label>
            <Link
              href="/forgot-password"
              className="py-1 text-[15px] font-bold text-[#0E7A5F] underline-offset-4 hover:underline"
            >
              পাসওয়ার্ড ভুলে গেছেন?
            </Link>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="h-[54px] w-full rounded-full bg-[#0E7A5F] text-[17px] font-extrabold text-white shadow-[0_16px_32px_-12px_rgba(14,122,95,0.75)] transition hover:bg-[#0B6350]"
          >
            <LogIn className="size-5" />
            {loading && !quickLoading ? "ঢুকছে..." : "লগইন করুন"}
          </Button>
        </form>

        <div className="mt-7 flex items-center gap-4" aria-hidden>
          <span className="h-px flex-1 bg-neutral-200" />
          <span className="text-sm font-bold text-neutral-500">অথবা</span>
          <span className="h-px flex-1 bg-neutral-200" />
        </div>

        <div className="mt-5">
          <p className="mb-2.5 text-center text-[13px] font-bold text-neutral-500">
            Quick Access (Test)
          </p>
          <div className="grid grid-cols-3 gap-2">
            {QUICK_ACCESS_ACCOUNTS.map((account) => (
              <button
                key={account.key}
                type="button"
                onClick={() => handleQuickAccess(account)}
                disabled={loading}
                className="rounded-2xl border border-neutral-200 bg-white px-2 py-3 text-center shadow-sm transition hover:border-[#0E7A5F]/60 hover:bg-[#F2FAF4] disabled:opacity-60"
              >
                <span className="block text-sm font-extrabold text-neutral-900">
                  {quickLoading === account.key ? "ঢুকছে..." : account.label}
                </span>
                <span className="mt-1 block font-mono text-[10px] break-all text-neutral-500">
                  {account.email}
                </span>
                <span className="block font-mono text-[11px] text-neutral-500">
                  {account.password}
                </span>
              </button>
            ))}
          </div>
        </div>

        <p className="mt-7 text-center text-base font-medium text-neutral-600">
          নতুন দোকানদার?
          <Link
            href="/register"
            className="ml-1.5 font-extrabold text-[#0E7A5F] underline-offset-4 hover:underline"
          >
            ফ্রি অ্যাকাউন্ট খুলুন
          </Link>
        </p>
      </div>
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
