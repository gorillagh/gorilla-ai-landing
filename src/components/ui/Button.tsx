interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
  featured?: boolean;
}

export function Button({ href, children, variant = "primary", className = "", featured = false }: ButtonProps) {
  const base = "inline-block font-[family-name:var(--font-body)] font-bold text-[0.78rem] tracking-[0.08em] uppercase text-center transition-all duration-300 ease-[var(--ease-out)] active:scale-[0.97]";

  const variants = {
    primary: "bg-[var(--gold)] text-white px-12 py-4 rounded-lg text-[0.88rem] hover:bg-[var(--gold-light)] hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(201,162,39,0.3)]",
    outline: featured
      ? "block mt-8 py-3.5 border-[1.5px] border-[var(--gold)] rounded-lg bg-[var(--gold)] text-white hover:bg-[var(--gold-light)] hover:border-[var(--gold-light)] hover:-translate-y-px hover:shadow-[0_4px_20px_rgba(201,162,39,0.2)]"
      : "block mt-8 py-3.5 border-[1.5px] border-[var(--border-card)] rounded-lg text-[var(--text-secondary)] hover:border-[var(--gold)] hover:text-[var(--gold)] hover:-translate-y-px",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes}>
      {children}
    </button>
  );
}
