import { NextResponse } from "next/server";

export async function middleware(request) {
  const login = request.cookies.get("loginInfo")?.value;
  if (login) {
    try {
      const response = await fetch(new URL("/api/auth/login", request.url), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(JSON.parse(login)),
        redirect: "error",
      });
      if (response.ok && (await response.json()).success)
        return NextResponse.next();
    } catch {
      // Invalid cookies and unavailable authentication both require a fresh login.
    }
  }
  return NextResponse.redirect(new URL("/auth/login", request.url));
}

export const config = { matcher: ["/dashboard/:path*"] };
