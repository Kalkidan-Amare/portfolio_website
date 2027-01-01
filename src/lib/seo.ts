import type { Metadata } from "next";
import { site } from "@/lib/data/site";

/** Share image for pages that don't generate their own. */
export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: site.name,
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Kalkidan Amare",
    "Full-Stack Software Engineer",
    "Backend Engineer",
    "Distributed Systems",
    "Microservices",
    "Kafka",
    "Spring Boot",
    "Go",
    "TypeScript",
    "Node.js",
    "React",
    "AI Systems",
    "Explainable AI",
    "Addis Ababa",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.description,
    images: [defaultOgImage],
  },
  // Title, description and image follow each page's Open Graph values.
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

/** JSON-LD Person + WebSite structured data. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: "Full-Stack Software Engineer",
    description: site.description,
    url: site.url,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Addis Ababa",
      addressCountry: "ET",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Addis Ababa Science and Technology University",
    },
    knowsAbout: [
      "Full-Stack Development",
      "Backend Engineering",
      "Distributed Systems",
      "Software Architecture",
      "Microservices",
      "Artificial Intelligence",
      "Explainable AI",
    ],
    sameAs: [site.github, site.linkedin],
  };
}

/** BreadcrumbList structured data. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

/** CreativeWork/SoftwareSourceCode structured data for a project case study. */
export function projectJsonLd(project: {
  name: string;
  tagline: string;
  slug: string;
  stack: string[];
  year: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.tagline,
    url: `${site.url}/work/${project.slug}`,
    author: { "@type": "Person", name: site.name, url: site.url },
    keywords: project.stack.join(", "),
    dateCreated: project.year.slice(0, 4),
  };
}

/** Article/BlogPosting structured data for a blog post. */
export function articleJsonLd(post: {
  title: string;
  description: string;
  slug: string;
  date: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: `${site.url}/blog/${post.slug}`,
    datePublished: post.date,
    dateModified: post.date,
    articleSection: post.category,
    author: { "@type": "Person", name: site.name, url: site.url },
    publisher: { "@type": "Person", name: site.name },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };
}
