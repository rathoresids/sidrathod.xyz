import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ProjectMeta } from "@/lib/kb/types";

interface FeaturedProjectProps {
  project: ProjectMeta;
}

export function FeaturedProject({ project }: FeaturedProjectProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all hover:border-emerald-500/20 hover:bg-white/[0.04]"
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-emerald-400/70 mb-1">
            Featured Project
          </p>
          <h3 className="text-lg font-semibold text-white/90 group-hover:text-white transition-colors">
            {project.title}
          </h3>
        </div>
        <ArrowRight className="h-4 w-4 text-white/20 group-hover:text-emerald-400 transition-colors mt-1 shrink-0" />
      </div>

      <p className="text-sm text-white/50 mb-4 leading-relaxed">
        {project.summary}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.tech.map((t) => (
          <Badge
            key={t}
            variant="outline"
            className="border-white/[0.08] text-white/40 text-[10px] font-mono"
          >
            {t}
          </Badge>
        ))}
      </div>

      {project.outcomes.length > 0 && (
        <ul className="space-y-1">
          {project.outcomes.slice(0, 3).map((outcome) => (
            <li
              key={outcome}
              className="text-xs text-white/35 flex items-start gap-2"
            >
              <span className="text-emerald-500/50 mt-0.5 shrink-0">-</span>
              {outcome}
            </li>
          ))}
        </ul>
      )}
    </Link>
  );
}
