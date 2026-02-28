export type SourceKind = "bio" | "timeline" | "project" | "blog";

export interface Source {
  id: string;
  title: string;
  kind: SourceKind;
  text: string;
  tags?: string[];
}

export interface ProjectMeta {
  id: string;
  title: string;
  slug: string;
  summary: string;
  tags: string[];
  tech: string[];
  outcomes: string[];
  featured: boolean;
}

export interface BlogMeta {
  id: string;
  title: string;
  slug: string;
  summary: string;
  tags: string[];
  publishedAt: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export interface LinkItem {
  label: string;
  url: string;
  icon?: string;
}

export interface PublicKB {
  projects: ProjectMeta[];
  blogs: BlogMeta[];
  timeline: TimelineEntry[];
  links: LinkItem[];
}

export interface ServerKB {
  sources: Source[];
}
