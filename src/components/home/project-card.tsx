"use client";

import Link from "next/link";
import { ArrowUpRight, BookOpen, Github, Layers } from "lucide-react";
import type { Project } from "@/types";
import { TiltCard } from "@/components/animations/tilt-card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const statusStyles: Record<Project["status"], string> = {
  production: "border-success/25 bg-success/[0.08] text-success",
  research: "border-purple/30 bg-purple/[0.1] text-purple",
  active: "border-primary/25 bg-primary/[0.08] text-primary",
  archived: "border-overlay/[0.1] bg-overlay/[0.03] text-muted-foreground",
};

const statusLabel: Record<Project["status"], string> = {
  production: "In Production",
  research: "Research",
  active: "Active",
  archived: "Archived",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Dialog>
      <TiltCard className="group h-full" max={4}>
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-overlay/[0.07] bg-surface/60 transition-colors duration-300 group-hover:border-overlay/[0.14]">
          {/* Architecture preview strip */}
          <div className="relative h-36 overflow-hidden border-b border-overlay/[0.06] bg-gradient-to-br from-surface-raised to-surface">
            <div className="absolute inset-0 grid-overlay opacity-40" />
            <ArchPreview stack={project.stack} />
            <span
              className={cn(
                "absolute left-4 top-4 rounded-full border px-2.5 py-0.5 text-[0.7rem] font-medium",
                statusStyles[project.status]
              )}
            >
              {statusLabel[project.status]}
            </span>
            <span className="absolute right-4 top-4 font-mono text-xs text-muted-foreground">
              {project.year}
            </span>
          </div>

          <div className="flex flex-1 flex-col p-5">
            <h3 className="text-lg font-semibold">{project.name}</h3>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
              {project.tagline}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.slice(0, 4).map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
              {project.stack.length > 4 && (
                <Badge>+{project.stack.length - 4}</Badge>
              )}
            </div>

            <div className="mt-5 flex items-center gap-3 border-t border-overlay/[0.06] pt-4">
              <DialogTrigger className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary">
                <Layers className="size-4" /> Case study
              </DialogTrigger>
              {project.links?.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  aria-label={`${project.name} on GitHub`}
                >
                  <Github className="size-4" /> Code
                </a>
              )}
            </div>
          </div>
        </div>
      </TiltCard>

      <DialogContent>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-[0.7rem] font-medium",
              statusStyles[project.status]
            )}
          >
            {statusLabel[project.status]}
          </span>
          <span className="text-xs text-muted-foreground">
            {project.domain} · {project.year}
          </span>
        </div>
        <DialogTitle>{project.name}</DialogTitle>
        <DialogDescription>{project.tagline}</DialogDescription>

        {project.metrics && (
          <div className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-overlay/[0.06] bg-overlay/[0.04]">
            {project.metrics.map((m) => (
              <div key={m.label} className="bg-surface p-3 text-center">
                <p className="text-sm font-semibold text-gradient-accent">
                  {m.value}
                </p>
                <p className="mt-0.5 text-[0.7rem] leading-tight text-muted-foreground">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        )}

        <CaseSection title="Problem">{project.problem}</CaseSection>
        <CaseSection title="Solution">{project.solution}</CaseSection>

        <div>
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Architecture
          </h4>
          <ul className="space-y-1.5">
            {project.architecture.map((a) => (
              <li key={a} className="flex gap-2.5 text-sm text-muted-foreground">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                {a}
              </li>
            ))}
          </ul>
        </div>

        <CaseSection title="Hardest part">{project.challenges}</CaseSection>

        <div className="flex flex-wrap gap-1.5 border-t border-overlay/[0.06] pt-4">
          {project.stack.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {project.caseStudy && (
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              <BookOpen className="size-4" /> Read full case study
            </Link>
          )}
          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
            >
              <Github className="size-4" /> View code
            </a>
          )}
          {project.links?.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowUpRight className="size-4" /> Live demo
            </a>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function CaseSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        {title}
      </h4>
      <p className="text-sm leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}

/** Tiny abstract "architecture" motif built from the stack list. */
function ArchPreview({ stack }: { stack: string[] }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-2 px-6 opacity-70">
      {stack.slice(0, 4).map((_, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-overlay/[0.1] bg-surface-raised/80">
            <span className="h-2 w-2 rounded-sm bg-primary/70" />
          </span>
          {i < Math.min(stack.length, 4) - 1 && (
            <span className="h-px w-4 bg-gradient-to-r from-primary/50 to-purple/50" />
          )}
        </div>
      ))}
    </div>
  );
}
