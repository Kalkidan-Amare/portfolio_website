"use client";

import { Linkedin, Twitter } from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";
import { site } from "@/lib/data/site";

export function ShareButtons({ slug, title }: { slug: string; title: string }) {
  const url = `${site.url}/blog/${slug}`;
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="flex items-center gap-1">
      <span className="mr-1 text-xs text-muted-foreground">Share</span>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X / Twitter"
        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-overlay/[0.05] hover:text-foreground"
      >
        <Twitter className="size-4" />
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-overlay/[0.05] hover:text-foreground"
      >
        <Linkedin className="size-4" />
      </a>
      <CopyButton value={url} label="Copy link" className="h-8" />
    </div>
  );
}
