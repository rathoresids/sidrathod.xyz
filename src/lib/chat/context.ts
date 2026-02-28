import { serverKB } from "@/lib/kb/server";
import type { Source } from "@/lib/kb/types";

export function buildContext(): { sources: Source[]; contextText: string } {
  const sources = serverKB.sources;

  const contextText = sources
    .map(
      (s) =>
        `<source id="${s.id}" kind="${s.kind}" title="${s.title}">\n${s.text}\n</source>`
    )
    .join("\n\n");

  return { sources, contextText };
}

export function getValidSourceIds(): Set<string> {
  return new Set(serverKB.sources.map((s) => s.id));
}
