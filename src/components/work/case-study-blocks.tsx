import { ArrowDown, ArrowRight } from "lucide-react";
import type { Metric, TechChoice, TimelineEntry, Tradeoff } from "@/types";
import { cn } from "@/lib/utils";

/** Section wrapper with a numbered eyebrow, for the design-review rhythm. */
export function CaseSection({
  index,
  title,
  children,
  className,
}: {
  index?: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("scroll-mt-28", className)}>
      <h2
        id={title.toLowerCase().replace(/\s+/g, "-")}
        className="flex items-baseline gap-3 text-xl font-semibold tracking-tight sm:text-2xl"
      >
        {index && (
          <span className="font-mono text-sm text-primary/70">{index}</span>
        )}
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-pretty leading-relaxed text-muted-foreground">{children}</p>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-muted-foreground">
          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function MetricsRow({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.04] sm:grid-cols-3">
      {metrics.map((m) => (
        <div key={m.label} className="bg-surface/70 p-4">
          <p className="text-lg font-semibold text-gradient-accent">{m.value}</p>
          <p className="mt-1 text-xs leading-tight text-muted-foreground">
            {m.label}
          </p>
        </div>
      ))}
    </div>
  );
}

/** Vertical request/data flow — the system diagram, in prose-friendly form. */
export function FlowDiagram({ steps }: { steps: string[] }) {
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-surface/40 p-6">
      <ol className="flex flex-col gap-0">
        {steps.map((step, i) => (
          <li key={step} className="flex flex-col items-center">
            <div className="flex w-full max-w-md items-center gap-3 rounded-xl border border-white/[0.08] bg-surface-raised/70 px-4 py-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-primary/25 bg-primary/[0.08] font-mono text-xs text-primary">
                {i + 1}
              </span>
              <span className="text-sm font-medium">{step}</span>
            </div>
            {i < steps.length - 1 && (
              <ArrowDown className="my-1.5 size-4 text-muted-foreground/50" aria-hidden />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function TechChoiceTable({ choices }: { choices: TechChoice[] }) {
  return (
    <div className="divide-y divide-white/[0.06] overflow-hidden rounded-xl border border-white/[0.06]">
      {choices.map((c) => (
        <div key={c.tech} className="grid gap-1 p-4 sm:grid-cols-[160px_1fr] sm:gap-4">
          <div className="font-mono text-sm text-primary">{c.tech}</div>
          <p className="text-sm leading-relaxed text-muted-foreground">{c.why}</p>
        </div>
      ))}
    </div>
  );
}

export function TradeoffCards({ tradeoffs }: { tradeoffs: Tradeoff[] }) {
  return (
    <div className="grid gap-4">
      {tradeoffs.map((t) => (
        <div
          key={t.decision}
          className="rounded-xl border border-white/[0.06] bg-surface/40 p-5"
        >
          <p className="font-medium">{t.decision}</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-emerald-500/15 bg-emerald-500/[0.05] p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-400">
                Gained
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{t.gained}</p>
            </div>
            <div className="rounded-lg border border-amber-500/15 bg-amber-500/[0.05] p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-400">
                Cost
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{t.cost}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TimelineRail({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative space-y-5 border-l border-white/[0.08] pl-6">
      {entries.map((e) => (
        <li key={e.phase} className="relative">
          <span className="absolute -left-[1.6rem] top-1 flex h-3 w-3 items-center justify-center rounded-full border border-primary/40 bg-background">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          </span>
          <p className="font-medium">{e.phase}</p>
          <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
            {e.detail}
          </p>
        </li>
      ))}
    </ol>
  );
}

/** Emphasis callout — the "here's the key insight" block. */
export function Callout({
  label = "Key decision",
  children,
}: {
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 rounded-xl border border-primary/20 bg-primary/[0.05] p-5">
      <ArrowRight className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          {label}
        </p>
        <p className="mt-1 leading-relaxed text-muted-foreground">{children}</p>
      </div>
    </div>
  );
}
