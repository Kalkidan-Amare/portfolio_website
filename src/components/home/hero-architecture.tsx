"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * Subtle animated architecture diagram behind the hero: nodes connected by
 * lines with signals traveling along them (like events moving through a
 * system). Decorative, non-interactive, GPU-cheap.
 */
const nodes = [
  { x: 12, y: 30 },
  { x: 40, y: 18 },
  { x: 40, y: 46 },
  { x: 68, y: 30 },
  { x: 68, y: 62 },
  { x: 90, y: 46 },
];

const edges: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [2, 4],
  [3, 5],
  [4, 5],
];

export function HeroArchitecture() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <svg
      aria-hidden
      className="absolute inset-0 hidden h-full w-full opacity-50 [mask-image:linear-gradient(to_right,transparent_45%,black_65%)] lg:block"
      viewBox="0 0 100 80"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.5" />
          <stop offset="100%" stopColor="hsl(var(--purple))" stopOpacity="0" />
        </linearGradient>
      </defs>

      {edges.map(([a, b], i) => {
        const from = nodes[a]!;
        const to = nodes[b]!;
        return (
          <g key={i}>
            <line
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="hsl(var(--muted-foreground) / 0.35)"
              strokeWidth="0.2"
            />
            {!reducedMotion && (
              <motion.circle
                r="0.6"
                fill="hsl(var(--primary))"
                initial={{ cx: from.x, cy: from.y, opacity: 0 }}
                animate={{
                  cx: [from.x, to.x],
                  cy: [from.y, to.y],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "easeInOut",
                }}
              />
            )}
          </g>
        );
      })}

      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r="1.4" fill="hsl(var(--surface-raised))" stroke="hsl(var(--muted-foreground) / 0.45)" strokeWidth="0.2" />
          <circle cx={n.x} cy={n.y} r="0.6" fill="hsl(var(--primary))" opacity="0.8" />
        </g>
      ))}
    </svg>
  );
}
