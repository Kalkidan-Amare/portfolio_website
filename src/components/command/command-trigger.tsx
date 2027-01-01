"use client";

import { Search } from "lucide-react";
import { openCommandPalette } from "@/lib/command-bus";
import { cn } from "@/lib/utils";

export function CommandTrigger({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => openCommandPalette()}
      aria-label="Open command palette"
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-overlay/[0.08] bg-overlay/[0.02] py-1.5 pl-3 pr-2 text-sm text-muted-foreground transition-colors hover:border-overlay/[0.14] hover:text-foreground",
        className
      )}
    >
      <Search className="size-3.5" />
      <span className="hidden lg:inline">Search…</span>
      <kbd className="hidden items-center gap-0.5 rounded border border-overlay/[0.1] px-1.5 py-0.5 font-mono text-[0.65rem] lg:inline-flex">
        ⌘K
      </kbd>
    </button>
  );
}
