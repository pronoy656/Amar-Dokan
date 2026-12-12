import { cache } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { canAccess, type Area, type Role } from "@/lib/roles";

/**
 * Resolves the signed-in user and their shop, or redirects to /login.
 *
 * A user reaches a shop two ways: they OWN it (Shop.ownerId), or they
 * work in it as STAFF (User.staffOfShopId, set when they accept a
 * staff invite). Every dashboard query must be scoped to this shop's
 * id either way.
 *
 * Cached per request: layout, pages and server actions that all call
 * these helpers share one auth check + one lookup instead of
 * repeating them for every call.
 */
const getCurrentUserAndShop = cache(async function getCurrentUserAndShop() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      staffOfShopId: true,
      shop: true,
    },
  });
  if (!user) {
    redirect("/login");
  }

  const shop =
    user.shop ??
    (user.staffOfShopId
      ? await db.shop.findUnique({ where: { id: user.staffOfShopId } })
      : null);
  if (!shop) {
    redirect("/login");
  }

  return { user, shop, role: user.role as Role };
});

/** The signed-in user's shop (owned, or the one they staff). */
export async function getCurrentShop() {
  const { shop } = await getCurrentUserAndShop();
  return shop;
}

/** The signed-in user's role in their shop: OWNER or STAFF. */
export async function getCurrentUserRole(): Promise<Role> {
  const { role } = await getCurrentUserAndShop();
  return role;
}

/**
 * Guards an owner-only page (/admin, /billing): staff are sent back
 * to the dashboard instead of seeing owner data. Returns the shop
 * and role for the page to use.
 */
export async function requireArea(area: Area) {
  const { shop, role } = await getCurrentUserAndShop();
  if (!canAccess(role, area)) {
    redirect("/dashboard");
  }
  return { shop, role };
}

/**
 * Shop id for an API route, without redirecting: the shop the user
 * owns, or the one they staff. Null when the user has no shop.
 */
export async function findShopIdForUser(
  userId: string
): Promise<string | null> {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { staffOfShopId: true, shop: { select: { id: true } } },
  });
  return user?.shop?.id ?? user?.staffOfShopId ?? null;
}
