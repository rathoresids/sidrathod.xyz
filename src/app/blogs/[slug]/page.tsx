import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getBlogBySlug, getAllBlogs } from "@/lib/content/mdx";
import { MDXRemote } from "next-mdx-remote-client/rsc";
import { mdxComponents } from "@/components/mdx/mdx-components";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBlogs().map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) return { title: "Not Found" };

  return {
    title: blog.title,
    description: blog.summary,
  };
}

export default async function BlogPage({ params }: Props) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) notFound();

  const date = new Date(blog.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <Link
        href="/blogs"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        All posts
      </Link>

      <time
        dateTime={blog.publishedAt}
        className="text-sm text-muted-foreground"
      >
        {date}
      </time>
      <h1 className="text-3xl font-bold mt-1 mb-2">{blog.title}</h1>
      <p className="text-muted-foreground mb-4">{blog.summary}</p>

      <div className="flex flex-wrap gap-2 mb-8">
        {blog.tags.map((tag) => (
          <Badge key={tag} variant="secondary">
            {tag}
          </Badge>
        ))}
      </div>

      <article className="prose prose-sm dark:prose-invert max-w-none">
        <MDXRemote
          source={blog.content}
          components={mdxComponents}
          options={{
            mdxOptions: {
              rehypePlugins: [rehypeHighlight, rehypeSlug],
            },
          }}
        />
      </article>
    </div>
  );
}
