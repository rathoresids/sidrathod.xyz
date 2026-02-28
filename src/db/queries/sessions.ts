import { db } from "@/db";
import { chatSessions } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function createSession(ipHash: string, userAgent?: string) {
  const [session] = await db
    .insert(chatSessions)
    .values({ ipHash, userAgent })
    .returning();
  return session;
}

export async function getSession(id: string) {
  const [session] = await db
    .select()
    .from(chatSessions)
    .where(eq(chatSessions.id, id))
    .limit(1);
  return session ?? null;
}
