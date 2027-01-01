import { highlight } from "@/lib/highlight";
import { CopyButton } from "./copy-button";
import { cn } from "@/lib/utils";

interface CodeBlockViewProps {
  /** Pre-highlighted HTML from `highlight()`. */
  html: string;
  code: string;
  language: string;
  title?: string;
  className?: string;
}

/** Presentational, synchronous — renders already-highlighted HTML. */
export function CodeBlockView({
  html,
  code,
  language,
  title,
  className,
}: CodeBlockViewProps) {
  return (
    <figure
      className={cn(
        "dark overflow-hidden rounded-xl border border-overlay/[0.08] bg-[#0d1117] text-foreground",
        className
      )}
    >
      <figcaption className="flex items-center justify-between border-b border-overlay/[0.06] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-overlay/[0.12]" />
            <span className="h-2.5 w-2.5 rounded-full bg-overlay/[0.12]" />
            <span className="h-2.5 w-2.5 rounded-full bg-overlay/[0.12]" />
          </span>
          <span className="ml-2 font-mono text-xs text-muted-foreground">
            {title ?? language}
          </span>
        </div>
        <CopyButton value={code} />
      </figcaption>
      <div
        className="overflow-x-auto px-4 py-4 text-[0.82rem] leading-relaxed [&_.shiki-pre]:!bg-transparent [&_code]:font-mono"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </figure>
  );
}

interface CodeBlockProps {
  code: string;
  language: string;
  title?: string;
  className?: string;
}

/** Async server component: highlights at build time, then renders the view. */
export async function CodeBlock({ code, language, title, className }: CodeBlockProps) {
  const html = await highlight(code, language);
  return (
    <CodeBlockView
      html={html}
      code={code}
      language={language}
      title={title}
      className={className}
    />
  );
}
