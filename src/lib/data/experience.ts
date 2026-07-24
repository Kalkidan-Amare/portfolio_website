import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    company: "Kifiya Financial Technology",
    role: "Backend Engineer",
    period: "2024 — Present",
    location: "Addis Ababa, Ethiopia",
    domain: "Fintech · Distributed Systems",
    summary:
      "Building backend services for financial products that reach hundreds of thousands of users across underserved markets — where correctness, latency, and uptime are not negotiable.",
    highlights: [
      "Designed and implemented microservices handling financial transactions with strong consistency guarantees and idempotent processing.",
      "Introduced Redis caching and query optimization that cut key read-path latencies and reduced database load under peak traffic.",
      "Built event-driven pipelines with Kafka to decouple services and make workflows resilient to partial failure.",
      "Hardened services with structured logging, metrics, and health checks to make production behavior observable.",
    ],
    stack: ["Java", "Spring Boot", "Kafka", "Redis", "PostgreSQL", "Docker"],
  },
  {
    company: "Defense Construction Enterprise",
    role: "Software Engineer — ERP Systems",
    period: "2023 — 2024",
    location: "Addis Ababa, Ethiopia",
    domain: "Enterprise · Systems Integration",
    summary:
      "Delivered modules of an enterprise resource planning system used to coordinate operations, procurement, and reporting across a large organization.",
    highlights: [
      "Owned backend modules end-to-end: data modeling, API design, business logic, and integration with existing systems.",
      "Designed relational schemas and access patterns for reporting workloads that stayed responsive as data grew.",
      "Collaborated across teams to translate operational requirements into maintainable, well-documented services.",
    ],
    stack: ["Java", "Spring Boot", "PostgreSQL", "REST", "Linux"],
  },
  {
    company: "Eskalate",
    role: "Full-Stack Engineer",
    period: "2023",
    location: "Remote",
    domain: "Product Engineering",
    summary:
      "Shipped product features across the stack within an agile team, moving from requirement to deployed feature on tight cycles.",
    highlights: [
      "Built backend APIs and the frontend surfaces that consumed them, owning features from design to release.",
      "Wrote tests and participated in code review to keep delivery velocity high without sacrificing quality.",
      "Worked inside a 16-engineer agile organization, coordinating across product and design.",
    ],
    stack: ["Go", "TypeScript", "React", "Next.js", "PostgreSQL"],
  },
  {
    company: "A2SV — Africa to Silicon Valley",
    role: "Software Engineer / Mentee → Mentor",
    period: "2022 — 2023",
    location: "Addis Ababa, Ethiopia",
    domain: "Engineering Training · Algorithms",
    summary:
      "Intensive training program focused on algorithms, data structures, and systems thinking — the foundation behind 1000+ problems solved and interview readiness.",
    highlights: [
      "Solved 1000+ algorithmic problems, building deep intuition for complexity, data structures, and optimization.",
      "Progressed from mentee to mentoring newer cohorts, teaching problem decomposition and clean implementation.",
      "Practiced system design and technical communication in a highly selective environment.",
    ],
    stack: ["Python", "Go", "Algorithms", "System Design"],
  },
  {
    company: "UNESCO LSUE — Research",
    role: "AI Research Contributor",
    period: "2023 — Present",
    location: "International · Switzerland-linked",
    domain: "Applied AI Research",
    summary:
      "Applied AI research focused on explainability, ethics, and financial inclusion — turning research questions into methods that could inform real products.",
    highlights: [
      "Investigated explainable and ethical AI methods applied to financial inclusion problems.",
      "Bridged research and engineering — framing findings in terms of what production systems could actually adopt.",
      "Contributed to work with international academic collaboration.",
    ],
    stack: ["Python", "Explainable AI", "Research", "LLMs"],
  },
];
