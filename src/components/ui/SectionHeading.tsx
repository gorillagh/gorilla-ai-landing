"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  center?: boolean;
}

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export function SectionHeading({ label, title, description, center = false }: SectionHeadingProps) {
  return (
    <div className={center ? "text-center" : ""}>
      <motion.p
        initial={{ opacity: 0.15, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.7, ease }}
        className="font-[family-name:var(--font-body)] text-[0.72rem] font-bold tracking-[0.2em] uppercase text-[var(--gold)] mb-4"
      >
        {label}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0.15, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.7, delay: 0.08, ease }}
        className="font-[family-name:var(--font-heading)] text-[clamp(1.9rem,4vw,2.8rem)] font-bold text-[var(--text-primary)] mb-5 leading-[1.2] transition-colors duration-400"
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {description && (
        <motion.p
          initial={{ opacity: 0.15, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.7, delay: 0.16, ease }}
          className={`text-[1.05rem] text-[var(--text-secondary)] max-w-[580px] leading-[1.8] transition-colors duration-400 ${center ? "mx-auto" : ""}`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
