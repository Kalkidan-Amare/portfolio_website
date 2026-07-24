import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import type { SocialLink } from "@/types";
import { site } from "./site";

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: site.github,
    handle: "@kalkidan",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: site.linkedin,
    handle: "in/kalkidan-amare",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: `mailto:${site.email}`,
    handle: site.email,
    icon: Mail,
  },
  {
    label: "Location",
    href: "https://maps.google.com/?q=Addis+Ababa",
    handle: site.location,
    icon: MapPin,
  },
];
