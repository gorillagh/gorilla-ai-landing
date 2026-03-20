export function SectionDivider() {
  return (
    <div className="max-w-[1200px] mx-auto flex items-center gap-4 px-6">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[var(--border-light)] transition-colors duration-400" />
      <div className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] opacity-30" />
      <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[var(--border-light)] transition-colors duration-400" />
    </div>
  );
}
