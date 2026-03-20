interface CardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`group bg-[var(--bg-card)] border border-[var(--border-card)] rounded-2xl shadow-[var(--shadow-card)] transition-all duration-400 ease-[var(--ease-out)] hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] hover:border-[var(--gold-border)] ${className}`}
    >
      {children}
    </div>
  );
}
