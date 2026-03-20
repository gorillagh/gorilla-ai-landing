"use client";

import { motion } from "framer-motion";

interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
  featured?: boolean;
}

export function Button({ href, children, variant = "primary", className = "", featured = false }: ButtonProps) {
  const base = "inline-block font-[family-name:var(--font-body)] font-bold text-[0.78rem] tracking-[0.06em] uppercase text-center transition-all duration-300";

  const variants = {
    primary: "bg-[var(--gold)] text-white px-11 py-4 rounded-lg text-[0.9rem] hover:bg-[var(--gold-light)] hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(201,162,39,0.25)]",
    outline: featured
      ? "block mt-7 py-3.5 border-[1.5px] border-[var(--gold)] rounded-lg bg-[var(--gold)] text-white hover:bg-[var(--gold-light)] hover:-translate-y-px"
      : "block mt-7 py-3.5 border-[1.5px] border-[var(--gold)] rounded-lg text-[var(--gold)] hover:bg-[var(--gold)] hover:text-white hover:-translate-y-px",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={classes}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  );
}
