import { cn } from "@/lib/utils";

/** Monogram mark — a "K" formed from stacked system layers. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-overlay/[0.08] bg-surface-raised",
        className
      )}
      aria-hidden
    >
      <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/20 to-purple/20" />
      <span className="relative font-mono text-sm font-bold text-foreground">
        K
      </span>
    </span>
  );
}
