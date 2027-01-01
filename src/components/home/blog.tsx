import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { formatDate } from "@/lib/format";
import { Section, SectionHeading } from "@/components/ui/section";
import { Stagger, StaggerItem } from "@/components/animations/stagger";
import { Badge } from "@/components/ui/badge";

export function Blog() {
  const posts = getAllPosts().slice(0, 4);

  return (
    <Section id="writing">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          className="mb-0"
          eyebrow="Writing"
          title="Notes on the systems I build."
          description="Practical notes on messaging with Kafka, caching with Redis, and service boundaries."
        />
        <Link
          href="/blog"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary"
        >
          All posts
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      <Stagger className="mt-14 grid gap-4 md:grid-cols-2">
        {posts.map((post) => (
          <StaggerItem key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-overlay/[0.06] bg-surface/50 p-5 transition-colors hover:border-overlay/[0.12]"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
                <Badge>{post.category}</Badge>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span className="flex items-center gap-1">
                  <Clock className="size-3" /> {post.readingTime}
                </span>
              </div>
              <h3 className="mt-3 font-medium transition-colors group-hover:text-primary">
                {post.title}
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {post.description}
              </p>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
