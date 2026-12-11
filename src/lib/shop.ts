import { cache } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/lib/db";

/**
 * Returns the signed-in user's shop, or redirects to /login.
 * Every dashboard query must be scoped to this shop's id.
 *
 * Cached per request: layout, pages and server actions that all call
 * this helper share one auth check + one shop lookup instead of
 * repeating them for every call.
 */
export const getCurrentShop = cache(async function getCurrentShop() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const shop = await db.shop.findUnique({
    where: { ownerId: session.user.id },
  });
  if (!shop) {
    redirect("/login");
  }

  return shop;
});
