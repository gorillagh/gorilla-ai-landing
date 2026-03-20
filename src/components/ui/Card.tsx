"use client";

import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Card({ children, className = "", delay = 0 }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0.15, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2, boxShadow: "var(--shadow-card-hover)" }}
      className={`bg-[var(--bg-card)] border border-[var(--border-card)] rounded-xl shadow-[var(--shadow-card)] transition-colors duration-400 ${className}`}
    >
      {children}
    </motion.div>
  );
}
