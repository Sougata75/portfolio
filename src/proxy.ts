import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const accessToken = request.cookies.get("userAccessToken")?.value?.trim();

  if (request.nextUrl.pathname.startsWith("/dashboard")) {
    if (!accessToken || accessToken === "undefined" || accessToken === "null") {
      return NextResponse.redirect(
        new URL("/?error=access_denied", request.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};