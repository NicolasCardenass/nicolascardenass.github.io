"use client";

import { useEffect, useState } from "react";
import { THEME_STORAGE_KEY, isTheme, type Theme } from "@/lib/theme";

function readTheme(): Theme {
  const current = document.documentElement.getAttribute("data-theme");
  return isTheme(current) ? current : "dark";
}

type ThemeToggleProps = {
  labels: { toLight: string; toDark: string };
};

export function ThemeToggle({ labels }: ThemeToggleProps) {
  // `null` until mounted: the real theme is only known in the browser.
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    // Sync with the value applied by the inline script in <head>.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(readTheme());
  }, []);

  function toggle() {
    const next: Theme = readTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage may be unavailable (private mode); the theme still applies for this visit.
    }
    setTheme(next);
  }

  const label = theme === "dark" ? labels.toLight : labels.toDark;

  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className="tool">
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
        <circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M10 2.5a7.5 7.5 0 0 1 0 15z" fill="currentColor" />
      </svg>
    </button>
  );
}
