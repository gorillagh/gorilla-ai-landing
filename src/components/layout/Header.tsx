'use client';

import { useState, useEffect } from 'react';
import { NAV_LINKS } from '@/lib/constants';

export function Header() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [scrolled, setScrolled] = useState(false);

  // Sync theme state from vanilla JS
  useEffect(() => {
    const current = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    setTheme(current);

    const handleThemeChange = (e: Event) => {
      setTheme((e as CustomEvent).detail.theme);
    };
    window.addEventListener('theme-changed', handleThemeChange);
    return () => window.removeEventListener('theme-changed', handleThemeChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-100 flex items-center justify-between bg-[var(--bg-nav)] backdrop-blur-[20px] shadow-[var(--shadow-nav)] transition-all duration-500 ease-[var(--ease-out)] ${
        scrolled ? 'py-3 px-6 md:px-12' : 'py-5 px-6 md:px-12'
      }`}
    >
      <a
        href="#"
        className="font-[family-name:var(--font-heading)] text-[1.3rem] font-bold text-[var(--gold)] no-underline tracking-[0.02em] flex items-center gap-2.5 transition-all duration-300 hover:opacity-80"
      >
        <span className="text-[1.6rem]">🦍</span>
        <span>GORILLA AI</span>
      </a>

      <ul className="hidden md:flex gap-10 list-none items-center">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-[var(--text-secondary)] no-underline text-[0.78rem] font-semibold tracking-[0.08em] uppercase transition-all duration-300 hover:text-[var(--gold)] relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-[var(--gold)] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-4">
        <button
          type="button"
          data-theme-toggle
          className="w-10 h-10 rounded-full border-[1.5px] border-[var(--border-light)] bg-[var(--toggle-bg)] cursor-pointer flex items-center justify-center text-lg transition-all duration-300 ease-[var(--ease-out)] hover:border-[var(--gold)] hover:scale-110 hover:shadow-[0_0_16px_rgba(201,162,39,0.15)]"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <a
          href="#contact"
          className="hidden md:inline-block bg-[var(--gold)] text-white py-2.5 px-7 border-none rounded-lg font-[family-name:var(--font-body)] font-bold text-[0.75rem] tracking-[0.08em] uppercase cursor-pointer no-underline transition-all duration-300 ease-[var(--ease-out)] hover:bg-[var(--gold-light)] hover:-translate-y-px hover:shadow-[0_4px_20px_rgba(201,162,39,0.25)]"
        >
          Book a Call
        </a>
        <button
          type="button"
          data-mobile-menu
          className="md:hidden bg-transparent border-none text-[var(--text-primary)] text-2xl cursor-pointer p-1"
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      <ul
        data-mobile-nav
        className="flex flex-col absolute top-full left-0 right-0 bg-[var(--bg-nav)] backdrop-blur-[20px] py-6 px-6 gap-4 shadow-[0_8px_32px_rgba(0,0,0,0.08)] list-none md:hidden border-t border-[var(--border-light)]"
      >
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
    </nav>
  );
}
