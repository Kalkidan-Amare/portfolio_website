import {
  Boxes,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  MonitorSmartphone,
  Network,
} from "lucide-react";
import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    icon: Code2,
    blurb: "Strongly typed, systems-oriented, and pragmatic.",
    skills: ["Java", "Go", "Python", "TypeScript", "JavaScript", "C/C++", "SQL"],
  },
  {
    category: "Backend & Frameworks",
    icon: Layers,
    blurb: "Where most of the real engineering happens.",
    skills: ["Spring Boot", "Node.js", "Express", "FastAPI", "Gin", "Django", "REST", "OpenAPI"],
  },
  {
    category: "Frontend",
    icon: MonitorSmartphone,
    blurb: "Interfaces that make the backend useful.",
    skills: ["React", "Next.js", "Redux Toolkit", "React Query", "Tailwind CSS"],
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
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Liquibase", "Query Optimization", "Schema Design"],
  },
  {
    category: "Infrastructure & DevOps",
    icon: GitBranch,
    blurb: "Automated, reproducible, observable.",
    skills: ["Docker", "GitHub Actions", "CI/CD", "NGINX", "Linux", "Vercel"],
  },
  {
    category: "AI & Research",
    icon: Cpu,
    blurb: "Turning research into working software.",
    skills: ["LLMs", "RAG", "AI Agents", "Embeddings & Vector Search", "Explainable AI", "Ethical AI", "Applied Research"],
  },
  {
    category: "Architecture & Design",
    icon: Boxes,
    blurb: "Designing the system before writing the code.",
    skills: ["System Design", "API Design", "Scalability", "Performance", "Domain Modeling"],
  },
];
