"use client";

import { motion } from "framer-motion";
import { TRACK_RECORD } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export function TrackRecord() {
  return (
    <section id="track-record" className="py-[120px] px-6 max-w-[1140px] mx-auto relative">
      <SectionHeading
        label="Track Record"
        title="Production-Proven.<br>Battle-Tested."
        description="We don't build demos. We build systems that run real businesses, every day."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {TRACK_RECORD.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0.15, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease }}
            whileHover={{ y: -2 }}
            className="group bg-[var(--bg-card)] border border-[var(--border-card)] rounded-2xl py-10 px-8 shadow-[var(--shadow-card)] relative overflow-hidden transition-all duration-400 hover:shadow-[var(--shadow-card-hover)]"
          >
            {/* Top accent bar on hover */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[var(--gold)] to-[var(--gold-light)] rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

            <Badge variant="industry">{item.industry}</Badge>
            <h3 className="font-[family-name:var(--font-heading)] text-[1.3rem] font-bold text-[var(--text-primary)] mb-3 mt-4 transition-colors duration-400">
              {item.name}
            </h3>
            <p className="text-[0.92rem] text-[var(--text-secondary)] leading-[1.7] mb-5">
              {item.description}
            </p>
            <span className="inline-flex items-center gap-2 py-2 px-4 bg-[var(--gold-subtle)] border border-[var(--gold-border)] rounded-lg text-[0.78rem] font-bold text-[var(--gold)] tracking-[0.03em]">
              <span className="text-[0.9rem]">{item.statIcon}</span>
              {item.stat}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
