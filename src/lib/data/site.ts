import type { NavItem } from "@/types";

/**
 * Canonical origin: an explicit override first, then the project's production
 * domain (set by Vercel at build time, without a scheme), then the live address.
 */
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercelHost = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelHost) return `https://${vercelHost}`;
  return "https://portfolio-website-nine-green-50.vercel.app";
}

export const site = {
  name: "Kalkidan Amare",
  firstName: "Kalkidan",
  role: "Full-Stack Software Engineer · Backend-Heavy",
  location: "Addis Ababa, Ethiopia",
  timezone: "Africa/Addis_Ababa",
  email: "kalkidanamareb@gmail.com",
  phone: "+251 923 857 444",
  url: resolveSiteUrl(),
  tagline: "Building scalable software systems from idea to production.",
  description:
    "Kalkidan Amare is a backend-heavy full-stack software engineer building backend services, web applications and applied AI, from architecture and implementation to deployment and research.",
  availability: "Open to conversations and research collaboration",
  github: "https://github.com/Kalkidan-Amare",
  linkedin: "https://www.linkedin.com/in/kalkidan-amare",
  resume: "/resume.pdf",
} as const;

export const nav: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "Writing", href: "/blog" },
  { label: "Experience", href: "/#experience" },
  { label: "Research", href: "/#research" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];
