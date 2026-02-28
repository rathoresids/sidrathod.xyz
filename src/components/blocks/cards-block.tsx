import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { CardItem } from "@/lib/chat/types";

export function CardsBlock({ items }: { items: CardItem[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <Link key={item.id} href={item.href}>
          <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
            <CardHeader className="p-4">
              <CardTitle className="text-sm">{item.title}</CardTitle>
              <CardDescription className="text-xs line-clamp-2">
                {item.description}
              </CardDescription>
              {item.tags && item.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-2">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-[10px] px-1.5 py-0">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </CardHeader>
          </Card>
        </Link>
      ))}
    </div>
  );
}
