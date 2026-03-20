"use client";

import { motion } from "framer-motion";
import { PRICING_TIERS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export function Pricing() {
  return (
    <section id="pricing" className="py-[120px] px-6 max-w-[1140px] mx-auto relative">
      <SectionHeading
        label="Investment"
        title="Transparent Pricing.<br>Real ROI."
        description="Every package is custom-built for your business. These are starting ranges — your proposal will be tailored to your exact needs."
        center
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14 items-start">
        {PRICING_TIERS.map((tier, i) => (
          <motion.div
            key={tier.name}
            initial={{ opacity: 0.15, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease }}
            whileHover={{ y: -3 }}
            className={`bg-[var(--bg-card)] border rounded-2xl py-11 px-8 flex flex-col relative shadow-[var(--shadow-card)] transition-all duration-400 ${
              tier.featured
                ? "border-[var(--gold)] bg-[image:var(--pricing-featured-bg)] scale-[1.03] shadow-[0_8px_32px_rgba(201,162,39,0.1),var(--shadow-card)] md:scale-[1.03]"
                : "border-[var(--border-card)]"
            }`}
          >
            {tier.featured && tier.badge && (
              <Badge variant="pricing">{tier.badge}</Badge>
            )}
            <span className="text-[0.72rem] font-bold tracking-[0.18em] uppercase text-[var(--gold)] mb-2.5">
              {tier.tier}
            </span>
            <h3 className="font-[family-name:var(--font-heading)] text-[1.45rem] font-bold text-[var(--text-primary)] mb-6 transition-colors duration-400">
              {tier.name}
            </h3>
            <div className="mb-1.5">
              <span className="text-[0.72rem] uppercase tracking-[0.08em] text-[var(--text-muted)] block mb-0.5">Setup</span>
              <span className="font-[family-name:var(--font-heading)] text-[1.25rem] font-bold text-[var(--text-primary)] transition-colors duration-400">{tier.setup}</span>
            </div>
            <div className="mb-1.5">
              <span className="text-[0.72rem] uppercase tracking-[0.08em] text-[var(--text-muted)] block mb-0.5">Monthly</span>
              <span className="font-[family-name:var(--font-heading)] text-[1.25rem] font-bold text-[var(--text-primary)] transition-colors duration-400">{tier.monthly}</span>
            </div>
            <div className="w-full h-px bg-[var(--border-light)] my-6 transition-colors duration-400" />
            <p className="text-[0.85rem] text-[var(--gold-dim)] italic mb-4.5">{tier.ideal}</p>
            <ul className="list-none flex-1">
              {tier.features.map((feature) => (
                <li key={feature} className="text-[0.88rem] text-[var(--text-secondary)] py-1.5 pl-5 relative before:content-[''] before:absolute before:left-0.5 before:top-3 before:w-1.5 before:h-1.5 before:bg-[var(--gold)] before:rounded-full">
                  {feature}
                </li>
              ))}
            </ul>
            <Button href="#contact" variant="outline" featured={tier.featured}>
              Get Started
            </Button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
