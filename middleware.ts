import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const role = (req.nextauth.token as any)?.role;
    const path = req.nextUrl.pathname;

    if (path.startsWith("/ogretmen") && role !== "OGRETMEN") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    if (
      (path.startsWith("/dashboard") ||
        path.startsWith("/derslerim") ||
        path.startsWith("/ders/") ||
        path.startsWith("/sertifikalar") ||
        path.startsWith("/bolumler")) &&
      role !== "OGRENCI"
    ) {
      return NextResponse.redirect(new URL("/ogretmen/dashboard", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/derslerim/:path*",
    "/ders/:path*",
    "/sertifikalar/:path*",
    "/bolumler/:path*",
    "/ogretmen/:path*",
  ],
};
