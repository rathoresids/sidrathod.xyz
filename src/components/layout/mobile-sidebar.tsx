"use client";

import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import Link from "next/link";
import { FolderGit2, FileText, Linkedin, ExternalLink } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const navLinks = [
  { href: "/projects", label: "Projects", icon: FolderGit2 },
  { href: "/blogs", label: "Blogs", icon: FileText },
  {
    // ─── CUSTOMIZE: Replace with your LinkedIn URL ───
    href: "https://linkedin.com/in/yourname",
    label: "LinkedIn",
    icon: Linkedin,
    external: true,
  },
];

export function MobileSidebar() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-6">
        {/* ─── CUSTOMIZE: Replace with your name ─── */}
        <SheetTitle className="text-xl font-bold">Your Name</SheetTitle>
        <p className="text-sm text-muted-foreground mt-1 mb-4">
          Your Name
        </p>

        <Separator className="mb-4" />

        <nav className="flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <link.icon className="h-4 w-4" />
              {link.label}
              {link.external && (
                <ExternalLink className="ml-auto h-3 w-3 text-muted-foreground" />
              )}
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-6">
          <p className="text-xs text-muted-foreground">
            Ask me anything about my work, projects, or experience.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
