"use client";

import { WHY_US } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

export function WhyUs() {
  return (
    <section id="why-us" className="py-[120px] px-6 max-w-[1140px] mx-auto relative">
      <SectionHeading
        label="Why Gorilla AI"
        title="Not Another Chatbot Company."
        center
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mt-12">
        {WHY_US.map((item, i) => (
          <Card key={item.title} delay={i * 0.08} className="text-center py-8 px-5">
            <span className="text-[1.6rem] mb-3.5 block">{item.icon}</span>
            <h3 className="font-[family-name:var(--font-heading)] text-[0.95rem] font-bold text-[var(--text-primary)] mb-2 transition-colors duration-400">
              {item.title}
            </h3>
            <p className="text-[0.82rem] text-[var(--text-secondary)] leading-[1.6]">
              {item.description}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
