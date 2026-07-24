import { projects } from "@/lib/data/projects";
import { getAllPosts } from "@/lib/blog";
import { Overlays } from "@/components/overlays";

/**
 * Server component: gathers searchable data and hands it to the client
 * overlays (command palette, terminal, easter eggs), which are lazy-loaded.
 */
export function CommandRoot() {
  const projectItems = projects.map((p) => ({ slug: p.slug, name: p.name }));
  const postItems = getAllPosts().map((p) => ({ slug: p.slug, name: p.title }));

  return <Overlays projects={projectItems} posts={postItems} />;
}
