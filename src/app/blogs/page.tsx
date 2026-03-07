import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getAllBlogs } from "@/lib/content/mdx";
import { BlogCard } from "@/components/layout/blog-card";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing on AI, engineering, and technology.",
};

export default function BlogsPage() {
  const blogs = getAllBlogs();

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 pt-20">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <h1 className="text-3xl font-bold mb-2">Blog</h1>
      <p className="text-muted-foreground mb-8">
        Thoughts on AI, engineering, and building things.
      </p>

      <div className="grid gap-4">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>

      {blogs.length === 0 && (
        <p className="text-muted-foreground text-center py-12">
          No posts yet. Check back soon!
        </p>
      )}
    </div>
  );
}
