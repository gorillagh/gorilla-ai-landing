import { WHY_US } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

export function WhyUs() {
  return (
    <section
      id="why-us"
      className="py-[140px] px-6 max-w-[1200px] mx-auto relative"
    >
      <SectionHeading
        label="Why Gorilla AI"
        title="Not Another Chatbot Company."
        center
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mt-14">
        {WHY_US.map((item, i) => (
          <Card key={item.title} delay={i * 0.06} className="text-center py-9 px-5">
            <div className="w-11 h-11 flex items-center justify-center text-[1.4rem] bg-[var(--gold-subtle)] rounded-xl mx-auto mb-4">
              {item.icon}
            </div>
            <h3 className="font-[family-name:var(--font-heading)] text-[0.95rem] font-bold text-[var(--text-primary)] mb-2.5 transition-colors duration-400">
              {item.title}
            </h3>
            <p className="text-[0.82rem] text-[var(--text-secondary)] leading-[1.65]">
              {item.description}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
