import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    company: "Accounting SaaS Company",
    role: "Software Engineer",
    period: "Sep 2026 — Present",
    location: "Remote",
    domain: "Fintech · Full-Stack",
    summary:
      "Full-stack work with a strong backend focus on a SaaS platform, plus the modernization of a legacy Java application.",
    highlights: [
      "Build features and fixes across a TypeScript, Express and PostgreSQL API and a React web app.",
      "Rebuilding Stripe payment webhook handling around event storage, deduplication, retries and replay.",
      "Built single sign-on for partner apps as an OpenID Connect provider, with OAuth 2.0, PKCE, multi-factor authentication, and Microsoft and Google sign-in.",
      "Lead the modernization of a legacy Java platform, using a multi-agent LLM workflow for planning, implementation and code review.",
      "Built automated quality gates for AI-written code with Python tooling, mutation testing and contract-first OpenAPI.",
      "Added consistent request validation across API resources, so bad input gets a clear answer.",
    ],
    stack: ["TypeScript", "Node.js", "Express", "PostgreSQL", "Redis", "OpenID Connect", "React", "Java"],
  },
  {
    company: "Kifiya Financial Technology",
    role: "Software Engineer",
    period: "Jul 2025 — Dec 2025",
    location: "Addis Ababa, Ethiopia",
    domain: "Fintech · Distributed Systems",
    summary:
      "Worked in an agile team of 16 engineers on an AI-driven rural fintech product for farmers and small businesses, with agent wallets and offline-capable payments.",
    highlights: [
      "Designed and implemented a reporting service that tracks and analyzes payment transactions.",
      "Built microservices with Spring Boot, PostgreSQL and Redis, with real-time transactions over Kafka and REST APIs.",
      "Created the CI/CD pipeline for deployment.",
    ],
    stack: ["Java", "Spring Boot", "Kafka", "Redis", "PostgreSQL", "CI/CD"],
  },
  {
    company: "Defense Construction Material Manufacturing Enterprise",
    role: "Project: ERP System",
    period: "Sep 2024 — Aug 2025",
    location: "Ethiopia",
    domain: "Enterprise · Microservices",
    summary:
      "Built maintenance and equipment services for the enterprise's ERP system.",
    highlights: [
      "Built the maintenance planning and equipment microservice with Spring Boot and Clean Architecture.",
      "Set up the API gateway and service discovery for reliable communication between services.",
      "Refactored the system to a reactive, non-blocking architecture, lowering latency under heavy load.",
    ],
    stack: ["Java", "Spring Boot", "API Gateway", "Service Discovery", "Reactive"],
  },
  {
    company: "A2SV — Africa to Silicon Valley",
    role: "Competitive Programming Instructor",
    period: "Oct 2024 — Dec 2024",
    location: "Remote",
    domain: "Teaching · Algorithms",
    summary:
      "Taught data structures, algorithms and competitive programming, after a year in the A2SV Academy and 1000+ solved problems.",
    highlights: [
      "Mentored 37 students in data structures, algorithms and competitive programming.",
      "Prepared the course materials that went with the lessons.",
    ],
    stack: ["Algorithms", "Data Structures"],
  },
  {
    company: "Eskalate",
    role: "Software Engineer Intern",
    period: "Oct 2023 — Sep 2024",
    location: "Addis Ababa, Ethiopia",
    domain: "Backend · Product Engineering",
    summary:
      "Backend internship in Go, with a small team to lead.",
    highlights: [
      "Led 4 backend engineers implementing REST APIs with Go and Gin, using JWT and OAuth2 authentication.",
      "Improved scalability and cut load time by 20% with clean architecture and Redis caching.",
      "Reviewed 20+ pull requests to catch defects before release.",
    ],
    stack: ["Go", "Gin", "JWT", "OAuth2", "Redis"],
  },
];
