import type { Block } from "@/lib/chat/types";
import { publicKB } from "@/lib/kb/public";

export function blogsCommand(): Block[] {
  const cards = publicKB.blogs.map((b) => ({
    id: b.id,
    title: b.title,
    description: b.summary,
    tags: b.tags,
    href: `/blogs/${b.slug}`,
  }));

  return [
    { type: "text" as const, markdown: "Here are my blog posts:" },
    { type: "cards" as const, items: cards },
  ];
}
