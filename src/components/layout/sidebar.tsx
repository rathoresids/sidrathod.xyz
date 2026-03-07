import Link from "next/link";
import { FolderGit2, FileText, Linkedin, ExternalLink } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const navLinks = [
  { href: "/projects", label: "Projects", icon: FolderGit2 },
  { href: "/blogs", label: "Blogs", icon: FileText },
  {
    href: "https://linkedin.com/in/sidrathod",
    label: "LinkedIn",
    icon: Linkedin,
    external: true,
  },
];

export function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-border bg-sidebar p-6">
      <div className="mb-6">
        <Link href="/" className="group">
          <h1 className="text-xl font-bold text-sidebar-foreground group-hover:text-primary transition-colors">
            Siddharth Rathod
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Siddharth Rathod — Engineer
          </p>
        </Link>
      </div>

      <Separator className="mb-6" />

      <nav className="flex flex-col gap-1">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          >
            <link.icon className="h-4 w-4" />
            {link.label}
            {link.external && <ExternalLink className="ml-auto h-3 w-3 text-muted-foreground" />}
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-6">
        <p className="text-xs text-muted-foreground">
          Ask me anything about my work, projects, or experience.
        </p>
      </div>
    </aside>
  );
}
