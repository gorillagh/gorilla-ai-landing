"use client";

import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <motion.div
      whileHover={{ y: -2, boxShadow: "var(--shadow-card-hover)" }}
      className={`bg-[var(--bg-card)] border border-[var(--border-card)] rounded-xl shadow-[var(--shadow-card)] transition-colors duration-400 ${className}`}
    >
      {children}
    </motion.div>
  );
}
