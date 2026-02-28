import type { Block } from "@/lib/chat/types";

export function helpCommand(): Block[] {
  return [
    {
      type: "text" as const,
      markdown: `**Available commands:**
- \`/projects\` — View my projects
- \`/blogs\` — Read my blog posts
- \`/linkedin\` — Connect on LinkedIn
- \`/links\` — All social links
- \`/help\` — Show this help
- \`/clear\` — Clear chat history

Or just ask me anything in plain text!`,
    },
    {
      type: "chips" as const,
      items: [
        { label: "Show projects", action: "/projects" },
        { label: "Read blogs", action: "/blogs" },
        { label: "Who are you?", action: "Who are you?" },
      ],
    },
  ];
}
