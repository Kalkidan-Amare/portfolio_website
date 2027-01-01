"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillGroups } from "@/lib/data/skills";
import { capabilities } from "@/lib/data/capabilities";
import { Section, SectionHeading } from "@/components/ui/section";
import { Stagger, StaggerItem } from "@/components/animations/stagger";
import { cn } from "@/lib/utils";

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Capabilities"
        title="What I bring to a system."
        description="Not a checklist of logos — the capabilities I've built by shipping real software. Select a card to see how I apply it."
      />

      {/* Capability cards */}
      <CapabilityGrid />

      {/* Grouped tech stack */}
      <div className="mt-16">
        <h3 className="mb-6 text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Technology
        </h3>
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <StaggerItem key={group.category}>
              <div className="h-full rounded-2xl border border-overlay/[0.06] bg-surface/50 p-5 transition-colors hover:border-overlay/[0.12]">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-overlay/[0.08] bg-surface-raised text-primary">
                    <group.icon className="size-[18px]" />
                  </span>
                  <h4 className="text-sm font-semibold">{group.category}</h4>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  {group.blurb}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-overlay/[0.06] bg-overlay/[0.02] px-2 py-0.5 text-[0.72rem] text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}

function CapabilityGrid() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {capabilities.map((cap, i) => {
        const isOpen = active === i;
        return (
          <button
            key={cap.title}
            type="button"
            onClick={() => setActive(isOpen ? null : i)}
            aria-expanded={isOpen}
            className={cn(
              "group rounded-2xl border p-5 text-left transition-all duration-300",
              isOpen
                ? "border-primary/30 bg-primary/[0.05]"
                : "border-overlay/[0.06] bg-surface/50 hover:border-overlay/[0.12] hover:bg-surface-raised/60"
            )}
          >
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-overlay/[0.08] bg-surface-raised text-primary">
                <cap.icon className="size-5" />
              </span>
              <div className="min-w-0">
                <h4 className="font-semibold">{cap.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  {cap.description}
                </p>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: "auto", opacity: 1, marginTop: 12 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden text-sm leading-relaxed text-muted-foreground"
                    >
                      {cap.detail}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
