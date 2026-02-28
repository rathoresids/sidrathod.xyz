"use client";

import { Button } from "@/components/ui/button";
import type { ChipItem } from "@/lib/chat/types";

interface ChipsBlockProps {
  items: ChipItem[];
  onChipClick?: (action: string) => void;
}

export function ChipsBlock({ items, onChipClick }: ChipsBlockProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Button
          key={item.label}
          variant="outline"
          size="sm"
          className="rounded-full text-xs"
          onClick={() => onChipClick?.(item.action)}
        >
          {item.label}
        </Button>
      ))}
    </div>
  );
}
