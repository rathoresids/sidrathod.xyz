import type { TimelineItem } from "@/lib/chat/types";

export function TimelineBlock({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative ml-3 border-l-2 border-border pl-6 space-y-6">
      {items.map((item, i) => (
        <div key={i} className="relative">
          <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-primary bg-background" />
          <p className="text-xs font-mono text-primary">{item.year}</p>
          <p className="text-sm font-medium">{item.title}</p>
          <p className="text-xs text-muted-foreground">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
