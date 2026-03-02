import { NextResponse } from "next/server";
import { withAuth } from "next-auth/middleware";
import { isNoDbMode } from "@/lib/runtime-mode";

export default withAuth(
  function middleware(req) {
    if (
      !isNoDbMode &&
      req.nextUrl.pathname.startsWith("/dashboard/platinum") &&
      req.nextauth.token?.plan !== "PLATINUM_MAESTRO"
    ) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => isNoDbMode || Boolean(token)
    }
  }
);

export const config = {
  matcher: ["/dashboard/:path*", "/api/playlist", "/api/voice/:path*", "/api/stripe/manage-subscription"]
};
