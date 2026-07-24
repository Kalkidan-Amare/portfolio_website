import type { ResearchItem } from "@/types";

export const researchAreas: string[] = [
  "Explainable AI",
  "Ethical AI",
  "AI Governance",
  "Financial Inclusion",
  "Distributed Systems",
  "Scalable Architecture",
  "Caching & Performance",
  "System Optimization",
];

export const research: ResearchItem[] = [
  {
    title: "Explainable AI for Financial Inclusion",
    venue: "UNESCO LSUE — Applied AI Research",
    status: "Ongoing",
    year: "2023 — Present",
    abstract:
      "Investigating how explainability and fairness constraints can make AI-driven financial decisions transparent and contestable in underserved markets — and what it takes to run those methods in real production systems.",
    areas: ["Explainable AI", "Ethical AI", "Financial Inclusion"],
  },
  {
    title: "Ethics & Governance of AI Systems",
    venue: "Applied Research",
    status: "Ongoing",
    year: "2024 — Present",
    abstract:
      "Studying practical governance for AI systems: auditability, accountability, and the guardrails that let organizations deploy models responsibly rather than as black boxes.",
    areas: ["Ethical AI", "AI Governance"],
  },
  {
    title: "Scalable, Resilient System Design",
    venue: "Applied Engineering Research",
    status: "Exploratory",
    year: "2024 — Present",
    abstract:
      "Exploring patterns for scalability and resilience — caching strategies, event-driven decoupling, and optimization — grounded in systems built for real production traffic.",
    areas: ["Distributed Systems", "Caching & Performance", "Optimization"],
  },
];
