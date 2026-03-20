"use client";

import { useTheme } from "@/hooks/useTheme";

export function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();

  if (!mounted) {
    return (
      <button
        type="button"
        className="w-10 h-10 rounded-full border-2 border-[var(--gold)] bg-[var(--toggle-bg)] flex items-center justify-center text-xl transition-all duration-300 cursor-pointer"
        aria-label="Toggle theme"
      >
        🌙
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="w-10 h-10 rounded-full border-2 border-[var(--gold)] bg-[var(--toggle-bg)] cursor-pointer flex items-center justify-center text-xl transition-all duration-300 hover:border-[var(--gold-light)] hover:scale-110 hover:shadow-[0_0_12px_rgba(201,162,39,0.3)]"
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
}
