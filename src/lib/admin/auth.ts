import { cookies } from "next/headers";
import { createHash } from "crypto";

const COOKIE_NAME = "admin-token";
const COOKIE_MAX_AGE = 60 * 60 * 24; // 24 hours

function getExpectedToken(): string {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) throw new Error("ADMIN_PASSWORD env var is not set");
  const salt = process.env.IP_HASH_SALT || "admin";
  return createHash("sha256").update(password + salt).digest("hex");
}

export function verifyPassword(password: string): boolean {
  const salt = process.env.IP_HASH_SALT || "admin";
  const hash = createHash("sha256").update(password + salt).digest("hex");
  return hash === getExpectedToken();
}

export async function setAdminCookie() {
  const jar = await cookies();
  jar.set(COOKIE_NAME, getExpectedToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
}

export async function clearAdminCookie() {
  const jar = await cookies();
  jar.delete(COOKIE_NAME);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  if (!token) return false;
  return token === getExpectedToken();
}
