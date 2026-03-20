import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center text-center pt-[100px] px-6 relative overflow-hidden">
      {/* Glow background */}
      <div className="absolute top-[-30%] left-[-30%] w-[160%] h-[160%] bg-[radial-gradient(ellipse_at_50%_50%,var(--hero-glow)_0%,transparent_55%)] animate-[heroGlow_10s_ease-in-out_infinite_alternate] transition-colors duration-400" />

      <div className="relative z-[2] max-w-[800px]">
        <div className="text-[3.5rem] mb-7 inline-block animate-[iconFloat_5s_ease-in-out_infinite]">
          🦍
        </div>
        <h1 className="font-[family-name:var(--font-heading)] text-[clamp(2.8rem,7vw,5.5rem)] font-bold leading-[1.08] text-[var(--text-primary)] mb-3 tracking-[-0.02em] transition-colors duration-400">
          Gorilla <span className="text-[var(--gold)]">AI</span>
        </h1>
        <p className="font-[family-name:var(--font-heading)] text-[clamp(1rem,2.2vw,1.35rem)] font-medium text-[var(--gold)] mb-3 tracking-[0.01em]">
          Custom AI Agents for African Businesses
        </p>
        <p className="text-[clamp(0.95rem,1.8vw,1.15rem)] text-[var(--text-muted)] mb-12 font-medium tracking-[0.04em] uppercase">
          Stop Losing Customers. Start Automating.
        </p>
        <div>
          <Button href="#contact">Book a Free Discovery Call</Button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[var(--text-muted)] text-[0.72rem] font-semibold tracking-[0.15em] uppercase animate-[scrollHint_2.5s_ease-in-out_infinite]">
        Scroll ↓
      </div>
    </section>
  );
}
