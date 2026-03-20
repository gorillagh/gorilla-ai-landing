interface BadgeProps {
  children: React.ReactNode;
  variant?: "industry" | "pricing";
}

export function Badge({ children, variant = "industry" }: BadgeProps) {
  const styles = {
    industry: "inline-block text-[0.68rem] font-bold tracking-[0.12em] uppercase text-[var(--gold)] bg-[var(--gold-subtle)] px-3 py-1 rounded",
    pricing: "absolute top-[-1px] left-1/2 -translate-x-1/2 bg-[var(--gold)] text-white text-[0.65rem] font-bold tracking-[0.12em] uppercase py-1 px-4.5 rounded-b-lg",
  };

  return <span className={styles[variant]}>{children}</span>;
}
