import { generateObject } from "ai";
import { google } from "@ai-sdk/google";
import { z } from "zod";
import { getAllSections } from "@/db/queries/sections";

export const maxDuration = 10;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Load available sections
    const sections = await getAllSections();

    // Build a compact summary of what we know
    const sectionSummaries = sections
      .map((s) => `- "${s.title}": ${s.content.slice(0, 150).replace(/\n/g, " ")}...`)
      .join("\n");

    // Recent conversation (last 6 messages max)
    const recent = (messages || []).slice(-6);
    const conversationText = recent
      .map((m: { role: string; content: string }) => `${m.role}: ${m.content}`)
      .join("\n");

    const { object } = await generateObject({
      model: google("gemini-2.0-flash"),
      schema: z.object({
        suggestions: z
          .array(z.string())
          .describe("0 to 3 follow-up questions"),
      }),
      prompt: `You help generate follow-up questions for a portfolio chatbot.

## Available knowledge (ONLY suggest questions answerable from these):
${sectionSummaries}

## Recent conversation:
${conversationText}

## Rules:
- Return 0 to 3 short, natural follow-up questions (max 8 words each)
- ONLY suggest questions that can be fully answered from the available knowledge above
- Do NOT repeat topics already discussed in the conversation
- Do NOT suggest questions about things not covered in the knowledge sections
- If nothing good fits, return an empty array
- Questions should feel conversational, like a curious visitor would ask
- Never ask about salary, personal life, or sensitive topics`,
      maxOutputTokens: 150,
    });

    return Response.json({ suggestions: object.suggestions.slice(0, 3) });
  } catch (err) {
    console.error("Suggestions error:", err);
    return Response.json({ suggestions: [] });
  }
}
