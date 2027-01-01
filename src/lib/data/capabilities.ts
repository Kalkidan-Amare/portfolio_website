import {
  AppWindow,
  Cpu,
  Database,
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
    description: "Services that stay correct when things go wrong.",
    detail:
      "I design services around clear boundaries, idempotent operations, and predictable failure modes — then make them observable so production behavior is never a guess.",
  },
  {
    title: "Full-Stack Product Work",
    icon: AppWindow,
    description: "From the database to the screen people use.",
    detail:
      "I work on the API and the web app that uses it, so a feature is designed once, end to end: data model, endpoint, state handling and interface.",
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
    title: "Data & Performance",
    icon: Database,
    description: "Model it right, index it well, measure before optimizing.",
    detail:
      "Schema design for the access patterns that matter, and optimization that starts with a measurement. Most wins come from the data path: fewer round trips, better indexes, and Redis caching that doesn't introduce staleness bugs.",
  },
  {
    title: "AI Systems",
    icon: Cpu,
    description: "Models behind clean APIs, with checks around them.",
    detail:
      "Retrieval and ranking pipelines, LLM-based assessment, and multi-agent workflows with automated quality gates, because AI output needs to be checked like any other code.",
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
      "I've led teams of four to eight, worked in a 16-engineer agile team, and mentored 37 students in algorithms and problem solving.",
  },
];
