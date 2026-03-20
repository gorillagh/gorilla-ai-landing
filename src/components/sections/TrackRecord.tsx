import { TRACK_RECORD } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

export function TrackRecord() {
  return (
    <section
      id="track-record"
      className="py-[140px] px-6 max-w-[1200px] mx-auto relative"
    >
      <SectionHeading
        label="Track Record"
        title="Production-Proven.<br>Battle-Tested."
        description="We don't build demos. We build systems that run real businesses, every day."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
        {TRACK_RECORD.map((item, i) => (
          <div
            key={item.name}
            className="group bg-[var(--bg-card)] border border-[var(--border-card)] rounded-2xl shadow-[var(--shadow-card)] relative overflow-hidden transition-all duration-500 ease-[var(--ease-out)] hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
          >
            {/* Left gold accent stripe */}
            <div className="absolute top-0 left-0 bottom-0 w-[3px] bg-gradient-to-b from-[var(--gold)] via-[var(--gold-light)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="p-9 md:p-10">
              {/* Case study number */}
              <div className="font-[family-name:var(--font-heading)] text-[3.5rem] font-bold text-[var(--step-number-color)] leading-none mb-4 transition-colors duration-400">
                {String(i + 1).padStart(2, "0")}
              </div>

              <Badge variant="industry">{item.industry}</Badge>

              <h3 className="font-[family-name:var(--font-heading)] text-[1.35rem] font-bold text-[var(--text-primary)] mb-3.5 mt-4 transition-colors duration-400">
                {item.name}
              </h3>
              <p className="text-[0.92rem] text-[var(--text-secondary)] leading-[1.75] mb-6">
                {item.description}
              </p>

              {/* Stat badge */}
              <div className="inline-flex items-center gap-2.5 py-2.5 px-5 bg-[var(--gold-subtle)] border border-[var(--gold-border)] rounded-lg text-[0.78rem] font-bold text-[var(--gold)] tracking-[0.04em] transition-all duration-300 group-hover:border-[var(--gold)] group-hover:bg-[rgba(201,162,39,0.1)]">
                <span className="text-[1rem]">{item.statIcon}</span>
                {item.stat}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
