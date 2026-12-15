import { Suspense } from "react";
import { auth } from "@/auth";
import { isPlatformAdmin } from "@/lib/platform-admin";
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

  return (
    <DashboardShell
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
