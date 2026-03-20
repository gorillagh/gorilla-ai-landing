"use client";

import { PROBLEMS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

export function Problem() {
  return (
    <section id="problem" className="py-[120px] px-6 max-w-[1140px] mx-auto relative">
      <SectionHeading
        label="The Problem"
        title="Your Business Is Bleeding<br>Customers Right Now"
        description="Every unanswered message is a lost sale. Every manual task is money spent on what machines do better."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12">
        {PROBLEMS.map((item, i) => (
          <Card key={item.title} delay={i * 0.08} className="py-9 px-8">
            <span className="text-[1.6rem] mb-4 block">{item.icon}</span>
            <h3 className="font-[family-name:var(--font-heading)] text-[1.1rem] font-bold text-[var(--text-primary)] mb-2.5 transition-colors duration-400">
              {item.title}
            </h3>
            <p className="text-[0.92rem] text-[var(--text-secondary)] leading-[1.7]">
              {item.description}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
