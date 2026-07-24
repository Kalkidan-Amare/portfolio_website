"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { revealVariants, inViewOnce } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span";
}

/**
 * Fade + rise + de-blur on scroll into view. Motion is automatically
 * neutralized by the global reduced-motion CSS reset.
 */
export function Reveal({ children, delay = 0, className, as = "div" }: RevealProps) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={inViewOnce}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
