"use client";

import { Activity, Github, Linkedin, MapPin, Radio } from "lucide-react";
import { TiltCard } from "@/components/animations/tilt-card";
import { site } from "@/lib/data/site";

const rows = [
  { label: "Location", value: "Addis Ababa, ET", icon: MapPin },
  { label: "Focus", value: "Backend · Distributed Systems", icon: Activity },
  { label: "Status", value: "Open to work & research", icon: Radio },
];

/** Premium "developer card" — a system-status panel, not a headshot circle. */
export function DevCard() {
  return (
    <TiltCard className="group w-full max-w-sm" max={7}>
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-surface/80 backdrop-blur-xl [transform:translateZ(40px)]">
        {/* Top gradient bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-primary via-purple to-primary" />

        <div className="p-6">
          <div className="flex items-center gap-4">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-xl border border-white/[0.08] bg-gradient-to-br from-primary/25 to-purple/25">
              <span className="font-mono text-2xl font-bold">KA</span>
            </div>
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold">{site.name}</p>
              <p className="truncate text-sm text-muted-foreground">
                Software Engineer
              </p>
            </div>
          </div>

          <dl className="mt-6 space-y-3">
            {rows.map((r) => (
              <div key={r.label} className="flex items-center gap-3 text-sm">
                <r.icon className="size-4 shrink-0 text-primary" />
                <dt className="w-20 shrink-0 text-muted-foreground">{r.label}</dt>
                <dd className="min-w-0 truncate font-medium">{r.value}</dd>
              </div>
            ))}
          </dl>

          {/* Availability pill */}
          <div className="mt-6 flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-medium text-emerald-300">
              Available for new opportunities
            </span>
          </div>

          <div className="mt-5 flex gap-2">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="size-4" /> GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Linkedin className="size-4" /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
