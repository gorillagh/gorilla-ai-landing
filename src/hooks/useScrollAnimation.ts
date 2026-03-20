"use client";

import { useRef } from "react";
import { useInView, type Variants } from "framer-motion";

export function useScrollAnimation(once = true, margin = "-30px" as const) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin });
  return { ref, isInView };
}

// Animation variants that keep content visible by default.
// Initial state uses opacity 0.15 minimum so content is never fully hidden.

export const fadeInUp: Variants = {
  hidden: { opacity: 0.15, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0.15 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0.15, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export const viewportConfig = {
  once: true,
  amount: 0.2 as const,
  margin: "0px 0px -50px 0px" as const,
};
