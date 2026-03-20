"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center text-center pt-[100px] px-6 relative overflow-hidden">
      {/* Glow background */}
      <div className="absolute top-[-30%] left-[-30%] w-[160%] h-[160%] bg-[radial-gradient(ellipse_at_50%_50%,var(--hero-glow)_0%,transparent_55%)] animate-[heroGlow_10s_ease-in-out_infinite_alternate] transition-colors duration-400" />

      <div className="relative z-[2] max-w-[800px]">
        <motion.div
          initial={{ opacity: 0.15, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="text-[3.5rem] mb-7 inline-block animate-[iconFloat_5s_ease-in-out_infinite]"
        >
          🦍
        </motion.div>
        <motion.h1
          initial={{ opacity: 0.15, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease }}
          className="font-[family-name:var(--font-heading)] text-[clamp(2.8rem,7vw,5.5rem)] font-bold leading-[1.08] text-[var(--text-primary)] mb-3 tracking-[-0.02em] transition-colors duration-400"
        >
          Gorilla <span className="text-[var(--gold)]">AI</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0.15, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease }}
          className="font-[family-name:var(--font-heading)] text-[clamp(1rem,2.2vw,1.35rem)] font-medium text-[var(--gold)] mb-3 tracking-[0.01em]"
        >
          Custom AI Agents for African Businesses
        </motion.p>
        <motion.p
          initial={{ opacity: 0.15, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease }}
          className="text-[clamp(0.95rem,1.8vw,1.15rem)] text-[var(--text-muted)] mb-12 font-medium tracking-[0.04em] uppercase"
        >
          Stop Losing Customers. Start Automating.
        </motion.p>
        <motion.div
          initial={{ opacity: 0.15, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, ease }}
        >
          <Button href="#contact">Book a Free Discovery Call</Button>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[var(--text-muted)] text-[0.72rem] font-semibold tracking-[0.15em] uppercase animate-[scrollHint_2.5s_ease-in-out_infinite]">
        Scroll ↓
      </div>
    </section>
  );
}
