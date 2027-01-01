"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { architectureNodes } from "@/lib/data/architecture";
import { Section, SectionHeading } from "@/components/ui/section";
import { cn } from "@/lib/utils";

/**
 * "How I approach architecture" — an interactive vertical stack of layers.
 * Hover/focus a node to see the reasoning. Rare in portfolios; shows systems
 * thinking directly.
 */
export function Systems() {
  const [active, setActive] = useState<string>(architectureNodes[0]!.id);
  const activeNode =
    architectureNodes.find((n) => n.id === active) ?? architectureNodes[0]!;

  return (
    <Section id="systems">
      <SectionHeading
        eyebrow="System Design"
        title="How I approach architecture."
        description="A reference architecture I reason in — request enters at the edge, flows through services and messaging, and everything underneath is observable and automated. Select a layer to see why it's there."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        {/* Node stack */}
        <div className="flex flex-col gap-2">
          {architectureNodes.map((node, i) => {
            const isActive = node.id === active;
            return (
              <div key={node.id} className="flex flex-col items-stretch">
                <button
                  type="button"
                  onMouseEnter={() => setActive(node.id)}
                  onFocus={() => setActive(node.id)}
                  onClick={() => setActive(node.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "group relative flex items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-all duration-300",
                    isActive
                      ? "border-primary/40 bg-primary/[0.07]"
                      : "border-overlay/[0.06] bg-surface/50 hover:border-overlay/[0.12]"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full transition-colors",
                        isActive ? "bg-primary" : "bg-muted-foreground/40"
                      )}
                    />
                    <span className="text-sm font-medium">{node.label}</span>
                  </div>
                  <span className="font-mono text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                    {node.layer}
                  </span>
                </button>
                {i < architectureNodes.length - 1 && (
                  <span
                    aria-hidden
                    className="ml-[1.35rem] h-2 w-px bg-overlay/[0.08]"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Detail panel */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-overlay/[0.08] bg-surface/70 p-8"
          >
            <span className="eyebrow">
              <span className="h-px w-6 bg-primary/60" />
              {activeNode.layer} Layer
            </span>
            <h3 className="mt-4 text-2xl font-semibold">{activeNode.label}</h3>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              {activeNode.description}
            </p>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
