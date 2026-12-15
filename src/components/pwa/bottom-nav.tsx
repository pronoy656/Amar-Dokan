"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Ellipsis,
  FileText,
  Wallet,
  ChartColumnIncreasing,
  ShieldCheck,
  CreditCard,
  ExternalLink,
  LogOut,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

/** True when the app runs installed (standalone PWA) instead of a browser tab. */
export function useIsStandalone() {
  const [standalone, setStandalone] = useState(false);
  useEffect(() => {
    const check = () =>
      setStandalone(
        window.matchMedia("(display-mode: standalone)").matches ||
          // iOS Safari
          (window.navigator as Navigator & { standalone?: boolean })
            .standalone === true
      );
    check();
    const mq = window.matchMedia("(display-mode: standalone)");
    mq.addEventListener("change", check);
    return () => mq.removeEventListener("change", check);
  }, []);
  return standalone;
}

const tabs = [
  { href: "/dashboard", label: "হোম", icon: LayoutDashboard },
  { href: "/products", label: "পণ্য", icon: Package },
  { href: "/sales", label: "বিক্রি", icon: ShoppingCart, center: true },
  { href: "/customers", label: "বাকি", icon: Users },
];

const moreLinks: {
  href: string;
  label: string;
  icon: typeof FileText;
  ownerOnly?: boolean;
}[] = [
  { href: "/invoices", label: "Invoices", icon: FileText },
  { href: "/expenses", label: "Expenses", icon: Wallet },
  { href: "/reports", label: "Reports", icon: ChartColumnIncreasing },
  {
    href: "/admin",
    label: "Owner Panel (মালিকের প্যানেল)",
    icon: ShieldCheck,
    ownerOnly: true,
  },
  {
    href: "/billing",
    label: "Billing & Plan",
    icon: CreditCard,
    ownerOnly: true,
  },
  { href: "/portal", label: "Customer Portal", icon: ExternalLink },
];

export default function BottomNav({
  isOwner = true,
}: {
  /** Staff never see owner-only links (Owner Panel, Billing) here. */
  isOwner?: boolean;
}) {
  const visibleMoreLinks = isOwner
    ? moreLinks
    : moreLinks.filter((link) => !link.ownerOnly);
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      {/* More sheet */}
      {moreOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={() => setMoreOpen(false)}
          aria-hidden="true"
        />
      )}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-[70] transition-transform duration-300 lg:hidden",
          moreOpen ? "translate-y-0" : "translate-y-full"
        )}
      >
        <div className="rounded-t-3xl bg-white px-5 pt-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-2xl">
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-gray-200" />
          <div className="flex items-center justify-between">
            <p className="text-base font-bold text-gray-900">আরও</p>
            <button
              type="button"
              onClick={() => setMoreOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-3 space-y-1">
            {visibleMoreLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMoreOpen(false)}
                  className="flex items-center gap-3 rounded-2xl px-3 py-3.5 text-[15px] font-semibold text-gray-800 active:bg-gray-100"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="flex w-full items-center gap-3 rounded-2xl px-3 py-3.5 text-[15px] font-semibold text-rose-600 active:bg-rose-50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                <LogOut className="h-5 w-5" />
              </span>
              Sign out
            </button>
          </div>
        </div>
      </div>

      {/* Bottom tab bar — the app's main navigation on phones */}
      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200/80 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
        <div className="grid grid-cols-5 items-end px-2 pt-1.5 pb-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = isActive(tab.href);
            if (tab.center) {
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  aria-label="New sale"
                  className="flex flex-col items-center"
                >
                  <span className="flex h-14 w-14 -translate-y-4 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/40 ring-4 ring-white active:scale-95">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span
                    className={cn(
                      "-mt-3 text-[11px] font-bold",
                      active ? "text-emerald-700" : "text-gray-500"
                    )}
                  >
                    {tab.label}
                  </span>
                </Link>
              );
            }
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="flex flex-col items-center gap-1 py-1"
              >
                <Icon
                  className={cn(
                    "h-6 w-6",
                    active ? "text-emerald-700" : "text-gray-400"
                  )}
                />
                <span
                  className={cn(
                    "text-[11px] font-bold",
                    active ? "text-emerald-700" : "text-gray-500"
                  )}
                >
                  {tab.label}
                </span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            className="flex flex-col items-center gap-1 py-1"
            aria-label="More options"
          >
            <Ellipsis className="h-6 w-6 text-gray-400" />
            <span className="text-[11px] font-bold text-gray-500">আরও</span>
          </button>
        </div>
      </nav>
    </>
  );
}
