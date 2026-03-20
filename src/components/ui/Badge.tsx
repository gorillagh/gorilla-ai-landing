interface BadgeProps {
  children: React.ReactNode;
  variant?: "industry" | "pricing";
}

export function Badge({ children, variant = "industry" }: BadgeProps) {
  const styles = {
    industry: "inline-block text-[0.68rem] font-bold tracking-[0.14em] uppercase text-[var(--gold)] bg-[var(--gold-subtle)] border border-[var(--gold-border)] px-3.5 py-1 rounded-md",
    pricing: "absolute top-[-1px] left-1/2 -translate-x-1/2 bg-[var(--gold)] text-white text-[0.65rem] font-bold tracking-[0.14em] uppercase py-1.5 px-5 rounded-b-lg shadow-[0_2px_8px_rgba(201,162,39,0.3)]",
  };

  return <span className={styles[variant]}>{children}</span>;
}
