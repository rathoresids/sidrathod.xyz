import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { ProjectMeta, BlogMeta } from "@/lib/kb/types";

const CONTENT_DIR = path.join(process.cwd(), "content");

function readMdxFile(filePath: string) {
  const raw = fs.readFileSync(filePath, "utf-8");
  return matter(raw);
}

// Projects
export function getProjectSlugs(): string[] {
  const dir = path.join(CONTENT_DIR, "projects");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getAllProjects(): (ProjectMeta & { content: string })[] {
  const dir = path.join(CONTENT_DIR, "projects");
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const { data, content } = readMdxFile(path.join(dir, f));
      return {
        id: data.id,
        title: data.title,
        slug: data.slug,
        summary: data.summary,
        tags: data.tags || [],
        tech: data.tech || [],
        outcomes: data.outcomes || [],
        featured: data.featured || false,
        content,
      };
    });
}

export function getProjectBySlug(
  slug: string
): (ProjectMeta & { content: string }) | null {
  const filePath = path.join(CONTENT_DIR, "projects", `${slug}.mdx`);

  // Also try matching by frontmatter slug
  const all = getAllProjects();
  const match = all.find(
    (p) => p.slug === slug || filePath.endsWith(`${slug}.mdx`)
  );
  return match ?? null;
}

// Blogs
export function getBlogSlugs(): string[] {
  const dir = path.join(CONTENT_DIR, "blogs");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getAllBlogs(): (BlogMeta & { content: string })[] {
  const dir = path.join(CONTENT_DIR, "blogs");
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const { data, content } = readMdxFile(path.join(dir, f));
      return {
        id: data.id,
        title: data.title,
        slug: data.slug,
        summary: data.summary,
        tags: data.tags || [],
        publishedAt: data.publishedAt,
        content,
      };
    })
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
}

export function getBlogBySlug(
  slug: string
): (BlogMeta & { content: string }) | null {
  const all = getAllBlogs();
  const match = all.find((b) => b.slug === slug);
  return match ?? null;
}
