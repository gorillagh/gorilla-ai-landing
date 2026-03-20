import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center text-center pt-[100px] pb-20 px-6 relative overflow-hidden"
    >
      {/* Primary glow */}
      <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[140%] bg-[radial-gradient(ellipse_at_40%_40%,var(--hero-glow)_0%,transparent_50%)] animate-[heroGlow_12s_ease-in-out_infinite_alternate] transition-colors duration-500" />
      {/* Secondary glow */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[80%] bg-[radial-gradient(ellipse_at_60%_60%,var(--hero-glow-secondary)_0%,transparent_50%)] animate-[heroGlowSecondary_15s_ease-in-out_infinite_alternate] transition-colors duration-500" />
      {/* Subtle dot grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--text-muted) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-[2] max-w-[860px]">
        <div className="text-[4rem] md:text-[5rem] mb-8 inline-block animate-[iconFloat_6s_ease-in-out_infinite]">
          🦍
        </div>
        <h1 className="font-[family-name:var(--font-heading)] text-[clamp(3rem,8vw,6rem)] font-bold leading-[1.05] text-[var(--text-primary)] mb-5 tracking-[-0.03em] transition-colors duration-500">
          Gorilla{" "}
          <span className="text-[var(--gold)] relative inline-block">
            AI
            <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-[var(--gold)] rounded-full opacity-40" />
          </span>
        </h1>
        <p className="font-[family-name:var(--font-heading)] text-[clamp(1.05rem,2.5vw,1.5rem)] font-medium text-[var(--gold)] mb-4 tracking-[0.01em]">
          Custom AI Agents for African Businesses
        </p>
        <p className="text-[clamp(0.88rem,1.6vw,1.05rem)] text-[var(--text-muted)] mb-14 font-semibold tracking-[0.08em] uppercase">
          Stop Losing Customers. Start Automating.
        </p>
        <div>
          <Button href="#contact">Book a Free Discovery Call</Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--text-muted)] text-[0.7rem] font-semibold tracking-[0.18em] uppercase animate-[scrollHint_2.5s_ease-in-out_infinite]">
        Scroll ↓
      </div>
    </section>
  );
}
