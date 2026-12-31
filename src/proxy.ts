import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { isProtectedApi, isProtectedPage } from "@/lib/proxy-routes";

/**
 * Defense-in-depth auth gate. Dashboard pages and session-only API
 * routes already check the session themselves; this stops an
 * unauthenticated request before it reaches them at all. Public
 * routes (landing, portal, payment callbacks/IPN, cron, auth API)
 * are deliberately not matched — see src/lib/proxy-routes.ts.
 */
export default auth((req) => {
  const { pathname } = req.nextUrl;
  if (req.auth) {
    return NextResponse.next();
  }

  if (isProtectedApi(pathname)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  if (isProtectedPage(pathname)) {
    const loginUrl = new URL("/login", req.nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/products/:path*",
    "/sales/:path*",
    "/invoices/:path*",
    "/customers/:path*",
    "/expenses/:path*",
    "/reports/:path*",
    "/admin/:path*",
    "/billing/:path*",
    "/platform-admin/:path*",
    "/api/admin/:path*",
    "/api/reports/:path*",
    "/api/payments/subscription",
  ],
};
