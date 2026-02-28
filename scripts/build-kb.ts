import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type {
  Source,
  ProjectMeta,
  BlogMeta,
  TimelineEntry,
  LinkItem,
  PublicKB,
  ServerKB,
} from "../src/lib/kb/types";

const CONTENT_DIR = path.resolve(__dirname, "../content");
const OUT_DIR = path.resolve(__dirname, "../src/lib/kb");

function readMdx(filePath: string) {
  const raw = fs.readFileSync(filePath, "utf-8");
  return matter(raw);
}

function stripMdx(content: string): string {
  return content
    .replace(/^---[\s\S]*?---/m, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/[#*_`>\[\]]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function buildProjects(): { metas: ProjectMeta[]; sources: Source[] } {
  const dir = path.join(CONTENT_DIR, "projects");
  if (!fs.existsSync(dir)) return { metas: [], sources: [] };

  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
  const metas: ProjectMeta[] = [];
  const sources: Source[] = [];

  for (const file of files) {
    const { data, content } = readMdx(path.join(dir, file));
    metas.push({
      id: data.id,
      title: data.title,
      slug: data.slug,
      summary: data.summary,
      tags: data.tags || [],
      tech: data.tech || [],
      outcomes: data.outcomes || [],
      featured: data.featured || false,
    });
    sources.push({
      id: data.id,
      title: data.title,
      kind: "project",
      text: `${data.title}\n${data.summary}\nTech: ${(data.tech || []).join(", ")}\nOutcomes: ${(data.outcomes || []).join("; ")}\n\n${stripMdx(content)}`,
      tags: data.tags,
    });
  }

  return { metas, sources };
}

function buildBlogs(): { metas: BlogMeta[]; sources: Source[] } {
  const dir = path.join(CONTENT_DIR, "blogs");
  if (!fs.existsSync(dir)) return { metas: [], sources: [] };

  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
  const metas: BlogMeta[] = [];
  const sources: Source[] = [];

  for (const file of files) {
    const { data, content } = readMdx(path.join(dir, file));
    metas.push({
      id: data.id,
      title: data.title,
      slug: data.slug,
      summary: data.summary,
      tags: data.tags || [],
      publishedAt: data.publishedAt,
    });
    sources.push({
      id: data.id,
      title: data.title,
      kind: "blog",
      text: `${data.title}\n${data.summary}\n\n${stripMdx(content)}`,
      tags: data.tags,
    });
  }

  // Sort by date descending
  metas.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return { metas, sources };
}

function buildBio(): Source | null {
  const filePath = path.join(CONTENT_DIR, "bio.mdx");
  if (!fs.existsSync(filePath)) return null;

  const { data, content } = readMdx(filePath);
  return {
    id: data.id || "bio:main",
    title: data.title || "Bio",
    kind: "bio",
    text: stripMdx(content),
  };
}

function buildTimeline(): {
  entries: TimelineEntry[];
  source: Source | null;
} {
  const filePath = path.join(CONTENT_DIR, "timeline.mdx");
  if (!fs.existsSync(filePath)) return { entries: [], source: null };

  const { data, content } = readMdx(filePath);
  const entries: TimelineEntry[] = data.timeline || [];

  return {
    entries,
    source: {
      id: data.id || "timeline:main",
      title: data.title || "Timeline",
      kind: "timeline",
      text:
        entries
          .map((e) => `${e.year}: ${e.title} - ${e.description}`)
          .join("\n") +
        "\n\n" +
        stripMdx(content),
    },
  };
}

function buildLinks(): LinkItem[] {
  const filePath = path.join(CONTENT_DIR, "links.json");
  if (!fs.existsSync(filePath)) return [];

  const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  return data.social || [];
}

function main() {
  console.log("Building knowledge base...");

  const projects = buildProjects();
  const blogs = buildBlogs();
  const bio = buildBio();
  const timeline = buildTimeline();
  const links = buildLinks();

  const publicKB: PublicKB = {
    projects: projects.metas,
    blogs: blogs.metas,
    timeline: timeline.entries,
    links,
  };

  const sources: Source[] = [
    ...(bio ? [bio] : []),
    ...(timeline.source ? [timeline.source] : []),
    ...projects.sources,
    ...blogs.sources,
  ];

  const serverKB: ServerKB = { sources };

  // Write outputs
  fs.writeFileSync(
    path.join(OUT_DIR, "kb.public.json"),
    JSON.stringify(publicKB, null, 2)
  );
  fs.writeFileSync(
    path.join(OUT_DIR, "kb.server.json"),
    JSON.stringify(serverKB, null, 2)
  );

  console.log(
    `✓ kb.public.json — ${projects.metas.length} projects, ${blogs.metas.length} blogs, ${timeline.entries.length} timeline entries, ${links.length} links`
  );
  console.log(`✓ kb.server.json — ${sources.length} sources`);
}

main();
