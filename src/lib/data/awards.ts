import type { Award, BlogTeaser } from "@/types";

export const awards: Award[] = [
  {
    title: "AI Research Contributor",
    org: "UNESCO LSUE",
    year: "2023",
    detail:
      "Selected to contribute to applied AI research on explainability and financial inclusion, with international academic collaboration.",
  },
  {
    title: "Competitive Selection & Mentorship",
    org: "A2SV — Africa to Silicon Valley",
    year: "2022",
    detail:
      "Admitted to a highly selective engineering program; progressed from mentee to mentoring newer cohorts after solving 1000+ problems.",
  },
  {
    title: "MSc Software Engineering (in progress)",
    org: "Addis Ababa Science & Technology University",
    year: "2024",
    detail: "Graduate study in software engineering — CGPA 3.78.",
  },
  {
    title: "BSc Software Engineering",
    org: "Addis Ababa Science & Technology University",
    year: "2023",
    detail: "Undergraduate degree with a foundation in systems, algorithms, and software design.",
  },
];

export const blogTeasers: BlogTeaser[] = [
  {
    title: "Kafka in Practice: Ordering, Retries, and Idempotency",
    topic: "Distributed Systems",
    readingTime: "12 min",
    status: "planned",
  },
  {
    title: "Caching Without the Bugs: A Redis Playbook",
    topic: "Performance",
    readingTime: "9 min",
    status: "planned",
  },
  {
    title: "Designing Microservice Boundaries That Don't Leak",
    topic: "Architecture",
    readingTime: "11 min",
    status: "planned",
  },
  {
    title: "Explainable AI in Production, Not Just Notebooks",
    topic: "AI Systems",
    readingTime: "14 min",
    status: "planned",
  },
];
