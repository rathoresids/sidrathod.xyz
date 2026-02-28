"use client";

import type { Block } from "@/lib/chat/types";
import { TextBlock } from "./text-block";
import { CardsBlock } from "./cards-block";
import { TimelineBlock } from "./timeline-block";
import { LinksBlock } from "./links-block";
import { ChipsBlock } from "./chips-block";

interface BlockRendererProps {
  block: Block;
  onChipClick?: (action: string) => void;
}

export function BlockRenderer({ block, onChipClick }: BlockRendererProps) {
  switch (block.type) {
    case "text":
      return <TextBlock markdown={block.markdown} />;
    case "cards":
      return <CardsBlock items={block.items} />;
    case "timeline":
      return <TimelineBlock items={block.items} />;
    case "links":
      return <LinksBlock items={block.items} />;
    case "chips":
      return <ChipsBlock items={block.items} onChipClick={onChipClick} />;
    default:
      return null;
  }
}
