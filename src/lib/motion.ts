import type { Variants, Transition } from "framer-motion";

/**
 * Centralized motion vocabulary. One easing curve, one timing scale — so every
 * animation across the site feels like the same hand made it. Tuned to feel
 * "engineered": quick, confident, no bounce.
 */

/** Signature easing — a soft, decisive ease-out (expo-like). */
export const EASE = [0.16, 1, 0.3, 1] as const;

export const DURATION = {
  fast: 0.35,
  base: 0.6,
  slow: 0.8,
} as const;

export const springSoft: Transition = {
  type: "spring",
  stiffness: 180,
  damping: 22,
  mass: 0.6,
};

/** Reveal: fade + rise + de-blur. */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: DURATION.slow, ease: EASE },
  },
};

/** Stagger container + item. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: DURATION.base, ease: EASE },
  },
};

/** Standard in-view viewport config: animate once, trigger a touch early. */
export const inViewOnce = { once: true, margin: "0px 0px -12% 0px" } as const;
