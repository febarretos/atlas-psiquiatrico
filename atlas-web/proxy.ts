import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { SESSION_COOKIE, sessionExpiry } from "./lib/auth";

export function proxy(request: NextRequest) {
  const password = process.env.SITE_PASSWORD;
  if (!password) {
    if (process.env.NODE_ENV === "development") return NextResponse.next();
    return new NextResponse("Acesso temporariamente indisponível.", { status: 503 });
  }
  const expiry = sessionExpiry(request.cookies.get(SESSION_COOKIE)?.value, password);
  if (expiry) {
    const response = NextResponse.next();
    response.headers.set("X-Atlas-Until", String(expiry));
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }
  if (request.nextUrl.pathname.startsWith("/api/") || request.nextUrl.pathname === "/offline-urls.json") {
    return NextResponse.json({ erro: "Sessão expirada." }, { status: 401 });
  }
  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("from", request.nextUrl.pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: [
    "/((?!login|_next/static|_next/image|favicon.ico|manifest.webmanifest|sw.js|offline$|icon|icon-192.png|icon-512.png|apple-icon).*)",
  ],
};
