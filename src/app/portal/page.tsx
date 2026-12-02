import { Suspense } from "react";
import Link from "next/link";
import { Store, ArrowLeft, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CustomerPortalClient } from "@/components/portal/customer-portal-client";

export default function CustomerPortalPage() {
  return (
    <div className="flex min-h-screen flex-col bg-muted/25">
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Store className="h-5 w-5" />
            </span>
            <div>
              <span className="block text-base font-bold leading-none">
                Amar Dokan
              </span>
              <span className="mt-1 block text-[11px] font-medium text-emerald-700">
                Customer Portal · কাস্টমার পোর্টাল
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              nativeButton={false}
              render={<Link href="/" />}
            >
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              Home
            </Button>
            <Button
              size="sm"
              variant="outline"
              nativeButton={false}
              render={<Link href="/login" />}
            >
              <LogIn className="mr-1.5 h-4 w-4" />
              Shop Login
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        <Suspense
          fallback={
            <div className="space-y-4">
              <div className="h-40 animate-pulse rounded-2xl bg-muted" />
              <div className="h-64 animate-pulse rounded-2xl bg-muted" />
            </div>
          }
        >
          <CustomerPortalClient />
        </Suspense>
      </main>
    </div>
  );
}
