import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { Post, PostFrontmatter, PostMeta, TocItem } from "@/types/blog";

const BLOG_DIR = join(process.cwd(), "content", "blog");

function listFiles(): string[] {
  if (!existsSync(BLOG_DIR)) return [];
  return readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"));
}

/** Extract a table of contents from markdown h2/h3 headings. */
function extractToc(content: string): TocItem[] {
  const lines = content.split("\n");
  const toc: TocItem[] = [];
  let inFence = false;
  for (const line of lines) {
    if (line.trim().startsWith("```")) inFence = !inFence;
    if (inFence) continue;
    const match = /^(#{2,3})\s+(.*)$/.exec(line);
    if (!match) continue;
    const level = match[1]!.length;
    const text = match[2]!.trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
    toc.push({ id, text, level });
  }
  return toc;
}

function readPost(file: string): Post {
  const slug = file.replace(/\.mdx$/, "");
  const raw = readFileSync(join(BLOG_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const fm = data as PostFrontmatter;
  return {
    ...fm,
    slug,
    readingTime: readingTime(content).text,
    content,
    toc: extractToc(content),
  };
}

/** All published posts, newest first. Drafts excluded in production. */
export function getAllPosts(): PostMeta[] {
  return listFiles()
    .map((file) => {
      const post = readPost(file);
      const { content: _content, toc: _toc, ...meta } = post;
      return meta;
    })
    .filter((p) => process.env.NODE_ENV === "development" || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post | undefined {
  const file = `${slug}.mdx`;
  if (!listFiles().includes(file)) return undefined;
  return readPost(file);
}

export function getPostSlugs(): string[] {
  return getAllPosts().map((p) => p.slug);
}

export function getCategories(): string[] {
  return Array.from(new Set(getAllPosts().map((p) => p.category))).sort();
}

/** Up to `n` posts sharing a category or tag with the given post. */
export function getRelatedPosts(slug: string, n = 2): PostMeta[] {
  const all = getAllPosts();
  const current = all.find((p) => p.slug === slug);
  if (!current) return [];
  return all
    .filter((p) => p.slug !== slug)
    .map((p) => {
      const sharedTags = p.tags.filter((t) => current.tags.includes(t)).length;
      const sameCategory = p.category === current.category ? 2 : 0;
      return { post: p, score: sharedTags + sameCategory };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((x) => x.post);
}
