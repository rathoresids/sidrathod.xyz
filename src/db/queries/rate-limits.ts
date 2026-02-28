import { db } from "@/db";
import { rateLimitEvents } from "@/db/schema";

export async function logRateLimitEvent(ipHash: string, sessionId?: string) {
  await db.insert(rateLimitEvents).values({ ipHash, sessionId });
}
