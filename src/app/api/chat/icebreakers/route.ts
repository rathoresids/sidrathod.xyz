import { generateObject } from "ai";
import { google } from "@ai-sdk/google";
import { z } from "zod";
import { getAllSections } from "@/db/queries/sections";
import { redis } from "@/lib/ratelimit";

const CACHE_KEY = "icebreakers";
const CACHE_TTL = 600; // 10 minutes

export const maxDuration = 10;

export async function GET() {
  try {
    // Check Redis cache first
    const cached = await redis.get<{ icebreakers: { label: string; action: string }[] }>(CACHE_KEY);
    if (cached) {
      return Response.json(cached);
    }

    const sections = await getAllSections();

    const sectionList = sections
      .map((s) => `- "${s.title}": ${s.content.slice(0, 100).replace(/\n/g, " ")}`)
      .join("\n");

    const { object } = await generateObject({
      model: google("gemini-2.0-flash"),
      schema: z.object({
        icebreakers: z.array(
          z.object({
            label: z.string(),
            action: z.string(),
          })
        ),
      }),
      prompt: `Generate exactly 3 icebreaker prompts for a portfolio chatbot. Topics available:\n${sectionList}\n\nFirst must be "Who are you?". Label: 2-3 words. Action: full question. Only answerable topics.`,
      maxOutputTokens: 150,
    });

    const result = { icebreakers: object.icebreakers.slice(0, 3) };

    // Cache in Redis with 10-min TTL
    await redis.set(CACHE_KEY, result, { ex: CACHE_TTL });

    return Response.json(result);
  } catch (err) {
    console.error("Icebreakers error:", err);
    return Response.json({
      icebreakers: [{ label: "Who are you?", action: "Who are you?" }],
    });
  }
}
