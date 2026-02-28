import { ExternalLink, Linkedin, Github, Twitter, Mail } from "lucide-react";
import type { LinkItem } from "@/lib/chat/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  linkedin: Linkedin,
  github: Github,
  twitter: Twitter,
  mail: Mail,
};

export function LinksBlock({ items }: { items: LinkItem[] }) {
  return (
    <div className="flex flex-col gap-2">
      {items.map((item) => {
        const Icon = (item.icon && iconMap[item.icon]) || ExternalLink;
        return (
          <a
            key={item.url}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-md border border-border px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            <Icon className="h-4 w-4 text-primary" />
            {item.label}
            <ExternalLink className="ml-auto h-3 w-3 text-muted-foreground" />
          </a>
        );
      })}
    </div>
  );
}
