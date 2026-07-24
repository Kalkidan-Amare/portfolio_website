import {
  Cpu,
  Database,
  GaugeCircle,
  Layers,
  Network,
  ServerCog,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { Capability } from "@/types";

/** Engineering capability cards — expand to reveal how, not just what. */
export const capabilities: Capability[] = [
  {
    title: "Backend Engineering",
    icon: ServerCog,
    description: "Services that stay correct and fast under real load.",
    detail:
      "I design services around clear boundaries, idempotent operations, and predictable failure modes — then make them observable so production behavior is never a guess.",
  },
  {
    title: "System Architecture",
    icon: Layers,
    description: "Design the system before writing the code.",
    detail:
      "I start from constraints and data flow: what has to be consistent, what can be eventual, where the bottlenecks will be. The architecture falls out of the requirements, not the other way around.",
  },
  {
    title: "Distributed Systems",
    icon: Network,
    description: "Event-driven, decoupled, resilient to partial failure.",
    detail:
      "Kafka-based pipelines, message-driven workflows, and careful handling of ordering, retries, and idempotency so the system degrades gracefully instead of breaking.",
  },
  {
    title: "Databases & Caching",
    icon: Database,
    description: "Model it right, index it well, cache the hot path.",
    detail:
      "Schema design for the access patterns that matter, query optimization backed by measurement, and Redis caching to take pressure off the database without introducing staleness bugs.",
  },
  {
    title: "Performance Optimization",
    icon: GaugeCircle,
    description: "Measure before optimizing — then optimize what matters.",
    detail:
      "I profile before touching anything. Most wins come from the data path: fewer round trips, better indexes, smarter caching, and cutting work the system never needed to do.",
  },
  {
    title: "AI Systems",
    icon: Cpu,
    description: "Research turned into production-ready products.",
    detail:
      "Serving models behind clean APIs, explainability layers for high-stakes decisions, and RAG pipelines — engineered for reliability and auditability, not just demos.",
  },
  {
    title: "Security by Default",
    icon: ShieldCheck,
    description: "Validate everything, expose nothing you shouldn't.",
    detail:
      "Input validation at every boundary, secrets kept server-side, least-privilege access, and secure defaults so the safe path is the easy path.",
  },
  {
    title: "Leadership & Collaboration",
    icon: Users,
    description: "Ship with teams; mentor the next engineers.",
    detail:
      "I've worked inside 16-engineer agile teams and mentored newer developers — translating requirements into architecture and keeping delivery healthy.",
  },
];
