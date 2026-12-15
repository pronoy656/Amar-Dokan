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

export default async function DashboardLayout({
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
