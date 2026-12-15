import { auth } from "@/auth";
import { db } from "@/lib/db";

export async function SidebarAccount() {
  const session = await auth();
  const userId = session?.user?.id;

  const user = userId
    ? await db.user.findUnique({
        where: { id: userId },
        select: {
          name: true,
          email: true,
          role: true,
          shop: { select: { name: true } },
          staffOfShop: { select: { name: true } },
        },
      })
    : null;

  const displayName = user?.name ?? session?.user?.name ?? "Shop Owner";
  const displayEmail = user?.email ?? session?.user?.email ?? "owner@amardokan.app";
  const shopName = user?.shop?.name ?? user?.staffOfShop?.name ?? "Amar Dokan";
  const role = user?.role ?? "OWNER";
  const initials = displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3 ring-1 ring-white/15">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-400/30 text-xs font-bold text-amber-200 ring-1 ring-emerald-300/40">
        {initials || "AD"}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <p className="truncate text-[15px] font-medium text-white">{displayName}</p>
          <span className="rounded bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-amber-300">
            {role}
          </span>
        </div>
        <p className="truncate text-[13px] text-emerald-100">{shopName}</p>
        <p className="truncate text-xs text-emerald-100/90">{displayEmail}</p>
      </div>
    </div>
  );
}

export function SidebarAccountFallback() {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3 ring-1 ring-white/15">
      <div className="h-9 w-9 shrink-0 animate-pulse rounded-lg bg-white/10" />
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="h-3.5 w-24 animate-pulse rounded bg-white/10" />
        <div className="h-3 w-32 animate-pulse rounded bg-white/10" />
      </div>
    </div>
  );
}
