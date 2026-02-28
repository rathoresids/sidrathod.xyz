import { db } from "@/db";
import { sections } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function getAllSections() {
  return db
    .select()
    .from(sections)
    .orderBy(asc(sections.sortOrder));
}

export async function upsertSection(data: {
  id: string;
  title: string;
  content: string;
  sortOrder: number;
}) {
  const [row] = await db
    .insert(sections)
    .values(data)
    .onConflictDoUpdate({
      target: sections.id,
      set: {
        title: data.title,
        content: data.content,
        sortOrder: data.sortOrder,
        updatedAt: new Date(),
      },
    })
    .returning();
  return row;
}

export async function deleteSection(id: string) {
  await db.delete(sections).where(eq(sections.id, id));
}
