"use client";

import { useState, useEffect } from "react";
import { NAV_LINKS } from "@/lib/constants";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-100 flex items-center justify-between bg-[var(--bg-nav)] backdrop-blur-[24px] shadow-[var(--shadow-nav)] transition-all duration-300 ${
        scrolled ? "py-3 px-12" : "py-5 px-12"
      }`}
    >
      <a
        href="#"
        className="font-[family-name:var(--font-heading)] text-[1.35rem] font-bold text-[var(--gold)] no-underline tracking-[0.02em] flex items-center gap-2 transition-colors duration-300"
      >
        <span className="text-2xl">🦍</span>GORILLA AI
      </a>

      {/* Desktop nav links */}
      <ul className="hidden md:flex gap-9 list-none items-center">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-[var(--text-secondary)] no-underline text-[0.82rem] font-semibold tracking-[0.06em] uppercase transition-colors duration-300 hover:text-[var(--gold)]"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        <a
          href="#contact"
          className="hidden md:inline-block bg-[var(--gold)] text-white py-2.5 px-7 border-none rounded-md font-[family-name:var(--font-body)] font-bold text-[0.78rem] tracking-[0.06em] uppercase cursor-pointer no-underline transition-all duration-300 hover:bg-[var(--gold-light)] hover:-translate-y-px hover:shadow-[0_4px_16px_rgba(201,162,39,0.25)]"
        >
          Book a Call
        </a>
        <button
          className="md:hidden bg-none border-none text-[var(--text-primary)] text-2xl cursor-pointer p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <ul className="flex flex-col absolute top-full left-0 right-0 bg-[var(--bg-nav)] backdrop-blur-[24px] py-5 px-6 gap-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.08)] list-none md:hidden">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-[var(--text-secondary)] no-underline text-[0.82rem] font-semibold tracking-[0.06em] uppercase transition-colors duration-300 hover:text-[var(--gold)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
