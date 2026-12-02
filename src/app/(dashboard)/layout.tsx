import { Suspense } from "react";
import { DashboardShell } from "@/components/layout/sidebar";
import {
  SidebarAccount,
  SidebarAccountFallback,
} from "@/components/layout/sidebar-account";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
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
