"use client";

import { motion } from "framer-motion";
import { STEPS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export function GetStarted() {
  return (
    <section id="get-started" className="py-[120px] px-6 max-w-[1140px] mx-auto relative">
      <SectionHeading
        label="Get Started"
        title="Three Steps to Your AI Agent"
        center
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
        {STEPS.map((step, i) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0.15, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease }}
            className="text-center relative"
          >
            <div className="font-[family-name:var(--font-heading)] text-[3.5rem] font-bold text-[var(--step-number-color)] leading-none mb-4 transition-colors duration-400">
              {step.number}
            </div>
            <h3 className="font-[family-name:var(--font-heading)] text-[1.15rem] font-bold text-[var(--text-primary)] mb-2.5 transition-colors duration-400">
              {step.title}
            </h3>
            <p className="text-[0.92rem] text-[var(--text-secondary)] leading-[1.7]">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0.15, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.7, delay: 0.24, ease }}
        className="mt-14 text-center"
      >
        <Button href="#contact">Book Your Free Discovery Call</Button>
      </motion.div>
    </section>
  );
}
