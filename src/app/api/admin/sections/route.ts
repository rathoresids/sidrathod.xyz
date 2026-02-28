import { isAdminAuthenticated } from "@/lib/admin/auth";
import {
  getAllSections,
  upsertSection,
  deleteSection,
} from "@/db/queries/sections";
import { redis } from "@/lib/ratelimit";
import { z } from "zod";

function unauthorized() {
  return Response.json({ error: "Unauthorized" }, { status: 401 });
}

export async function GET() {
  try {
    if (!(await isAdminAuthenticated())) return unauthorized();

    const rows = await getAllSections();
    return Response.json(rows);
  } catch (err) {
    console.error("GET /api/admin/sections error:", err);
    return Response.json(
      { error: "Internal server error", message: String(err) },
      { status: 500 }
    );
  }
}

const upsertSchema = z.object({
  action: z.literal("upsert"),
  id: z.string().regex(/^[a-z0-9-]+$/, "ID must be lowercase alphanumeric with dashes"),
  title: z.string().min(1),
  content: z.string().min(1),
  sortOrder: z.number().int().min(0),
});

const deleteSchema = z.object({
  action: z.literal("delete"),
  id: z.string().min(1),
});

const postSchema = z.discriminatedUnion("action", [upsertSchema, deleteSchema]);

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) return unauthorized();

  const body = await req.json();
  const parsed = postSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const data = parsed.data;

  if (data.action === "delete") {
    await deleteSection(data.id);
    await redis.del("icebreakers");
    return Response.json({ ok: true });
  }

  const row = await upsertSection({
    id: data.id,
    title: data.title,
    content: data.content,
    sortOrder: data.sortOrder,
  });
  await redis.del("icebreakers");
  return Response.json(row);
}
