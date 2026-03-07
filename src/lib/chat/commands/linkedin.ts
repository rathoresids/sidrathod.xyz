import type { Block } from "@/lib/chat/types";

export function linkedinCommand(): Block[] {
  return [
    {
      type: "links" as const,
      items: [
        {
          label: "Connect on LinkedIn",
          url: "https://linkedin.com/in/sidrathod",
          icon: "linkedin",
        },
      ],
    },
  ];
}
