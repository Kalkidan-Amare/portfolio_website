"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * Site-wide ambient backdrop: grid overlay, aurora blobs, and a faint
 * noise layer. Fixed, non-interactive, and cheap (CSS transforms only).
 */
export function AmbientBackground() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      {/* Grid overlay, masked toward the top */}
      <div className="absolute inset-0 grid-overlay opacity-[0.5]" />

      {/* Aurora blobs */}
      <motion.div
        className="absolute -left-40 -top-40 h-[42rem] w-[42rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--primary) / 0.16), transparent 62%)",
        }}
        animate={reducedMotion ? undefined : { x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-40 top-1/3 h-[38rem] w-[38rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--purple) / 0.14), transparent 62%)",
        }}
        animate={reducedMotion ? undefined : { x: [0, -50, 0], y: [0, 40, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Noise + vignette */}
      <div className="absolute inset-0 noise opacity-[0.015]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,hsl(var(--background))_100%)]" />
    </div>
  );
}
