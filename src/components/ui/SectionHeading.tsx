interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  center?: boolean;
}

export function SectionHeading({ label, title, description, center = false }: SectionHeadingProps) {
  return (
    <div className={center ? "text-center" : ""}>
      <div className={`flex items-center gap-3 mb-5 ${center ? "justify-center" : ""}`}>
        <span className="inline-block w-8 h-px bg-[var(--gold)] opacity-50" />
        <p className="font-[family-name:var(--font-body)] text-[0.7rem] font-bold tracking-[0.22em] uppercase text-[var(--gold)]">
          {label}
        </p>
        <span className="inline-block w-8 h-px bg-[var(--gold)] opacity-50" />
      </div>
      <h2
        className="font-[family-name:var(--font-heading)] text-[clamp(2rem,4.5vw,3rem)] font-bold text-[var(--text-primary)] mb-5 leading-[1.15] tracking-[-0.01em] transition-colors duration-500"
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {description && (
        <p className={`text-[1.05rem] text-[var(--text-secondary)] max-w-[600px] leading-[1.8] transition-colors duration-500 ${center ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
