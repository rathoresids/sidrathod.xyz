import { db } from "@/db";
import { chatMessages } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function logMessage(
  sessionId: string,
  role: "user" | "assistant",
  contentJson: unknown
) {
  const [msg] = await db
    .insert(chatMessages)
    .values({ sessionId, role, contentJson })
    .returning();
  return msg;
}

export async function getRecentMessages(sessionId: string, limit = 20) {
  const messages = await db
    .select()
    .from(chatMessages)
    .where(eq(chatMessages.sessionId, sessionId))
    .orderBy(desc(chatMessages.createdAt))
    .limit(limit);

  return messages.reverse();
}
