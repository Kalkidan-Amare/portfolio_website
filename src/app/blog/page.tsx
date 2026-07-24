import type { Metadata } from "next";
import { getAllPosts, getCategories } from "@/lib/blog";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Reveal } from "@/components/animations/reveal";
import { BlogIndex } from "@/components/blog/blog-index";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Writing — Engineering Notes",
  description:
    "Deep dives on backend engineering, distributed systems, Kafka, caching, architecture, and AI in production by Kalkidan Amare.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/rss.xml" } },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getCategories();

  return (
    <div className="mx-auto max-w-content px-6 pb-24 pt-28 md:pt-36">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Writing", path: "/blog" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${site.name} — Engineering Notes`,
          url: `${site.url}/blog`,
          author: { "@type": "Person", name: site.name },
        }}
      />
      <Breadcrumb items={[{ name: "Home", path: "/" }, { name: "Writing", path: "/blog" }]} />

      <Reveal>
        <span className="eyebrow">
          <span className="h-px w-6 bg-primary/60" />
          Writing
        </span>
        <h1 className="mt-4 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          Engineering notes.
        </h1>
        <p className="mt-5 max-w-xl text-pretty leading-relaxed text-muted-foreground md:text-lg">
          Practical writing on the systems I work with — distributed messaging,
          caching, architecture, performance, and shipping AI to production.
        </p>
      </Reveal>

      <div className="mt-12">
        <BlogIndex posts={posts} categories={categories} />
      </div>
    </div>
  );
}
