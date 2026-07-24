import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: LucideIcon;
}

export interface Stat {
  value: number;
  /** Rendered after the animated number, e.g. "+", "K+". */
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  /** Domain framing shown as a chip, e.g. "Fintech · Distributed Systems". */
  domain: string;
}

export type ProjectStatus = "production" | "research" | "active" | "archived";

export interface Metric {
  label: string;
  value: string;
}

export interface TechChoice {
  tech: string;
  why: string;
}

export interface Tradeoff {
  decision: string;
  gained: string;
  cost: string;
}

export interface TimelineEntry {
  phase: string;
  detail: string;
}

export interface CodeSnippet {
  title: string;
  language: string;
  code: string;
}

/** Full engineering-design-review content for a case study page. */
export interface CaseStudy {
  overview: string;
  constraints: string[];
  requirements: string[];
  systemDesign: string;
  /** Ordered flow of the request/data path, rendered as a diagram. */
  flow: string[];
  techChoices: TechChoice[];
  engineeringDecisions: string[];
  tradeoffs: Tradeoff[];
  scalability: string;
  security: string;
  performance: string;
  deployment: string;
  lessons: string[];
  futureWork: string[];
  timeline: TimelineEntry[];
  snippet?: CodeSnippet;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  year: string;
  domain: string;
  problem: string;
  solution: string;
  architecture: string[];
  challenges: string;
  stack: string[];
  metrics?: Metric[];
  links?: { github?: string; demo?: string };
  featured: boolean;
  caseStudy?: CaseStudy;
}

export interface SkillGroup {
  category: string;
  icon: LucideIcon;
  blurb: string;
  skills: string[];
}

export interface Capability {
  title: string;
  icon: LucideIcon;
  description: string;
  detail: string;
}

export interface Principle {
  title: string;
  body: string;
}

export interface ResearchItem {
  title: string;
  venue: string;
  status: string;
  year: string;
  abstract: string;
  areas: string[];
}

export interface Award {
  title: string;
  org: string;
  year: string;
  detail: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  layer: string;
  description: string;
}

export interface BlogTeaser {
  title: string;
  topic: string;
  readingTime: string;
  status: "planned" | "draft";
}
