import type { Block } from "@/lib/chat/types";
import { publicKB } from "@/lib/kb/public";

export function linksCommand(): Block[] {
  return [
    { type: "text" as const, markdown: "Here are my social links:" },
    { type: "links" as const, items: publicKB.links },
  ];
}
