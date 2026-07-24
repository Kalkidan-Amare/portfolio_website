import type { Principle } from "@/types";

/** Engineering philosophy — how I make decisions, not a list of tools. */
export const principles: Principle[] = [
  {
    title: "Scalability first",
    body: "I design for the load the system will see, not the load it has today — but I don't pay for scale I don't need yet. The goal is a design that grows without a rewrite.",
  },
  {
    title: "Reliability over cleverness",
    body: "A boring system that stays up beats a clever one that surprises you at 3am. Predictable failure modes and clear recovery paths matter more than elegance.",
  },
  {
    title: "Measure before optimizing",
    body: "Intuition about performance is usually wrong. I profile, find the real bottleneck, and fix that — instead of optimizing code that was never the problem.",
  },
  {
    title: "Automate everything repeatable",
    body: "If it happens more than twice, it should be automated. CI/CD, tests, and reproducible environments remove the human error that breaks production.",
  },
  {
    title: "Security by default",
    body: "The safe path should be the easy path. Validate at every boundary, keep secrets server-side, and assume every input is hostile until proven otherwise.",
  },
  {
    title: "Design for change",
    body: "Requirements always move. Clear boundaries and loose coupling mean the system can evolve without every change rippling through the whole codebase.",
  },
  {
    title: "Simple systems scale",
    body: "Complexity is a cost you pay forever. I reach for the simplest design that satisfies the constraints, because simple systems are the ones that actually survive scale.",
  },
];
