import { getAllSections } from "@/db/queries/sections";

export type Section = {
  id: string;
  title: string;
  content: string;
};

export async function buildSectionsContext(): Promise<string> {
  const rows = await getAllSections();
  return rows
    .map((s) => `<section id="${s.id}" title="${s.title}">\n${s.content}\n</section>`)
    .join("\n\n");
}
