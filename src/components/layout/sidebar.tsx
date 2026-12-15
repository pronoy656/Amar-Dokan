"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  FileText,
  Users,
  Wallet,
  ChartColumnIncreasing,
  ShieldCheck,
  Store,
  CreditCard,
  Menu,
  X,
  LogOut,
  Plus,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { isOwner, type Role } from "@/lib/roles";
import { Button } from "@/components/ui/button";
import BottomNav, { useIsStandalone } from "@/components/pwa/bottom-nav";

type NavSection = {
  title: string;
  /** Owner-only sections are hidden from staff navigation entirely. */
  ownerOnly?: boolean;
  items: { href: string; label: string; icon: typeof LayoutDashboard }[];
};

const navSections: NavSection[] = [
  {
    title: "Overview",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "Store & POS",
    items: [
      { href: "/sales", label: "New Sale (POS)", icon: ShoppingCart },
      { href: "/products", label: "Products", icon: Package },
      { href: "/invoices", label: "Invoices", icon: FileText },
    ],
  },
  {
    title: "Accounts",
    items: [
      { href: "/customers", label: "Customers (বাকি)", icon: Users },
      { href: "/expenses", label: "Expenses", icon: Wallet },
      { href: "/reports", label: "Reports", icon: ChartColumnIncreasing },
    ],
  },
  {
    title: "Owner · মালিক",
    ownerOnly: true,
    items: [
      { href: "/admin", label: "Owner Panel (মালিকের প্যানেল)", icon: ShieldCheck },
      { href: "/billing", label: "Billing & Plan", icon: CreditCard },
      { href: "/portal", label: "Customer Portal", icon: ExternalLink },
    ],
  },
];

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": {
    title: "Dashboard Overview",
    subtitle: "Daily sales, stock health and customer dues at a glance",
  },
  "/sales": {
    title: "Point of Sale",
    subtitle: "Create quick bills and update inventory automatically",
  },
  "/products": {
    title: "Product Catalog",
    subtitle: "Manage pricing, stock counts and low-stock alerts",
  },
  "/invoices": {
    title: "Invoices & Billing",
    subtitle: "Track paid, partial and due customer invoices",
  },
  "/customers": {
    title: "Customers & বাকি",
    subtitle: "Monitor customer profiles and outstanding dues",
  },
  "/expenses": {
    title: "Shop Expenses",
    subtitle: "Record rent, utility bills and daily operating costs",
  },
  "/reports": {
    title: "Reports & Export",
    subtitle: "Sales, expenses, net and top products for any date range",
  },
  "/admin": {
    title: "Owner Panel · মালিকের প্যানেল",
    subtitle: "দোকানের হিসাব, কর্মচারী আমন্ত্রণ (staff invite) আর সেটিংস",
  },
  "/platform-admin": {
    title: "Platform Admin",
    subtitle: "সব দোকান, দোকানদার আর user — পুরো প্ল্যাটফর্মের অবস্থা",
  },
};

export function DashboardShell({
  accountSlot,
  userRole = "OWNER",
  showPlatformAdmin = false,
  children,
}: {
  accountSlot: ReactNode;
  /** Shop role from the layout: STAFF never see owner-only links
   * (Owner Panel, Billing) in the sidebar, header or mobile nav. */
  userRole?: Role;
  /** True only for PLATFORM_ADMIN_EMAILS users — reveals the
   * cross-shop platform dashboard link in the sidebar. */
  showPlatformAdmin?: boolean;
  children: ReactNode;
}) {
  const owner = isOwner(userRole);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const standalone = useIsStandalone();

  const activeMeta =
    Object.entries(pageTitles).find(
      ([prefix]) => pathname === prefix || pathname.startsWith(prefix + "/")
    )?.[1] ?? {
      title: "Amar Dokan",
      subtitle: "Shop management owner panel",
    };

  const roleNavSections = owner
    ? navSections
    : navSections.filter((section) => !section.ownerOnly);

  const visibleNavSections = showPlatformAdmin
    ? [
        ...roleNavSections,
        {
          title: "Platform",
          items: [
            {
              href: "/platform-admin",
              label: "Platform Admin",
              icon: ShieldCheck,
            },
          ],
        },
      ]
    : roleNavSections;

  return (
    <div className="flex min-h-screen bg-muted/30">
      {/* Mobile Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-80 shrink-0 flex-col bg-emerald-800 text-emerald-50 shadow-xl transition-transform duration-300 lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center gap-3 border-b border-white/15 px-5">
          <Link
            href="/dashboard"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400 text-emerald-950 shadow-sm">
              <Store className="h-5 w-5" />
            </span>
            <div>
              <span className="block text-lg font-bold leading-none text-white">
                Amar Dokan
              </span>
              <span className="mt-1 block text-xs font-medium text-emerald-100">
                {owner ? "Owner Workspace" : "Staff Workspace"}
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-lg text-emerald-50 hover:bg-white/15 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5">
          {visibleNavSections.map((section) => (
            <div key={section.title} className="space-y-1.5">
              <p className="px-3 text-xs font-semibold tracking-wider text-emerald-100 uppercase">
                {section.title}
              </p>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    pathname.startsWith(item.href + "/");
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-3 text-base font-medium transition-all",
                        isActive
                          ? "bg-white font-semibold text-emerald-900 shadow-md shadow-emerald-950/20"
                          : "text-emerald-50 hover:bg-white/10 hover:text-white"
                      )}
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="ml-auto h-2 w-2 rounded-full bg-emerald-600" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Account & Sign Out */}
        <div className="space-y-2.5 border-t border-white/15 p-3">
          {accountSlot}
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-white/10 px-3 py-2.5 text-sm font-medium text-emerald-50 transition-colors hover:bg-white/20 hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Storefront
            </Link>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-white/10 px-3 py-2.5 text-sm font-medium text-rose-100 transition-colors hover:bg-rose-500/30 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Admin Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b bg-background/85 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            {/* In the installed app the bottom nav replaces this menu button */}
            {!standalone && (
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border bg-background hover:bg-muted lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground sm:text-base">
                {activeMeta.title}
              </p>
              <p className="hidden truncate text-xs text-muted-foreground sm:block">
                {activeMeta.subtitle}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 md:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              BDT (৳) · Live
            </span>
            {owner && (
              <Button
                size="sm"
                variant="outline"
                nativeButton={false}
                render={<Link href="/admin" />}
                className="hidden sm:inline-flex"
              >
                <ShieldCheck className="mr-1.5 h-3.5 w-3.5" />
                Owner
              </Button>
            )}
            <Button
              size="sm"
              nativeButton={false}
              render={<Link href="/sales" />}
              className="bg-emerald-600 text-white hover:bg-emerald-700"
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              New Sale
            </Button>
          </div>
        </header>

        <main className="w-full flex-1 text-[15px] px-4 py-4 pb-24 sm:px-6 sm:py-6 sm:pb-24 lg:px-8 lg:py-8 lg:pb-8">
          {children}
        </main>
      </div>

      {/* App shell: bottom tab bar on phones / installed app */}
      <BottomNav isOwner={owner} />
    </div>
  );
}
