import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const publicPaths = new Set(["/login", "/signup", "/admin/login"]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (publicPaths.has(pathname) || request.cookies.get("token")?.value) {
    return NextResponse.next();
  }

  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = pathname.startsWith("/admin") ? "/admin/login" : "/login";
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api|.*\\.).*)"],
};