import { isAdminAuthenticated } from "@/lib/admin/auth";
import { db } from "@/db";
import { chatSessions, chatMessages } from "@/db/schema";
import { eq, desc, sql, count } from "drizzle-orm";

function unauthorized() {
  return Response.json({ error: "Unauthorized" }, { status: 401 });
}

export async function GET(req: Request) {
  try {
    if (!(await isAdminAuthenticated())) return unauthorized();

    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get("sessionId");

    // If sessionId provided, return messages for that session
    if (sessionId) {
      const messages = await db
        .select({
          id: chatMessages.id,
          role: chatMessages.role,
          contentJson: chatMessages.contentJson,
          createdAt: chatMessages.createdAt,
        })
        .from(chatMessages)
        .where(eq(chatMessages.sessionId, sessionId))
        .orderBy(chatMessages.createdAt);

      return Response.json(messages);
    }

    // Otherwise, return session list with message counts
    const sessions = await db
      .select({
        id: chatSessions.id,
        createdAt: chatSessions.createdAt,
        userAgent: chatSessions.userAgent,
        ipHash: chatSessions.ipHash,
        messageCount: count(chatMessages.id),
        lastMessageAt: sql<string>`max(${chatMessages.createdAt})`,
      })
      .from(chatSessions)
      .leftJoin(chatMessages, eq(chatSessions.id, chatMessages.sessionId))
      .groupBy(chatSessions.id)
      .orderBy(desc(chatSessions.createdAt));

    return Response.json(sessions);
  } catch (err) {
    console.error("GET /api/admin/chatlogs error:", err);
    return Response.json(
      { error: "Internal server error", message: String(err) },
      { status: 500 }
    );
  }
}
