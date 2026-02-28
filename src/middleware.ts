import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

async function sha256(input: string): Promise<string> {
  const encoded = new TextEncoder().encode(input);
  const buffer = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin auth check — protect everything under /admin except /admin/login
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const password = process.env.ADMIN_PASSWORD;
    if (!password) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
    const salt = process.env.IP_HASH_SALT || "admin";
    const expectedToken = await sha256(password + salt);
    const cookieToken = request.cookies.get("admin-token")?.value;

    if (cookieToken !== expectedToken) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  const response = NextResponse.next();

  // Security headers
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()"
  );
  response.headers.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self' https://*.upstash.io https://generativelanguage.googleapis.com",
      "frame-ancestors 'none'",
    ].join("; ")
  );

  // Forward IP for session tracking
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "127.0.0.1";
  response.headers.set("x-real-ip", ip);

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
