import { Badge } from "@/components/ui/badge";

export function Citations({ sourceIds }: { sourceIds: string[] }) {
  if (!sourceIds.length) return null;

  return (
    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border mt-2">
      <span className="text-[10px] text-muted-foreground mr-1">Sources:</span>
      {sourceIds.map((id) => (
        <Badge key={id} variant="outline" className="text-[10px] px-1.5 py-0 font-mono">
          {id}
        </Badge>
      ))}
    </div>
  );
}
