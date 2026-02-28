import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { BlogMeta } from "@/lib/kb/types";

export function BlogCard({ blog }: { blog: BlogMeta }) {
  const date = new Date(blog.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link href={`/blogs/${blog.slug}`}>
      <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
        <CardHeader>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <time dateTime={blog.publishedAt}>{date}</time>
          </div>
          <CardTitle className="text-base">{blog.title}</CardTitle>
          <CardDescription className="line-clamp-2">
            {blog.summary}
          </CardDescription>
          <div className="flex flex-wrap gap-1.5 pt-2">
            {blog.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardHeader>
      </Card>
    </Link>
  );
}
