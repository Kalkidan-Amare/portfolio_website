"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { principles } from "@/lib/data/principles";
import { Section, SectionHeading } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export function Philosophy() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="philosophy">
      <SectionHeading
        eyebrow="Engineering Philosophy"
        title="The principles behind every decision."
        description="Not tools I've used — the ideas I reach for when the trade-offs get hard."
      />

      <div className="divide-y divide-overlay/[0.06] border-y border-overlay/[0.06]">
        {principles.map((p, i) => {
          const isOpen = open === i;
          return (
            <div key={p.title}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="group flex w-full items-center gap-5 py-5 text-left"
              >
                <span className="font-mono text-sm text-muted-foreground/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "flex-1 text-lg font-medium transition-colors md:text-xl",
                    isOpen ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                  )}
                >
                  {p.title}
                </span>
                <Plus
                  className={cn(
                    "size-5 shrink-0 text-muted-foreground transition-transform duration-300",
                    isOpen && "rotate-45 text-primary"
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-6 pl-11 text-pretty text-base leading-relaxed text-muted-foreground">
                      {p.body}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
