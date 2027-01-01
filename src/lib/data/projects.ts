import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "payment-webhooks",
    name: "Reliable Payment Webhooks",
    tagline:
      "A redesign of Stripe event processing for a SaaS product: store every event first, process it once, and be able to replay it.",
    status: "active",
    year: "2026",
    domain: "Fintech · Payments",
    problem:
      "A payment provider delivers events over HTTP, sometimes twice and not always in order. The receiver has to handle repeats, gaps and failures.",
    solution:
      "In the new design, each event is stored first. Duplicates are recognized, failures are retried, and a stored event can be replayed on purpose.",
    architecture: [
      "Event storage before processing, so the original is always there to return to",
      "Deduplication, so a repeated delivery has no second effect",
      "Automatic retries for temporary failures",
      "Replay of stored events once the cause of a failure is fixed",
    ],
    stack: ["TypeScript", "Node.js", "Express", "PostgreSQL", "Stripe"],
    caseStudy: {
      overview:
        "Part of my current work. Payments and payouts arrive as webhook events, and each one should count exactly once. I'm rebuilding the webhook path around stored events, so handling does not depend on the first attempt succeeding.",
      systemDesign:
        "Storage sits between receiving an event and acting on it. Because the event is kept, a retry or a replay starts from the same data as the first attempt.",
      flow: [
        "Stripe sends an event",
        "Store the event",
        "Skip duplicates",
        "Process",
        "Retry or replay on failure",
      ],
      techChoices: [
        { tech: "PostgreSQL", why: "Stores the events." },
        { tech: "Express + TypeScript", why: "The API that receives and handles them." },
        { tech: "Stripe", why: "The payment provider that sends the events." },
      ],
      lessons: [
        "Treat a webhook as a message to store, not a function call to survive.",
        "When replay is a normal operation, recovering from a failure stops being an emergency.",
      ],
    },
  },
  {
    slug: "legacy-java-modernization",
    name: "Legacy Java Modernization",
    tagline:
      "Moving an established Java web platform to a modern stack, with AI agents doing bounded work behind strict quality gates.",
    status: "active",
    year: "2026",
    domain: "Software Modernization · AI Agents",
    problem:
      "A long-lived Java web application carries years of business rules in its code. Rewriting it by hand is slow, and letting AI rewrite it without checks is risky.",
    solution:
      "A multi-agent workflow splits the work into planning, implementation and code review. Automated gates then check every change before it is accepted.",
    architecture: [
      "Separate agent roles for planning, implementation and code review",
      "Contract-first OpenAPI, so the API is agreed before it is built",
      "Mutation testing, to prove the tests would catch a real mistake",
    ],
    stack: ["Java", "REST", "OpenAPI", "Python", "LLM Agents"],
    caseStudy: {
      overview:
        "I lead the modernization of a legacy Java platform. The work is half software engineering and half process design: how to use AI agents for real production code without lowering the quality bar.",
      systemDesign:
        "Each change starts as a written plan that is reviewed before any code exists. An implementing agent works only from the approved plan, and a separate reviewing agent checks the result. Python tooling runs the gates, so passing them does not depend on anyone's opinion.",
      flow: [
        "Plan the change",
        "Review the plan",
        "Implement with tests",
        "Automated quality gates",
        "Independent code review",
      ],
      techChoices: [
        { tech: "OpenAPI", why: "The contract comes first, and code and tests are checked against it." },
        { tech: "Mutation testing", why: "Shows whether tests fail when the code is wrong, not only whether they pass." },
        { tech: "Python", why: "The tooling that runs the gates around AI-written code." },
      ],
      lessons: [
        "AI-written code needs the same proof as any other code, and more of it.",
        "The agent that wrote a change should never be the one that approves it.",
      ],
    },
  },
  {
    slug: "applicant-tracking-system",
    name: "AI-Powered Applicant Tracking System",
    tagline:
      "Parses resumes, assesses candidates and ranks them against a job using embeddings, vector search and a cross-encoder.",
    status: "completed",
    year: "2025 — 2026",
    domain: "Applied AI · Recruitment",
    problem:
      "Screening resumes by hand is slow, and keyword filters miss good candidates who describe the same skill in different words.",
    solution:
      "Resumes are parsed automatically, matched to job requirements by meaning, then re-ranked by a more precise model. An LLM assessment adds context for the person who decides.",
    architecture: [
      "Automated resume parsing and LLM-based candidate assessment",
      "Embeddings and vector search to find matching candidates",
      "Cross-encoder ranking for the final order",
      "Kafka for asynchronous processing between services",
      "Local LLMs fine-tuned to rank Ethiopian CVs",
    ],
    stack: ["Python", "FastAPI", "Java", "Spring Boot", "Kafka", "Vector Search", "LLMs"],
    caseStudy: {
      overview:
        "An applicant tracking system that combines AI services in FastAPI with backend services in Spring Boot. Parsing and model work are slow compared to a web request, so they run asynchronously.",
      systemDesign:
        "Matching happens in two stages. Vector search over embeddings quickly narrows the pool, then a cross-encoder compares each remaining candidate with the job requirements directly and sets the order.",
      flow: [
        "Resume uploaded",
        "Parsing",
        "Embeddings",
        "Vector search against the job",
        "Cross-encoder ranking",
      ],
      techChoices: [
        { tech: "FastAPI", why: "Serves the parsing, embedding and ranking models." },
        { tech: "Spring Boot", why: "Runs the backend services around them." },
        { tech: "Kafka", why: "Carries the long-running work so requests stay quick." },
        { tech: "Local LLMs", why: "Fine-tuned for ranking Ethiopian CVs." },
      ],
    },
  },
  {
    slug: "ai-rural-agent-network",
    name: "Rural Agent Fintech Platform",
    tagline:
      "Agent wallets and offline-capable payments for farmers and small businesses, built at Kifiya. I built the transaction reporting service.",
    status: "completed",
    year: "2025",
    domain: "Fintech · Financial Inclusion",
    problem:
      "Farmers and small businesses in rural areas are served by agents who often work with a poor connection. The business still needs a clear view of every payment those agents handle.",
    solution:
      "The product brings agent wallets and offline-capable payments together. My part was a reporting service that tracks and analyzes payment transactions.",
    architecture: [
      "Reporting service to track and analyze payment transactions",
      "Spring Boot microservices with REST APIs",
      "Kafka for real-time transaction events",
      "PostgreSQL for storage and Redis for fast reads",
      "CI/CD pipeline for deployment",
    ],
    stack: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Redis", "CI/CD"],
    caseStudy: {
      overview:
        "I worked on this AI-driven rural fintech product at Kifiya Financial Technology, in an agile team of 16 engineers. I designed and implemented the reporting service and worked on the microservices around it.",
      systemDesign:
        "The platform is split into microservices that share transaction events in real time over Kafka and answer requests over REST. The reporting service turns those payment transactions into something the business can follow and analyze.",
      flow: [
        "Payment transaction",
        "Spring Boot services",
        "Kafka events",
        "Reporting service",
      ],
      techChoices: [
        { tech: "Spring Boot", why: "The framework shared by the platform's microservices." },
        { tech: "Kafka", why: "Delivers transactions to other services in real time." },
        { tech: "PostgreSQL", why: "Stores transactions and reporting data." },
        { tech: "Redis", why: "Caching for frequent reads." },
      ],
    },
  },
  {
    slug: "explainable-ai-credit-scoring",
    name: "Explainable AI Credit Scoring",
    tagline:
      "A research paper on credit scoring that people can understand and question, written in UNESCO's LSUE program in Lucerne.",
    status: "research",
    year: "2026",
    domain: "Explainable AI · Financial Inclusion",
    problem:
      "AI credit scoring can reach people without a banking history, but a score nobody can explain is hard to trust, challenge or correct.",
    solution:
      "The paper looks at explainable and ethical AI for credit scoring, with financial inclusion as the goal. It brings in views from an international group on AI, digitization, ethics and justice.",
    architecture: [
      "Explainability: a person should be able to see why they got a score",
      "Ethics and justice: who benefits from the system and who it may leave out",
      "Financial inclusion: what changes for people outside traditional banking",
    ],
    stack: ["Explainable AI", "Ethical AI", "Credit Scoring", "Research"],
    caseStudy: {
      overview:
        "I wrote this paper as a research participant in the LSUE Global Research Program in Lucerne, Switzerland, in April and May 2026. The group had 18 students from different countries and disciplines, and their perspectives shaped the work.",
    },
  },
  {
    slug: "erp-maintenance",
    name: "ERP Maintenance & Equipment Services",
    tagline:
      "Maintenance planning and equipment microservices for a manufacturing enterprise's ERP system.",
    status: "completed",
    year: "2024 — 2025",
    domain: "Enterprise · ERP",
    problem:
      "A manufacturing enterprise needs to know what equipment it has, what condition it is in, and when it must be maintained.",
    solution:
      "A maintenance planning and equipment microservice, built with Clean Architecture and connected to the rest of the ERP through a gateway and service discovery.",
    architecture: [
      "Maintenance planning and equipment microservice",
      "API gateway as the single entry point",
      "Service discovery for communication between services",
      "Reactive, non-blocking processing to lower latency under heavy load",
    ],
    stack: ["Java", "Spring Boot", "Reactive", "API Gateway", "Microservices"],
    caseStudy: {
      overview:
        "I worked on an ERP system for the Defense Construction Material Manufacturing Enterprise from September 2024 to August 2025. I built the maintenance planning and equipment service and set up how the services find and reach each other.",
      systemDesign:
        "Requests enter through the API gateway, which uses service discovery to route them. Inside the service, Clean Architecture keeps business rules separate from the framework and the database. The system was later refactored from blocking to reactive processing.",
      flow: ["Client", "API gateway", "Service discovery", "Maintenance & equipment service"],
      techChoices: [
        { tech: "Spring Boot", why: "The base for each microservice." },
        { tech: "API gateway", why: "One entry point, with routing in one place." },
        { tech: "Reactive stack", why: "Non-blocking request handling for lower latency under heavy load." },
      ],
    },
  },
  {
    slug: "ade",
    name: "Ade",
    tagline:
      "Health monitoring for rural mothers and children under five, with planned home visits and GPS routing.",
    status: "completed",
    year: "2024",
    domain: "Digital Health",
    problem:
      "In rural areas, mothers and young children depend on home visits from health workers. Those visits have to be planned, carried out and confirmed.",
    solution:
      "A platform that schedules home visits, routes health workers by GPS, verifies that visits happened, and turns the collected data into alerts and dashboards.",
    architecture: [
      "GPS routing for scheduled home visits",
      "Visit verification and automated alerts",
      "Analytics dashboards",
      "Gemini 1.5 for data analysis",
    ],
    stack: ["Python", "Django", "React", "Gemini 1.5", "GPS Routing"],
    caseStudy: {
      overview:
        "A maternal and child health platform built in June and July 2024. I led a team of five on visit verification, automated alerts and the analytics dashboards.",
      techChoices: [
        { tech: "Django", why: "The backend and its API." },
        { tech: "React", why: "The web interface and dashboards." },
        { tech: "Gemini 1.5", why: "Analysis of the collected health data." },
      ],
    },
  },
  {
    slug: "safemic",
    name: "SafeMic",
    tagline:
      "Anonymous counseling and complaint filing for students, with real-time chat and an AI assistant.",
    status: "completed",
    year: "2024",
    domain: "Mental Health · Education",
    problem:
      "Students who need counseling, or want to report a problem, often stay silent because they don't want to be identified.",
    solution:
      "A website where students can talk to a counselor or file a complaint anonymously, with real-time chat and a GPT-3.5 assistant for support at any time.",
    architecture: [
      "Anonymous communication between students and counselors",
      "One-to-one and group chat over WebSocket",
      "Complaint filing",
      "Personal assistant powered by GPT-3.5",
    ],
    stack: ["Python", "Django", "WebSocket", "GPT-3.5"],
    links: {
      github:
        "https://github.com/Kalkidan-Amare/Student_counseling_and_complaint_filing_back_end",
      demo: "https://safe-mic-project.vercel.app/",
    },
    caseStudy: {
      overview:
        "A mental health counseling and complaint platform designed for a student body of more than 1,000. I led the team of eight that built it in March and April 2024.",
      techChoices: [
        { tech: "WebSocket", why: "Real-time private and group chat." },
        { tech: "GPT-3.5", why: "The personal assistant." },
      ],
    },
  },
  {
    slug: "ecogym",
    name: "Eco-Gym",
    tagline:
      "Harvests the energy people spend on gym equipment and shows it live.",
    status: "completed",
    year: "2024 — 2025",
    domain: "Energy · Hardware + Software",
    problem:
      "People produce energy every time they use a gym machine, and all of it is wasted.",
    solution:
      "Gym equipment that harvests the energy, with a live interface that shows how much is produced and an online shop beside it.",
    architecture: [
      "Energy harvesting from gym equipment",
      "Live energy-tracking interface",
      "E-commerce platform with test payments",
    ],
    stack: ["Live Tracking", "E-commerce", "Payments", "Energy Harvesting"],
    caseStudy: {
      overview:
        "An integrated engineering team project at Addis Ababa Science and Technology University, working with 11 engineers from different disciplines. I developed the live energy-tracking interface and the e-commerce platform. The project supports the UN goals for clean energy (SDG 7) and sustainable cities (SDG 11).",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
