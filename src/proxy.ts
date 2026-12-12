import { auth } from "@/auth";
import { NextResponse } from "next/server";

const protectedPrefixes = [
  "/dashboard",
  "/products",
  "/sales",
  "/invoices",
  "/customers",
  "/expenses",
  "/reports",
  "/admin",
  "/billing",
];

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isProtected = protectedPrefixes.some((prefix) =>
    pathname.startsWith(prefix)
  );

  if (isProtected && !req.auth) {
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
  ],
};
