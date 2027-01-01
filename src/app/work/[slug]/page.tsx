import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { getProject, projects } from "@/lib/data/projects";
import { highlight } from "@/lib/highlight";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CodeBlockView } from "@/components/ui/code-block";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, projectJsonLd } from "@/lib/seo";
import {
  BulletList,
  Callout,
  CaseSection,
  FlowDiagram,
  MetricsRow,
  Prose,
  TechChoiceTable,
  TimelineRail,
  TradeoffCards,
} from "@/components/work/case-study-blocks";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — Case Study`,
    description: project.tagline,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.name} — Case Study`,
      description: project.tagline,
      type: "article",
    },
  };
}

const statusLabel: Record<string, string> = {
  production: "In Production",
  research: "Research",
  active: "Active",
  archived: "Archived",
};

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || !project.caseStudy) notFound();

  const cs = project.caseStudy;
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];
  const snippetHtml = cs.snippet
    ? await highlight(cs.snippet.code, cs.snippet.language)
    : null;

  return (
    <article className="mx-auto max-w-3xl px-6 pb-24 pt-28 md:pt-36">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.name, path: `/work/${project.slug}` },
        ])}
      />
      <JsonLd data={projectJsonLd(project)} />

      <Breadcrumb
        items={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.name, path: `/work/${project.slug}` },
        ]}
      />

      {/* Header */}
      <header>
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="border-primary/20 bg-primary/[0.08] text-primary">
            {statusLabel[project.status]}
          </Badge>
          <span className="text-sm text-muted-foreground">
            {project.domain} · {project.year}
          </span>
        </div>
        <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          {project.name}
        </h1>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
          {project.tagline}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        {project.links?.github && (
          <div className="mt-6 flex gap-3">
            <Button asChild variant="secondary" size="sm">
              <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                <Github className="size-4" /> View code
              </a>
            </Button>
            {project.links.demo && (
              <Button asChild variant="secondary" size="sm">
                <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                  <ArrowUpRight className="size-4" /> Live demo
                </a>
              </Button>
            )}
          </div>
        )}
      </header>

      {project.metrics && (
        <div className="mt-10">
          <MetricsRow metrics={project.metrics} />
        </div>
      )}

      <div className="mt-14 space-y-14">
        <CaseSection index="01" title="Overview">
          <Prose>{cs.overview}</Prose>
        </CaseSection>

        <CaseSection index="02" title="Problem">
          <Prose>{project.problem}</Prose>
        </CaseSection>

        <CaseSection index="03" title="Constraints">
          <BulletList items={cs.constraints} />
        </CaseSection>

        <CaseSection index="04" title="Requirements">
          <BulletList items={cs.requirements} />
        </CaseSection>

        <CaseSection index="05" title="System Design">
          <Prose>{cs.systemDesign}</Prose>
          <div className="mt-6">
            <FlowDiagram steps={cs.flow} />
          </div>
        </CaseSection>

        <CaseSection index="06" title="Technology Choices">
          <TechChoiceTable choices={cs.techChoices} />
        </CaseSection>

        <CaseSection index="07" title="Engineering Decisions">
          <BulletList items={cs.engineeringDecisions} />
        </CaseSection>

        {cs.snippet && snippetHtml && (
          <CaseSection index="08" title="In Code">
            <CodeBlockView
              html={snippetHtml}
              code={cs.snippet.code}
              language={cs.snippet.language}
              title={cs.snippet.title}
            />
          </CaseSection>
        )}

        <CaseSection index={cs.snippet ? "09" : "08"} title="Trade-offs">
          <TradeoffCards tradeoffs={cs.tradeoffs} />
        </CaseSection>

        <CaseSection index={cs.snippet ? "10" : "09"} title="Scalability">
          <Prose>{cs.scalability}</Prose>
        </CaseSection>

        <CaseSection index={cs.snippet ? "11" : "10"} title="Security">
          <Prose>{cs.security}</Prose>
        </CaseSection>

        <CaseSection index={cs.snippet ? "12" : "11"} title="Performance">
          <Prose>{cs.performance}</Prose>
        </CaseSection>

        <CaseSection index={cs.snippet ? "13" : "12"} title="Deployment">
          <Prose>{cs.deployment}</Prose>
        </CaseSection>

        <CaseSection index={cs.snippet ? "14" : "13"} title="Lessons Learned">
          <Callout label="What I'd carry forward">{cs.lessons[0]}</Callout>
          <div className="mt-4">
            <BulletList items={cs.lessons.slice(1)} />
          </div>
        </CaseSection>

        <CaseSection index={cs.snippet ? "15" : "14"} title="Future Improvements">
          <BulletList items={cs.futureWork} />
        </CaseSection>

        <CaseSection index={cs.snippet ? "16" : "15"} title="Timeline">
          <TimelineRail entries={cs.timeline} />
        </CaseSection>
      </div>

      {/* Footer nav */}
      <div className="mt-16 flex flex-col gap-4 border-t border-overlay/[0.06] pt-8 sm:flex-row sm:items-center sm:justify-between">
        <Button asChild variant="ghost" size="sm">
          <Link href="/work">
            <ArrowLeft className="size-4" /> All case studies
          </Link>
        </Button>
        {next && next.slug !== project.slug && (
          <Link
            href={`/work/${next.slug}`}
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="text-muted-foreground/60">Next</span>
            {next.name}
            <ArrowUpRight className="size-4 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        )}
      </div>
    </article>
  );
}
