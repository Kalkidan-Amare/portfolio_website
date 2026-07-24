import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data/projects";
import { Section, SectionHeading } from "@/components/ui/section";
import { Stagger, StaggerItem } from "@/components/animations/stagger";
import { ProjectCard } from "./project-card";

export function Projects() {
  return (
    <Section id="work">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          className="mb-0"
          eyebrow="Selected Work"
          title="Systems I've designed and shipped."
          description="Each card opens a case study: the problem, the architecture, the hardest engineering decisions, and the results."
        />
      </div>

      <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <StaggerItem key={project.slug} className="h-full">
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </Stagger>

      <Link
        href="/work"
        className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-primary"
      >
        Read the full engineering case studies
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </Section>
  );
}
