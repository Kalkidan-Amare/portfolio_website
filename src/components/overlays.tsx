"use client";

import dynamic from "next/dynamic";

/**
 * Interactive overlays (command palette, terminal, easter eggs) are loaded
 * client-side after hydration. They're never needed for first paint, so
 * deferring them keeps cmdk and their motion code out of the critical bundle.
 */
const CommandPalette = dynamic(
  () => import("@/components/command/command-palette").then((m) => m.CommandPalette),
  { ssr: false }
);
const Terminal = dynamic(
  () => import("@/components/easter-eggs/terminal").then((m) => m.Terminal),
  { ssr: false }
);
const EasterEggs = dynamic(
  () => import("@/components/easter-eggs/easter-eggs").then((m) => m.EasterEggs),
  { ssr: false }
);

interface Item {
  slug: string;
  name: string;
}

export function Overlays({
  projects,
  posts,
}: {
  projects: Item[];
  posts: Item[];
}) {
  return (
    <>
      <CommandPalette projects={projects} posts={posts} />
      <Terminal />
      <EasterEggs />
    </>
  );
}
