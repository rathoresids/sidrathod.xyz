"use client";

import Link from "next/link";
import { FolderGit2, ArrowRight } from "lucide-react";

interface ProjectsWidgetProps {
  projectCount: number;
}

export function ProjectsWidget({ projectCount }: ProjectsWidgetProps) {
  return (
    <Link href="/projects" className="group block">
      <div className="flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0a0a0a] p-5 transition-all duration-200 hover:border-white/[0.15] hover:bg-[#0f0f0f]">
        <div className="flex items-start justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
            <FolderGit2 className="h-5 w-5" />
          </div>
          <ArrowRight className="h-4 w-4 text-white/20 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white/40" />
        </div>
        <div className="mt-4">
          <p className="font-mono text-sm font-medium text-white/90">
            Projects
          </p>
          <p className="mt-1 font-mono text-xs text-white/40">
            {projectCount} project{projectCount !== 1 ? "s" : ""} shipped
          </p>
        </div>
      </div>
    </Link>
  );
}
