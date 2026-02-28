import { streamText } from "ai";
import { google } from "@ai-sdk/google";
import { headers } from "next/headers";
import { getOrCreateSession } from "@/lib/session/manager";
import { checkRateLimit } from "@/lib/ratelimit";
import { logRateLimitEvent } from "@/db/queries/rate-limits";
import { logMessage } from "@/db/queries/messages";
import { SYSTEM_PROMPT } from "@/lib/chat/system-prompt";
import { buildContext } from "@/lib/chat/context";
import { buildSectionsContext } from "@/lib/chat/sections";
import { stripURLs } from "@/lib/chat/validation";
import { formatHistoryForLLM } from "@/lib/chat/history";
import { log } from "@/lib/logging";

export const maxDuration = 30;

function extractCitations(text: string): {
  cleanText: string;
  sourceIds: string[];
} {
  const match = text.match(/\[sources?:\s*([^\]]+)\]\s*$/);
  if (!match) return { cleanText: text, sourceIds: [] };

  const sourceIds = match[1]
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const cleanText = text.replace(/\n?\[sources?:\s*[^\]]+\]\s*$/, "").trim();
  return { cleanText, sourceIds };
}

export async function POST(req: Request) {
  const startTime = Date.now();

  try {
    const { messages } = await req.json();
    const headersList = await headers();
    const ip =
      headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      headersList.get("x-real-ip") ||
      "unknown";
    const userAgent = headersList.get("user-agent") || undefined;

    // 1. Session
    const { sessionId, ipHash, isEphemeral } = await getOrCreateSession(
      ip,
      userAgent
    );

    // 2. Rate limit
    const { allowed, resetAt } = await checkRateLimit(ipHash, sessionId);
    if (!allowed) {
      await logRateLimitEvent(ipHash, sessionId).catch(() => {});
      log({ event: "rate_limit", sessionId, ipHash });

      const minutesLeft = Math.ceil(
        (resetAt.getTime() - Date.now()) / 1000 / 60
      );
      return new Response(
        JSON.stringify({
          error: "rate_limit",
          message: `Rate limit reached. Try again in ~${minutesLeft} minutes.`,
          resetAt: resetAt.toISOString(),
        }),
        { status: 429, headers: { "Content-Type": "application/json" } }
      );
    }

    // 3. Extract user message
    const lastUserMessage = messages[messages.length - 1];
    const userText =
      typeof lastUserMessage.content === "string"
        ? lastUserMessage.content
        : lastUserMessage.parts
            ?.filter((p: { type: string }) => p.type === "text")
            .map((p: { text: string }) => p.text)
            .join("") || "";

    // 4. Log user message
    if (!isEphemeral) {
      await logMessage(sessionId, "user", userText).catch(() => {});
    }

    // 5. Build context
    const { contextText } = buildContext();

    // 6. Load history
    const history = await formatHistoryForLLM(sessionId);

    // 7. Build full prompt
    const sectionsText = await buildSectionsContext();
    const systemWithContext = `${SYSTEM_PROMPT}\n\n## Knowledge Sections\n${sectionsText}\n\n## Curated Sources\n${contextText}`;

    const llmMessages = [
      ...history.map((h) => ({
        role: h.role as "user" | "assistant",
        content: h.content,
      })),
      { role: "user" as const, content: userText },
    ];

    // 8. Stream from Gemini
    const result = streamText({
      model: google("gemini-2.0-flash"),
      system: systemWithContext,
      messages: llmMessages,
      maxOutputTokens: 1024,
      onFinish: async ({ text, usage }) => {
        const latency = Date.now() - startTime;
        const cleanedText = stripURLs(text);
        const { cleanText, sourceIds } = extractCitations(cleanedText);

        if (!isEphemeral) {
          await logMessage(sessionId, "assistant", {
            answerMarkdown: cleanText,
            sourceIds,
          }).catch(() => {});
        }

        log({
          event: "chat_success",
          sessionId,
          ipHash,
          model: "gemini-2.0-flash",
          tokens: {
            prompt: usage?.inputTokens,
            completion: usage?.outputTokens,
          },
          latency,
        });
      },
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    const latency = Date.now() - startTime;
    console.error("[chat/route] Error:", error);
    log({
      event: "provider_error",
      error: error instanceof Error ? error.message : "Unknown error",
      latency,
    });

    return new Response(
      JSON.stringify({
        error: "provider_error",
        message:
          "The AI service is temporarily unavailable. You can still browse /projects and /blogs.",
      }),
      { status: 503, headers: { "Content-Type": "application/json" } }
    );
  }
}
