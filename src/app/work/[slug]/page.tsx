import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import type { CaseStudy, Project } from "@/types";
import { getProject, projects } from "@/lib/data/projects";
import { statusLabel } from "@/lib/format";
import { highlight } from "@/lib/highlight";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CodeBlockView } from "@/components/ui/code-block";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/lib/data/site";
import { breadcrumbJsonLd, projectJsonLd } from "@/lib/seo";
import {
  BulletList,
  CaseSection,
  FlowDiagram,
  MetricsRow,
  Prose,
  TechChoiceTable,
  TimelineRail,
  TradeoffCards,
} from "@/components/work/case-study-blocks";

/** Unknown slugs answer 404. */
export const dynamicParams = false;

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
      url: `/work/${project.slug}`,
      siteName: site.name,
    },
  };
}

interface Section {
  title: string;
  content: ReactNode;
}

/** Ordered sections of the page; a section without content is left out. */
function buildSections(
  project: Project,
  cs: CaseStudy,
  snippetHtml: string | null
): Section[] {
  const prose = (text?: string) => text && <Prose>{text}</Prose>;
  const bullets = (items?: string[]) => items?.length && <BulletList items={items} />;

  const all: Section[] = [
    { title: "Overview", content: prose(cs.overview) },
    { title: "Problem", content: prose(project.problem) },
    { title: "Solution", content: prose(project.solution) },
    { title: "Key Parts", content: bullets(project.architecture) },
    { title: "Constraints", content: bullets(cs.constraints) },
    { title: "Requirements", content: bullets(cs.requirements) },
    {
      title: "System Design",
      content: (cs.systemDesign || cs.flow) && (
        <div className="space-y-6">
          {prose(cs.systemDesign)}
          {cs.flow && <FlowDiagram steps={cs.flow} />}
        </div>
      ),
    },
    {
      title: "Technology",
      content: cs.techChoices && <TechChoiceTable choices={cs.techChoices} />,
    },
    { title: "Engineering Decisions", content: bullets(cs.engineeringDecisions) },
    {
      title: "In Code",
      content: cs.snippet && snippetHtml && (
        <CodeBlockView
          html={snippetHtml}
          code={cs.snippet.code}
          language={cs.snippet.language}
          title={cs.snippet.title}
        />
      ),
    },
    {
      title: "Trade-offs",
      content: cs.tradeoffs && <TradeoffCards tradeoffs={cs.tradeoffs} />,
    },
    { title: "Scalability", content: prose(cs.scalability) },
    { title: "Security", content: prose(cs.security) },
    { title: "Performance", content: prose(cs.performance) },
    { title: "Deployment", content: prose(cs.deployment) },
    { title: "Lessons Learned", content: bullets(cs.lessons) },
    { title: "Future Improvements", content: bullets(cs.futureWork) },
    {
      title: "Timeline",
      content: cs.timeline && <TimelineRail entries={cs.timeline} />,
    },
  ];

  return all.filter((section) => Boolean(section.content));
}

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
  const sections = buildSections(project, cs, snippetHtml);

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

        {project.links && (
          <div className="mt-6 flex gap-3">
            {project.links.github && (
              <Button asChild variant="secondary" size="sm">
                <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                  <Github className="size-4" /> View code
                </a>
              </Button>
            )}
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
        {sections.map((section, i) => (
          <CaseSection
            key={section.title}
            index={String(i + 1).padStart(2, "0")}
            title={section.title}
          >
            {section.content}
          </CaseSection>
        ))}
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
            <span className="text-muted-foreground">Next</span>
            {next.name}
            <ArrowUpRight className="size-4 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        )}
      </div>
    </article>
  );
}
