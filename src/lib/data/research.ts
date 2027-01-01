import type { ResearchItem } from "@/types";

export const researchAreas: string[] = [
  "Explainable AI",
  "Ethical AI",
  "Financial Inclusion",
  "Software Engineering",
];

export const research: ResearchItem[] = [
  {
    title: "Explainable and Ethical AI Credit Scoring",
    venue: "UNESCO LSUE Global Research Program, Lucerne",
    status: "Completed",
    year: "2026",
    abstract:
      "A paper on credit scoring for financial inclusion that people can understand and question. It draws on an international group of 18 students and their views on AI, digitization, ethics and justice.",
    areas: ["Explainable AI", "Ethical AI", "Financial Inclusion"],
  },
  {
    title: "Master's Thesis in Software Engineering",
    venue: "Addis Ababa Science and Technology University",
    status: "In Progress",
    year: "2024 — 2027",
    abstract:
      "I'm finalizing the thesis for my MSc in Software Engineering.",
    areas: ["Software Engineering"],
  },
];
