"use client";

import type { Locale } from "@/i18n/home";
import { THEME_COLOR, THEME_KEY } from "@/lib/theme";

const label: Record<Locale, string> = { en: "Switch between light and dark", pt: "Alternar entre claro e escuro" };

/**
 * Flips the theme on <html>. The theme lives there, not in React state, so the icon is chosen
 * by CSS and the button renders the same on the server whatever this device has saved.
 */
export function ThemeToggle({ locale }: { locale: Locale }) {
  const flip = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[next]);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage blocked: the choice still holds for this page.
    }
  };

  return (
    <button type="button" className="tz-theme" aria-label={label[locale]} title={label[locale]} data-cta="theme" onClick={flip}>
      <svg className="tz-theme-sun" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
        <circle cx="9" cy="9" r="3.25" />
        <path d="M9 1.5v1.75M9 14.75v1.75M1.5 9h1.75M14.75 9h1.75M3.7 3.7l1.24 1.24M13.06 13.06l1.24 1.24M3.7 14.3l1.24-1.24M13.06 4.94l1.24-1.24" />
      </svg>
      <svg className="tz-theme-moon" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" aria-hidden="true">
        <path d="M15.25 10.9A6.75 6.75 0 0 1 7.1 2.75a6.75 6.75 0 1 0 8.15 8.15Z" />
      </svg>
    </button>
  );
}
