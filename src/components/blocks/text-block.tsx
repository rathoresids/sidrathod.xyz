import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function TextBlock({ markdown }: { markdown: string }) {
  return (
    <div className="prose prose-sm dark:prose-invert max-w-none font-mono prose-p:text-sm prose-p:leading-relaxed prose-pre:bg-muted prose-code:text-emerald-400 prose-p:text-white/70 prose-headings:text-white/90 prose-strong:text-white/90 prose-li:text-white/70 prose-li:text-sm prose-a:text-emerald-400 prose-p:my-1.5 prose-headings:my-2">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
    </div>
  );
}
