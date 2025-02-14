import { NextResponse } from "next/server";

export function middleware(req) {
  const { pathname } = req.nextUrl;

  // Only protect API routes
  if (pathname.startsWith("/api/")) {
    const referer = req.headers.get("referer");
    const userAgent = req.headers.get("user-agent");

    // Check if request comes directly from a browser
    const isDirectBrowserAccess =
      userAgent && userAgent.includes("Mozilla") && !referer;

    if (isDirectBrowserAccess) {
      return NextResponse.rewrite(new URL("/404", req.url)); // Show 404 page
    }
  }

  return NextResponse.next();
}

// Apply middleware to API routes
export const config = {
  matcher: "/api/:path*",
};
