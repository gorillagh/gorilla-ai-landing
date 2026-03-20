interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  center?: boolean;
}

export function SectionHeading({ label, title, description, center = false }: SectionHeadingProps) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className="font-[family-name:var(--font-body)] text-[0.72rem] font-bold tracking-[0.2em] uppercase text-[var(--gold)] mb-4">
        {label}
      </p>
      <h2
        className="font-[family-name:var(--font-heading)] text-[clamp(1.9rem,4vw,2.8rem)] font-bold text-[var(--text-primary)] mb-5 leading-[1.2] transition-colors duration-400"
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {description && (
        <p className={`text-[1.05rem] text-[var(--text-secondary)] max-w-[580px] leading-[1.8] transition-colors duration-400 ${center ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
