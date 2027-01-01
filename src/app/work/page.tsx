import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data/projects";
import { statusLabel } from "@/lib/format";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Reveal } from "@/components/animations/reveal";
import { Stagger, StaggerItem } from "@/components/animations/stagger";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/lib/data/site";
import { breadcrumbJsonLd, defaultOgImage } from "@/lib/seo";

const title = "Work — Engineering Case Studies";
const description =
  "Case studies by Kalkidan Amare: payments, legacy modernization, applied AI, fintech and ERP systems, with the problem, the design and the parts that matter.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    url: "/work",
    siteName: site.name,
    title,
    description,
    images: [defaultOgImage],
  },
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-content px-6 pb-24 pt-28 md:pt-36">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />
      <Breadcrumb items={[{ name: "Home", path: "/" }, { name: "Work", path: "/work" }]} />

      <Reveal>
        <span className="eyebrow">
          <span className="h-px w-6 bg-primary/60" />
          Case Studies
        </span>
        <h1 className="mt-4 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          Work I can walk you through.
        </h1>
        <p className="mt-5 max-w-xl text-pretty leading-relaxed text-muted-foreground md:text-lg">
          Current work, past roles, research and team projects. Each page covers
          the problem, the solution and how the pieces fit together.
        </p>
      </Reveal>

      <Stagger className="mt-14 flex flex-col gap-4">
        {projects.map((project) => (
          <StaggerItem key={project.slug}>
            <Link
              href={`/work/${project.slug}`}
              className="group flex flex-col gap-4 rounded-2xl border border-overlay/[0.07] bg-surface/50 p-6 transition-all duration-300 hover:border-overlay/[0.14] hover:bg-surface-raised/60 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h2 className="text-xl font-semibold">{project.name}</h2>
                  <Badge className="border-primary/20 bg-primary/[0.08] text-primary">
                    {statusLabel[project.status]}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {project.year}
                  </span>
                </div>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {project.tagline}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-primary">
                Read case study
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
