import type { Metadata } from "next";
import { getAllPosts, getCategories } from "@/lib/blog";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Reveal } from "@/components/animations/reveal";
import { BlogIndex } from "@/components/blog/blog-index";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, defaultOgImage } from "@/lib/seo";
import { site } from "@/lib/data/site";

const title = "Writing — Engineering Notes";
const description =
  "Notes on backend engineering by Kalkidan Amare: Kafka, Redis caching, and microservice boundaries.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/rss.xml" } },
  openGraph: {
    type: "website",
    url: "/blog",
    siteName: site.name,
    title,
    description,
    images: [defaultOgImage],
  },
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
          Practical writing on backend systems: messaging with Kafka, caching with
          Redis, and drawing service boundaries that hold.
        </p>
      </Reveal>

      <div className="mt-12">
        <BlogIndex posts={posts} categories={categories} />
      </div>
    </div>
  );
}
