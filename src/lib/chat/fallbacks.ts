import type { Block } from "./types";

export function rateLimitFallback(resetAt: Date): Block[] {
  const minutes = Math.ceil(
    (resetAt.getTime() - Date.now()) / 1000 / 60
  );
  return [
    {
      type: "text",
      markdown: `Rate limit reached. Try again in ~${minutes} minute${minutes !== 1 ? "s" : ""}.`,
    },
    {
      type: "chips",
      items: [
        { label: "Open /projects", action: "/projects" },
        { label: "Open /blogs", action: "/blogs" },
        { label: "LinkedIn", action: "/linkedin" },
      ],
    },
  ];
}

export function validationFailureFallback(): Block[] {
  return [
    {
      type: "text",
      markdown:
        "I couldn't generate a reliable answer from my sources for that. Try asking in a different way, or use /projects or /blogs.",
    },
    {
      type: "chips",
      items: [
        { label: "Show projects", action: "/projects" },
        { label: "Show blogs", action: "/blogs" },
        { label: "Who are you?", action: "Who are you?" },
      ],
    },
  ];
}

export function providerDownFallback(): Block[] {
  return [
    {
      type: "text",
      markdown:
        "The AI service is temporarily unavailable. You can still browse /projects and /blogs.",
    },
    {
      type: "links",
      items: [
        { label: "Projects", url: "/projects" },
        { label: "Blogs", url: "/blogs" },
        {
          label: "LinkedIn",
          url: "https://linkedin.com/in/sidrathod",
          icon: "linkedin",
        },
      ],
    },
  ];
}
