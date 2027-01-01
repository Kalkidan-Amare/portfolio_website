import { MDXRemote } from "next-mdx-remote/rsc";
import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import type { AnchorHTMLAttributes } from "react";

const components: MDXComponents = {
  h2: (props) => (
    <h2 className="mt-12 scroll-mt-28 text-2xl font-semibold tracking-tight" {...props} />
  ),
  h3: (props) => (
    <h3 className="mt-8 scroll-mt-28 text-xl font-semibold tracking-tight" {...props} />
  ),
  p: (props) => <p className="mt-5 leading-relaxed text-muted-foreground" {...props} />,
  ul: (props) => <ul className="mt-5 space-y-2 pl-1" {...props} />,
  ol: (props) => <ol className="mt-5 list-decimal space-y-2 pl-5" {...props} />,
  li: (props) => (
    <li
      className="leading-relaxed text-muted-foreground marker:text-primary/60 [&>ul]:mt-2"
      {...props}
    />
  ),
  a: ({ href = "#", ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const external = href.startsWith("http");
    return (
      <Link
        href={href}
        className="font-medium text-primary underline-offset-4 hover:underline"
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      />
    );
  },
  blockquote: (props) => (
    <blockquote
      className="mt-6 border-l-2 border-primary/50 pl-5 text-foreground/90 [&>p]:text-foreground/90"
      {...props}
    />
  ),
  strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
  // Inline code (block code is handled by rehype-pretty-code -> figure/pre).
  code: (props) => {
    const isBlock =
      typeof props.className === "string" && props.className.includes("language-");
    if (isBlock) return <code {...props} />;
    return (
      <code
        className="rounded-md border border-overlay/[0.08] bg-overlay/[0.04] px-1.5 py-0.5 font-mono text-[0.85em] text-foreground"
        {...props}
      />
    );
  },
  hr: () => <hr className="my-10 border-overlay/[0.08]" />,
};

const prettyCodeOptions = {
  theme: "github-dark-default",
  keepBackground: false,
} as const;

export function MdxContent({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [
            rehypeSlug,
            [rehypePrettyCode, prettyCodeOptions],
            [rehypeAutolinkHeadings, { behavior: "wrap" }],
          ],
        },
      }}
    />
  );
}
