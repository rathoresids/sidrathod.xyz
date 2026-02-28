import type { Block } from "@/lib/chat/types";
import { publicKB } from "@/lib/kb/public";

export function projectsCommand(): Block[] {
  const cards = publicKB.projects.map((p) => ({
    id: p.id,
    title: p.title,
    description: p.summary,
    tags: p.tags,
    href: `/projects/${p.slug}`,
  }));

  return [
    { type: "text" as const, markdown: "Here are my projects:" },
    { type: "cards" as const, items: cards },
  ];
}
