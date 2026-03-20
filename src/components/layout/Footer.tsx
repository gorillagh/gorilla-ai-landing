import { COMPANY, FOOTER_LINKS, SOCIAL_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[var(--bg-footer)] pt-24 px-6 relative transition-colors duration-500"
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--gold-border)] to-transparent" />

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-14 pb-14">
        {/* Brand */}
        <div>
          <h2 className="font-[family-name:var(--font-heading)] text-[1.5rem] font-bold text-[var(--gold)] mb-4 flex items-center gap-2.5">
            <span className="text-[1.8rem]">🦍</span>
            {COMPANY.name}
          </h2>
          <p className="text-[0.9rem] text-[var(--text-secondary)] leading-[1.8] max-w-[360px]">
            {COMPANY.description}
          </p>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-[0.7rem] font-bold tracking-[0.2em] uppercase text-[var(--gold)] mb-5">
            Contact
          </h4>
          <p className="block text-[0.88rem] text-[var(--text-secondary)] mb-3">
            {COMPANY.contact.name}
          </p>
          <a
            href={COMPANY.contact.phoneHref}
            className="block text-[0.88rem] text-[var(--text-secondary)] no-underline mb-3 transition-colors duration-300 hover:text-[var(--gold)]"
          >
            {COMPANY.contact.phone}
          </a>
          <a
            href={`mailto:${COMPANY.contact.email}`}
            className="block text-[0.88rem] text-[var(--text-secondary)] no-underline mb-3 transition-colors duration-300 hover:text-[var(--gold)]"
          >
            {COMPANY.contact.email}
          </a>
          <p className="block text-[0.88rem] text-[var(--text-secondary)] mb-3">
            {COMPANY.contact.location}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-[0.7rem] font-bold tracking-[0.2em] uppercase text-[var(--gold)] mb-5">
            Quick Links
          </h4>
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block text-[0.88rem] text-[var(--text-secondary)] no-underline mb-3 transition-colors duration-300 hover:text-[var(--gold)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Connect */}
        <div>
          <h4 className="text-[0.7rem] font-bold tracking-[0.2em] uppercase text-[var(--gold)] mb-5">
            Connect
          </h4>
          <div className="flex gap-3 mt-2">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                className="w-10 h-10 rounded-lg border border-[var(--border-light)] flex items-center justify-center text-base text-[var(--text-secondary)] no-underline transition-all duration-300 hover:border-[var(--gold)] hover:text-[var(--gold)] hover:bg-[var(--gold-subtle)] hover:scale-105"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-[1200px] mx-auto py-7 border-t border-[var(--border-light)] flex flex-col sm:flex-row justify-between items-center text-[0.78rem] text-[var(--text-muted)] gap-3 transition-colors duration-400">
        <span>&copy; 2026 Gorilla AI. All rights reserved.</span>
        <span>Accra, Ghana 🇬🇭</span>
      </div>
    </footer>
  );
}
