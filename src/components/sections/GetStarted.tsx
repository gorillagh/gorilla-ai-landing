import { STEPS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function GetStarted() {
  return (
    <section id="get-started" className="py-[120px] px-6 max-w-[1140px] mx-auto relative">
      <SectionHeading
        label="Get Started"
        title="Three Steps to Your AI Agent"
        center
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
        {STEPS.map((step) => (
          <div
            key={step.number}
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
          </div>
        ))}
      </div>

      <div className="mt-14 text-center">
        <Button href="#contact">Book Your Free Discovery Call</Button>
      </div>
    </section>
  );
}
