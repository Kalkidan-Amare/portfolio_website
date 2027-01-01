import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { PostMeta } from "@/types/blog";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/format";

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col rounded-2xl border border-overlay/[0.07] bg-surface/50 p-6 transition-all duration-300 hover:border-overlay/[0.14] hover:bg-surface-raised/60"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
        <Badge className="border-primary/20 bg-primary/[0.08] text-primary">
          {post.category}
        </Badge>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span className="flex items-center gap-1">
          <Clock className="size-3" /> {post.readingTime}
        </span>
      </div>
      <h2 className="mt-4 text-lg font-semibold leading-snug transition-colors group-hover:text-primary">
        {post.title}
      </h2>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {post.description}
      </p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
        Read
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
