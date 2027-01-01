"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Mail } from "lucide-react";
import { site } from "@/lib/data/site";
import { availabilityFor } from "@/lib/data/availability";
import { Button } from "@/components/ui/button";
import { ResumeButton } from "@/components/ui/resume-button";
import { Magnetic } from "@/components/animations/magnetic";
import { HeroArchitecture } from "./hero-architecture";
import { DevCard } from "./dev-card";
import { LocalTime } from "./local-time";

const roles = [
  "Backend Engineer",
  "Full-Stack Developer",
  "Software Architect",
  "AI Systems · Research",
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pb-16 pt-28"
    >
      <HeroArchitecture />

      <div className="relative mx-auto grid w-full max-w-content items-center gap-12 lg:grid-cols-[1.35fr_1fr]">
        <motion.div variants={container} initial="hidden" animate="visible">
          {/* Availability line */}
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-overlay/[0.08] bg-overlay/[0.02] px-3.5 py-1.5 text-xs text-muted-foreground backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-success" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            Available for engineering roles & research
            <span className="hidden text-muted-foreground/60 sm:inline">
              · {site.location} · <LocalTime /> local
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            Building scalable software{" "}
            <span className="text-gradient-accent">systems</span> from idea to
            production.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            I&apos;m {site.firstName} — a software engineer focused on backend
            and distributed systems. I design architectures, build resilient
            services, optimize the hot paths, and turn research into
            production-ready products across the whole lifecycle.
          </motion.p>

          {/* Role line */}
          <motion.div
            variants={item}
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground"
          >
            {roles.map((r, i) => (
              <span key={r} className="flex items-center gap-3">
                {i > 0 && <span className="text-primary/50">•</span>}
                {r}
              </span>
            ))}
          </motion.div>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button asChild size="lg">
                <a href="#work">
                  View Projects <ArrowUpRight className="size-4" />
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <ResumeButton size="lg" variant="secondary" />
            </Magnetic>
            <div className="flex items-center gap-1">
              <Button asChild size="icon" variant="ghost" aria-label="GitHub">
                <a href={site.github} target="_blank" rel="noopener noreferrer">
                  <Github className="size-5" />
                </a>
              </Button>
              <Button asChild size="icon" variant="ghost" aria-label="Email">
                <a href={`mailto:${site.email}`}>
                  <Mail className="size-5" />
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Available-for chips */}
          <motion.div variants={item} className="mt-10">
            <p className="mb-3 text-xs uppercase tracking-[0.18em] text-muted-foreground/70">
              Available for
            </p>
            <div className="flex flex-wrap gap-2">
              {availabilityFor.map((a) => (
                <span
                  key={a}
                  className="rounded-full border border-overlay/[0.07] bg-overlay/[0.02] px-3 py-1 text-xs text-muted-foreground"
                >
                  {a}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <DevCard />
        </motion.div>
      </div>
    </section>
  );
}
