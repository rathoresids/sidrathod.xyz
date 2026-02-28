import { createHash } from "crypto";

const SALT = process.env.IP_HASH_SALT || "default-salt";

export function hashIP(ip: string): string {
  return createHash("sha256").update(`${ip}${SALT}`).digest("hex");
}
