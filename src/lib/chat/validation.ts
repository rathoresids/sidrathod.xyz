import { getValidSourceIds } from "./context";
import type { ChatResponse } from "./schema";

const URL_PATTERN = /https?:\/\/[^\s)]+|www\.[^\s)]+/gi;
const CITATION_PATTERN = /\[sources?:\s*[^\]]*\]/gi;

export function stripURLs(text: string): string {
  return text.replace(URL_PATTERN, "[link removed]");
}

export function stripCitations(text: string): string {
  return text.replace(CITATION_PATTERN, "").trim();
}

export function validateResponse(response: ChatResponse): {
  valid: boolean;
  cleaned: ChatResponse;
  errors: string[];
} {
  const errors: string[] = [];
  const validIds = getValidSourceIds();

  // Validate sourceIds are a subset of known sources
  const validSourceIds = response.sourceIds.filter((id) => validIds.has(id));
  const invalidIds = response.sourceIds.filter((id) => !validIds.has(id));

  if (invalidIds.length > 0) {
    errors.push(`Invalid source IDs: ${invalidIds.join(", ")}`);
  }

  // Strip URLs from the answer
  const cleanedMarkdown = stripURLs(response.answerMarkdown);

  if (cleanedMarkdown !== response.answerMarkdown) {
    errors.push("URLs were stripped from response");
  }

  const cleaned: ChatResponse = {
    answerMarkdown: cleanedMarkdown,
    sourceIds: validSourceIds,
  };

  return {
    valid: errors.length === 0,
    cleaned,
    errors,
  };
}
