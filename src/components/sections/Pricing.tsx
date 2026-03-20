import { PRICING_TIERS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function Pricing() {
  return (
    <section
      id="pricing"
      className="py-[140px] px-6 max-w-[1200px] mx-auto relative"
    >
      <SectionHeading
        label="Investment"
        title="Transparent Pricing.<br>Real ROI."
        description="Every package is custom-built for your business. These are starting ranges — your proposal will be tailored to your exact needs."
        center
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5 mt-16 items-start">
        {PRICING_TIERS.map((tier) => (
          <div
            key={tier.name}
            className={`bg-[var(--bg-card)] border rounded-2xl flex flex-col relative transition-all duration-500 ease-[var(--ease-out)] hover:-translate-y-1 ${
              tier.featured
                ? "border-[var(--gold)] bg-[image:var(--pricing-featured-bg)] shadow-[var(--pricing-featured-shadow)] md:scale-[1.05] z-10 py-14 px-9"
                : "border-[var(--border-card)] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] py-11 px-8"
            }`}
          >
            {/* Featured gold accent bar */}
            {tier.featured && (
              <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent rounded-full" />
            )}

            {tier.featured && tier.badge && (
              <Badge variant="pricing">{tier.badge}</Badge>
            )}

            <span className="text-[0.7rem] font-bold tracking-[0.2em] uppercase text-[var(--gold)] mb-3">
              {tier.tier}
            </span>
            <h3
              className={`font-[family-name:var(--font-heading)] font-bold text-[var(--text-primary)] mb-7 transition-colors duration-400 ${
                tier.featured ? "text-[1.6rem]" : "text-[1.4rem]"
              }`}
            >
              {tier.name}
            </h3>

            <div className="mb-2">
              <span className="text-[0.7rem] uppercase tracking-[0.1em] text-[var(--text-muted)] block mb-1">
                Setup
              </span>
              <span
                className={`font-[family-name:var(--font-heading)] font-bold text-[var(--text-primary)] transition-colors duration-400 ${
                  tier.featured ? "text-[1.35rem]" : "text-[1.2rem]"
                }`}
              >
                {tier.setup}
              </span>
            </div>
            <div className="mb-2">
              <span className="text-[0.7rem] uppercase tracking-[0.1em] text-[var(--text-muted)] block mb-1">
                Monthly
              </span>
              <span
                className={`font-[family-name:var(--font-heading)] font-bold text-[var(--text-primary)] transition-colors duration-400 ${
                  tier.featured ? "text-[1.35rem]" : "text-[1.2rem]"
                }`}
              >
                {tier.monthly}
              </span>
            </div>

            <div className="w-full h-px bg-[var(--border-light)] my-7 transition-colors duration-400" />

            <p className="text-[0.85rem] text-[var(--gold-dim)] italic mb-5">
              {tier.ideal}
            </p>
            <ul className="list-none flex-1 space-y-1">
              {tier.features.map((feature) => (
                <li
                  key={feature}
                  className="text-[0.88rem] text-[var(--text-secondary)] py-1.5 pl-6 relative before:content-[''] before:absolute before:left-0.5 before:top-[13px] before:w-2 before:h-2 before:bg-[var(--gold)] before:rounded-full before:opacity-70"
                >
                  {feature}
                </li>
              ))}
            </ul>
            <Button href="#contact" variant="outline" featured={tier.featured}>
              Get Started
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
