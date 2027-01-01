import type { ProjectStatus } from "@/types";

/** Human-readable date, e.g. "June 18, 2025". Deterministic (UTC) to avoid
 *  server/client hydration drift. */
export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

/** Project status as shown to visitors. */
export const statusLabel: Record<ProjectStatus, string> = {
  production: "In Production",
  research: "Research",
  active: "In Progress",
  completed: "Completed",
};
