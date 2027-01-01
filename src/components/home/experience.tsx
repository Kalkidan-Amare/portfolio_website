"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { experiences } from "@/lib/data/experience";
import { Section, SectionHeading } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function Experience() {
  const [open, setOpen] = useState<number>(0);

  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've built real systems."
        description="Fintech, enterprise, product, and research — each one shipped to real users, teams, or academic collaboration."
      />

      <ol className="relative">
        {/* Vertical spine */}
        <span
          aria-hidden
          className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-primary/40 via-overlay/[0.08] to-transparent md:left-[calc(9rem+7px)]"
        />

        {experiences.map((exp, i) => {
          const isOpen = open === i;
          return (
            <li key={exp.company} className="relative pb-4">
              <div className="flex flex-col gap-2 md:flex-row md:gap-8">
                {/* Period (desktop rail) */}
                <div className="hidden w-36 shrink-0 pt-4 text-right md:block">
                  <span className="text-sm font-medium text-muted-foreground">
                    {exp.period}
                  </span>
                </div>

                {/* Dot */}
                <span className="absolute left-0 top-6 z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-primary/40 bg-background md:left-[9rem]">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                </span>

                {/* Card */}
                <div className="ml-7 flex-1 md:ml-8">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className={cn(
                      "group w-full rounded-2xl border border-overlay/[0.06] bg-surface/60 p-5 text-left transition-all duration-300 hover:border-overlay/[0.12] hover:bg-surface-raised/70",
                      isOpen && "border-overlay/[0.12] bg-surface-raised/70"
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <h3 className="text-lg font-semibold">{exp.company}</h3>
                          <Badge className="border-primary/20 bg-primary/[0.08] text-primary">
                            {exp.domain}
                          </Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {exp.role} · <span className="md:hidden">{exp.period} · </span>
                          {exp.location}
                        </p>
                      </div>
                      <ChevronDown
                        className={cn(
                          "mt-1 size-5 shrink-0 text-muted-foreground transition-transform duration-300",
                          isOpen && "rotate-180"
                        )}
                      />
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {exp.summary}
                    </p>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-4 space-y-2 border-t border-overlay/[0.06] pt-4">
                            {exp.highlights.map((h) => (
                              <li
                                key={h}
                                className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                              >
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                                {h}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {exp.stack.map((t) => (
                              <Badge key={t}>{t}</Badge>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
