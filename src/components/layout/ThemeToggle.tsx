"use client";

import { useTheme } from "@/hooks/useTheme";

export function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();

  if (!mounted) {
    return (
      <button
        className="w-10 h-10 rounded-full border border-[var(--border-light)] bg-[var(--toggle-bg)] flex items-center justify-center text-base transition-all duration-300"
        aria-label="Toggle theme"
      />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="w-10 h-10 rounded-full border border-[var(--border-light)] bg-[var(--toggle-bg)] cursor-pointer flex items-center justify-center text-base transition-all duration-300 hover:border-[var(--gold-border)] hover:scale-105"
      aria-label="Toggle theme"
    >
      {theme === "light" ? "☀️" : "🌙"}
    </button>
  );
}
