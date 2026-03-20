import { SOLUTIONS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

export function Solution() {
  return (
    <section
      id="solution"
      className="py-[140px] px-6 max-w-[1200px] mx-auto relative"
    >
      <SectionHeading
        label="The Solution"
        title="Your Custom AI Agent.<br>Always On. Always Sharp."
        description="We build AI agents tailored to your exact business — not a chatbot template. A real digital team member that works 24/7."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-14">
        {SOLUTIONS.map((item, i) => (
          <Card key={item.title} delay={i * 0.08} className="py-10 px-9">
            <div className="w-12 h-12 flex items-center justify-center text-[1.3rem] bg-[var(--gold-subtle)] border border-[var(--gold-border)] rounded-xl mb-5 transition-all duration-300">
              {item.icon}
            </div>
            <h3 className="font-[family-name:var(--font-heading)] text-[1.15rem] font-bold text-[var(--text-primary)] mb-2.5 transition-colors duration-400">
              {item.title}
            </h3>
            <p className="text-[0.92rem] text-[var(--text-secondary)] leading-[1.75]">
              {item.description}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
