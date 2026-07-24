import type { NavItem } from "@/types";

export const site = {
  name: "Kalkidan Amare",
  firstName: "Kalkidan",
  role: "Software Engineer · Backend & Distributed Systems",
  location: "Addis Ababa, Ethiopia",
  timezone: "Africa/Addis_Ababa",
  email: "kalkidanamareb@gmail.com",
  phone: "+251 923 857 444",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kalkidan.dev",
  tagline: "Building scalable software systems from idea to production.",
  description:
    "Kalkidan Amare is a software engineer specializing in backend engineering, distributed systems, and AI-powered products — from architecture and implementation to deployment, optimization, and research.",
  availability: "Open to backend, systems, and AI engineering roles & research collaboration",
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
