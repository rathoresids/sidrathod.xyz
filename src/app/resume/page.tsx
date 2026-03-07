import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Resume",
  description: "Siddharth Rathod — Resume",
};

const experience = [
  {
    role: "Software Engineer",
    company: "Nurix.ai",
    period: "2024 - Present",
    points: [
      "Building AI-native products and intelligent agents for production use",
      "Developing full-stack systems leveraging LLMs and modern AI infrastructure",
      "Working across the stack — from backend APIs to frontend interfaces",
    ],
  },
];

const education = [
  {
    degree: "B.E. in Engineering",
    school: "BITS Pilani",
    period: "2020 - 2024",
    points: [
      "Focused on computer science, AI/ML, and software development",
      "Built multiple projects and contributed to open-source",
    ],
  },
];

const skills = {
  "AI & ML": ["Python", "LLMs", "AI Agents", "Prompt Engineering", "Vercel AI SDK"],
  "Backend": ["Python", "Node.js", "FastAPI", "REST APIs"],
  "Frontend": ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  "Databases": ["PostgreSQL", "Drizzle ORM", "Neon", "SQL"],
  "Tools": ["Git", "Vercel", "Docker", "CI/CD"],
};

const projects = [
  {
    name: "sidrathod.xyz",
    description:
      "AI-powered portfolio with conversational interface, built with Next.js 15, Gemini, and Vercel AI SDK",
    href: "/projects/sidrathod-xyz",
  },
];

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-12 pt-20">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-1">Siddharth Rathod</h1>
          <p className="text-muted-foreground text-sm">
            Software Engineer &middot; AI &middot; Full-Stack
          </p>
        </div>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.12] bg-transparent px-3 py-2 text-xs font-mono text-white/60 transition-colors hover:bg-white/[0.06] hover:text-white/80 shrink-0"
        >
          <Download className="h-3.5 w-3.5" />
          PDF
        </a>
      </div>

      {/* Summary */}
      <section className="mb-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400/70 mb-3">
          Summary
        </h2>
        <p className="text-sm text-white/50 leading-relaxed">
          Software engineer building AI-native products and full-stack systems
          at Nurix.ai. Experienced in Python, LLMs, and modern web development.
          BITS Pilani graduate passionate about shipping products that leverage
          AI to solve real problems.
        </p>
      </section>

      {/* Experience */}
      <section className="mb-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400/70 mb-3">
          Experience
        </h2>
        <div className="space-y-6">
          {experience.map((exp) => (
            <div key={exp.company}>
              <div className="flex items-start justify-between gap-2 mb-1">
                <div>
                  <h3 className="text-sm font-semibold text-white/80">
                    {exp.role}
                  </h3>
                  <p className="text-xs text-white/40">{exp.company}</p>
                </div>
                <span className="font-mono text-[10px] text-white/30 shrink-0">
                  {exp.period}
                </span>
              </div>
              <ul className="mt-2 space-y-1">
                {exp.points.map((point) => (
                  <li
                    key={point}
                    className="text-xs text-white/40 flex items-start gap-2"
                  >
                    <span className="text-emerald-500/50 mt-0.5 shrink-0">
                      -
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mb-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400/70 mb-3">
          Education
        </h2>
        <div className="space-y-6">
          {education.map((edu) => (
            <div key={edu.school}>
              <div className="flex items-start justify-between gap-2 mb-1">
                <div>
                  <h3 className="text-sm font-semibold text-white/80">
                    {edu.degree}
                  </h3>
                  <p className="text-xs text-white/40">{edu.school}</p>
                </div>
                <span className="font-mono text-[10px] text-white/30 shrink-0">
                  {edu.period}
                </span>
              </div>
              <ul className="mt-2 space-y-1">
                {edu.points.map((point) => (
                  <li
                    key={point}
                    className="text-xs text-white/40 flex items-start gap-2"
                  >
                    <span className="text-emerald-500/50 mt-0.5 shrink-0">
                      -
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mb-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400/70 mb-3">
          Skills
        </h2>
        <div className="space-y-3">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <p className="text-xs text-white/30 mb-1.5 font-mono">
                {category}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {items.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="border-white/[0.08] text-white/40 text-[10px] font-mono"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mb-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400/70 mb-3">
          Projects
        </h2>
        <div className="space-y-3">
          {projects.map((proj) => (
            <Link
              key={proj.name}
              href={proj.href}
              className="block rounded-lg border border-white/[0.06] bg-white/[0.02] p-4 transition-all hover:border-white/[0.12] hover:bg-white/[0.04]"
            >
              <h3 className="text-sm font-semibold text-white/80 mb-1">
                {proj.name}
              </h3>
              <p className="text-xs text-white/40">{proj.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
