import {
  Boxes,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Network,
} from "lucide-react";
import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    icon: Code2,
    blurb: "Strongly typed, systems-oriented, and pragmatic.",
    skills: ["Java", "Go", "Python", "TypeScript", "JavaScript", "SQL"],
  },
  {
    category: "Backend & Frameworks",
    icon: Layers,
    blurb: "Where most of the real engineering happens.",
    skills: ["Spring Boot", "Gin", "Django", "FastAPI", "Node.js", "REST", "gRPC"],
  },
  {
    category: "Distributed Systems",
    icon: Network,
    blurb: "Decoupled, resilient, event-driven by design.",
    skills: ["Kafka", "Event-Driven Architecture", "Microservices", "Message Queues", "Idempotency"],
  },
  {
    category: "Data & Caching",
    icon: Database,
    blurb: "Modeling, indexing, and keeping the hot path fast.",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Query Optimization", "Schema Design"],
  },
  {
    category: "Infrastructure & DevOps",
    icon: GitBranch,
    blurb: "Automated, reproducible, observable.",
    skills: ["Docker", "Kubernetes", "GitHub Actions", "CI/CD", "NGINX", "Linux"],
  },
  {
    category: "Cloud & Deployment",
    icon: Cloud,
    blurb: "Shipping to production and keeping it healthy.",
    skills: ["Cloud Deployment", "Vercel", "Containerized Environments", "Monitoring"],
  },
  {
    category: "AI & Research",
    icon: Cpu,
    blurb: "Turning research into production-ready systems.",
    skills: ["LLMs", "RAG", "Explainable AI", "Ethical AI", "Applied Research"],
  },
  {
    category: "Architecture & Design",
    icon: Boxes,
    blurb: "Designing the system before writing the code.",
    skills: ["System Design", "API Design", "Scalability", "Performance", "Domain Modeling"],
  },
];
