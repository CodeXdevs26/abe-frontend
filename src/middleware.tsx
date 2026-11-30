import { jwtDecode } from "jwt-decode";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const authRoutes = ["/sign-in", "/sign-up"];

const toSignIn = (request: NextRequest) => {
  const target = `${request.nextUrl.pathname}${request.nextUrl.search}`;
  return NextResponse.redirect(
    new URL(`/sign-in?redirect=${encodeURIComponent(target)}`, request.url)
  );
};

export function middleware(request: NextRequest) {
  const pathName = request.nextUrl.pathname;
  const userAccessToken = request.cookies.get("userAccessToken")?.value;
  let user = null;

  if (userAccessToken) {
    try {
      user = jwtDecode(userAccessToken);
    } catch {
      // Invalid token: drop it so the user is not stuck in a redirect loop.
      const response = authRoutes.includes(pathName)
        ? NextResponse.next()
        : toSignIn(request);
      response.cookies.delete("userAccessToken");
      return response;
    }
  }

  // No (valid) token: only the auth pages are reachable.
  if (!userAccessToken || !user) {
    if (authRoutes.includes(pathName)) {
      return NextResponse.next();
    }
    return toSignIn(request);
  }

  // Authenticated users do not need the auth pages.
  if (authRoutes.includes(pathName)) {
    return NextResponse.redirect(new URL("/", request.url));
  }
}

// NOTE: this is a UX gate only (the JWT is decoded, not signature-verified);
// the backend must authorize every API request itself.
export const config = {
  matcher: [
    "/user/:path*",
    "/cart",
    "/checkout/:path*",
    "/review/:path*",
    "/coupon",
    "/sign-in",
    "/sign-up",
  ],
};
