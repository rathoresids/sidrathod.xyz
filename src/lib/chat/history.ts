import { getRecentMessages } from "@/db/queries/messages";

interface HistoryMessage {
  role: "user" | "assistant";
  content: string;
}

const MAX_HISTORY_CHARS = 8000;

export async function formatHistoryForLLM(
  sessionId: string
): Promise<HistoryMessage[]> {
  if (sessionId.startsWith("ephemeral-")) {
    return [];
  }

  const messages = await getRecentMessages(sessionId, 20);

  const history: HistoryMessage[] = [];
  let totalChars = 0;

  // Work backwards from most recent, building within budget
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i];
    const content =
      typeof msg.contentJson === "string"
        ? msg.contentJson
        : (msg.contentJson as { answerMarkdown?: string })?.answerMarkdown ??
          JSON.stringify(msg.contentJson);

    if (totalChars + content.length > MAX_HISTORY_CHARS) break;

    history.unshift({
      role: msg.role as "user" | "assistant",
      content,
    });
    totalChars += content.length;
  }

  return history;
}
