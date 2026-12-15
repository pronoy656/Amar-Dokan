import { Suspense } from "react";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { isPlatformAdmin } from "@/lib/platform-admin";
import type { Role } from "@/lib/roles";
import { DashboardShell } from "@/components/layout/sidebar";
import {
  SidebarAccount,
  SidebarAccountFallback,
} from "@/components/layout/sidebar-account";

// cacheComponents: the session/role lookup is uncached dynamic data, so it
// must live inside a <Suspense> boundary. The outer layout stays static and
// streams the shell in once auth resolves, instead of blocking prerender.
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<DashboardShellFallback />}>
      <DashboardShellWithSession>{children}</DashboardShellWithSession>
    </Suspense>
  );
}

async function DashboardShellWithSession({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const showPlatformAdmin = isPlatformAdmin(session?.user?.email);

  // Role decides whether owner-only navigation (Owner Panel, Billing)
  // is rendered at all. Staff never see those links; the server-side
  // requireArea guards still redirect direct visits (defense in depth).
  const user = session?.user?.id
    ? await db.user.findUnique({
        where: { id: session.user.id },
        select: { role: true },
      })
    : null;
  const userRole = (user?.role ?? "OWNER") as Role;

  return (
    <DashboardShell
      userRole={userRole}
      showPlatformAdmin={showPlatformAdmin}
      accountSlot={
        <Suspense fallback={<SidebarAccountFallback />}>
          <SidebarAccount />
        </Suspense>
      }
    >
      {children}
    </DashboardShell>
  );
}

/** Sidebar-shaped pulse shown while the session resolves. */
function DashboardShellFallback() {
  return (
    <div className="flex min-h-screen bg-muted/30" aria-hidden="true">
      <aside className="hidden w-80 shrink-0 flex-col bg-emerald-800 lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-white/15 px-5">
          <div className="h-9 w-9 animate-pulse rounded-xl bg-white/20" />
          <div className="space-y-2">
            <div className="h-4 w-28 animate-pulse rounded bg-white/25" />
            <div className="h-3 w-20 animate-pulse rounded bg-white/15" />
          </div>
        </div>
        <div className="space-y-2 px-3 py-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-11 animate-pulse rounded-xl bg-white/10"
            />
          ))}
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="h-16 border-b bg-background/85" />
        <main className="w-full flex-1 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          <div className="h-8 w-56 animate-pulse rounded-lg bg-muted" />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-28 animate-pulse rounded-2xl bg-muted" />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
