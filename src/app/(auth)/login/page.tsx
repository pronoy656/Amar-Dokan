"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Quick-access demo logins for testing the owner / staff / platform
// admin experiences in one click. Always shown during the testing
// phase (including after deploy) at the owner's request — remove
// this section before the real production launch.
const QUICK_ACCESS_ACCOUNTS = [
  {
    key: "owner",
    label: "মালিক (Owner)",
    email: "demo@amardokan.app",
    password: "demo1234",
    target: "/dashboard",
  },
  {
    key: "staff",
    label: "কর্মচারী (Staff)",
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
          setError("Invalid email or password.");
        }
        return result?.code ?? result?.error ?? "invalid";
      }

      router.push(target);
      router.refresh();
      return "ok";
    } catch {
      setError("Something went wrong. Please try again.");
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
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Welcome back</CardTitle>
        <CardDescription>
          Sign in to manage your shop, sales and invoices.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <p
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              {error}
            </p>
          )}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@shop.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link
                href="/forgot-password"
                className="text-sm text-muted-foreground underline-offset-4 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              required
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>
        <div className="mt-6 space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs font-medium text-muted-foreground">
              Quick Access (Test)
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {QUICK_ACCESS_ACCOUNTS.map((account) => (
              <Button
                key={account.key}
                type="button"
                variant="outline"
                className="h-auto w-full flex-col items-start gap-1 px-3 py-3 text-left whitespace-normal"
                onClick={() => handleQuickAccess(account)}
                disabled={loading}
              >
                <span className="text-sm font-medium">
                  {quickLoading === account.key
                    ? "ঢুকছে..."
                    : account.label}
                </span>
                <span className="font-mono text-[11px] leading-tight break-all text-muted-foreground">
                  {account.email}
                </span>
                <span className="font-mono text-[11px] leading-tight text-muted-foreground">
                  {account.password}
                </span>
              </Button>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground">
            এক click-এ demo account দিয়ে সরাসরি test করুন।
          </p>
        </div>
      </CardContent>
      <CardFooter className="justify-center text-sm text-muted-foreground">
        New to Amar Dokan?
        <Link
          href="/register"
          className="ml-1 font-medium text-foreground underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </CardFooter>
    </Card>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
