import type { ArchitectureNode } from "@/types";

/** The reference architecture Kal reasons in — hover each node to see the "why". */
export const architectureNodes: ArchitectureNode[] = [
  {
    id: "client",
    label: "Client",
    layer: "Edge",
    description:
      "Web and mobile clients. Kept thin — the client renders and validates, but never holds business truth.",
  },
  {
    id: "gateway",
    label: "API Gateway",
    layer: "Edge",
    description:
      "Single entry point: authentication, rate limiting, request shaping, and routing. The place to enforce cross-cutting concerns once.",
  },
  {
    id: "auth",
    label: "Auth Service",
    layer: "Platform",
    description:
      "Identity and access. Issues and verifies tokens so downstream services never re-implement auth.",
  },
  {
    id: "services",
    label: "Microservices",
    layer: "Application",
    description:
      "Bounded services owning their own data and logic. Independently deployable, independently scalable.",
  },
  {
    id: "kafka",
    label: "Kafka Event Bus",
    layer: "Messaging",
    description:
      "Decouples producers from consumers. Workflows become event-driven and resilient to partial failure and traffic spikes.",
  },
  {
    id: "redis",
    label: "Redis Cache",
    layer: "Data",
    description:
      "Hot-path caching and idempotency keys. Takes read pressure off the database and keeps latency predictable.",
  },
  {
    id: "postgres",
    label: "PostgreSQL",
    layer: "Data",
    description:
      "System of record. Schemas modeled for real access patterns, indexed for the queries that actually run.",
  },
  {
    id: "containers",
    label: "Docker + Kubernetes",
    layer: "Infrastructure",
    description:
      "Reproducible environments and orchestrated, horizontally scalable workloads.",
  },
  {
    id: "cicd",
    label: "CI/CD",
    layer: "Delivery",
    description:
      "Automated checks and deploys on every push. The pipeline, not a person, ships to production.",
  },
  {
    id: "observability",
    label: "Observability",
    layer: "Operations",
    description:
      "Structured logs, metrics, and health checks. If it runs in production, its behavior is visible.",
  },
];
