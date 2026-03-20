"use client";

import { useRef } from "react";
import { useInView, type Variants } from "framer-motion";

export function useScrollAnimation(once = true, margin = "-30px" as const) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin });
  return { ref, isInView };
}

// Animation variants — content is always fully visible (opacity: 1).
// These are kept for any future micro-interaction use only.

export const fadeInUp: Variants = {
  hidden: { opacity: 1, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 1, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export const viewportConfig = {
  once: true,
  amount: 0.2 as const,
  margin: "0px 0px -50px 0px" as const,
};
