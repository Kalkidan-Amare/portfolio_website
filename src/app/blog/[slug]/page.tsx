import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { getPost, getPostSlugs, getRelatedPosts } from "@/lib/blog";
import { formatDate } from "@/lib/format";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MdxContent } from "@/components/blog/mdx-content";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { ShareButtons } from "@/components/blog/share-buttons";
import { PostCard } from "@/components/blog/post-card";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/lib/data/site";
import { articleJsonLd, breadcrumbJsonLd, defaultOgImage } from "@/lib/seo";

/** Unknown slugs answer 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${post.slug}`,
      siteName: site.name,
      title: post.title,
      description: post.description,
      images: [defaultOgImage],
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug);

  return (
    <div className="mx-auto max-w-content px-6 pb-24 pt-28 md:pt-36">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Writing", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd data={articleJsonLd(post)} />

      <Breadcrumb
        items={[
          { name: "Home", path: "/" },
          { name: "Writing", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />

      <div className="grid gap-12 lg:grid-cols-[1fr_16rem]">
        <article className="min-w-0 max-w-2xl">
          <header>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <Badge className="border-primary/20 bg-primary/[0.08] text-primary">
                {post.category}
              </Badge>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span className="flex items-center gap-1">
                <Clock className="size-3.5" /> {post.readingTime}
              </span>
            </div>
            <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              {post.description}
            </p>
            <div className="mt-6 flex items-center justify-between border-y border-overlay/[0.06] py-3">
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
              <ShareButtons slug={post.slug} title={post.title} />
            </div>
          </header>

          <div className="prose-mdx mt-8">
            <MdxContent source={post.content} />
          </div>

          <div className="mt-12 border-t border-overlay/[0.06] pt-8">
            <Button asChild variant="ghost" size="sm">
              <Link href="/blog">
                <ArrowLeft className="size-4" /> All posts
              </Link>
            </Button>
          </div>
        </article>

        {/* Sidebar TOC */}
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <TableOfContents items={post.toc} />
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-overlay/[0.06] pt-12">
          <h2 className="mb-6 text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Related reading
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
