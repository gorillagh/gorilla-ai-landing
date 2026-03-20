import { STEPS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function GetStarted() {
  return (
    <section
      id="get-started"
      className="py-[140px] px-6 max-w-[1200px] mx-auto relative"
    >
      <SectionHeading
        label="Get Started"
        title="Three Steps to Your AI Agent"
        center
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 mt-16 relative">
        {/* Connector line (desktop only) */}
        <div className="hidden md:block absolute top-[2.2rem] left-[16%] right-[16%] h-px bg-[var(--border-light)] transition-colors duration-400" />

        {STEPS.map((step, i) => (
          <div key={step.number} className="text-center relative group">
            {/* Step number circle */}
            <div className="w-[4.5rem] h-[4.5rem] mx-auto mb-6 rounded-full border-[1.5px] border-[var(--gold-border)] bg-[var(--bg-card)] flex items-center justify-center relative z-[1] transition-all duration-400 group-hover:border-[var(--gold)] group-hover:shadow-[0_0_20px_rgba(201,162,39,0.1)]">
              <span className="font-[family-name:var(--font-heading)] text-[1.3rem] font-bold text-[var(--gold)]">
                {step.number}
              </span>
            </div>
            <h3 className="font-[family-name:var(--font-heading)] text-[1.15rem] font-bold text-[var(--text-primary)] mb-3 transition-colors duration-400">
              {step.title}
            </h3>
            <p className="text-[0.92rem] text-[var(--text-secondary)] leading-[1.75] max-w-[320px] mx-auto">
              {step.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Button href="#contact">Book Your Free Discovery Call</Button>
      </div>
    </section>
  );
}
