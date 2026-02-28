import { z } from "zod";

export const chatResponseSchema = z.object({
  answerMarkdown: z.string(),
  sourceIds: z.array(z.string()),
});

export type ChatResponse = z.infer<typeof chatResponseSchema>;
