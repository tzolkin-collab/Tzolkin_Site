"use client";

import { useEffect, useId, useRef, useState } from "react";
import { base, htmlLang, type Locale } from "@/i18n/home";

/** The regions the site is published for. Add a row here (and its copy) to open a new one. */
const regions: { locale: Locale; code: string; country: string; language: string }[] = [
  { locale: "en", code: "US", country: "United States", language: "English" },
  { locale: "pt", code: "BR", country: "Brasil", language: "Português" },
];
const label: Record<Locale, string> = { en: "Region and language", pt: "Região e idioma" };

/**
 * A button that opens the list of regions. Each row is a plain link to the same page in that
 * region, so it works without JavaScript state and search engines can follow it.
 * `path` is the page without the region prefix ("" for the home, "/start").
 */
export function RegionMenu({ locale, path = "" }: { locale: Locale; path?: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  const current = regions.find((r) => r.locale === locale) ?? regions[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      root.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="tz-region">
      <button type="button" className="tz-region-button" aria-label={`${label[locale]}: ${current.country}`} aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span>{current.code}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true" className="tz-region-chevron">
          <path d="M1.5 3.5 5 7l3.5-3.5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>
      <ul id={id} className="tz-region-list" hidden={!open}>
        {regions.map((r) => (
          <li key={r.locale}>
            <a
              href={`${base[r.locale]}${path}` || "/"}
              hrefLang={htmlLang[r.locale]}
              lang={htmlLang[r.locale]}
              aria-current={r.locale === locale ? "true" : undefined}
              className="tz-region-item"
              data-cta={`region-${r.code.toLowerCase()}`}
            >
              <span className="tz-region-code">{r.code}</span>
              <span className="tz-region-name">
                {r.country}
                <span className="tz-region-lang">{r.language}</span>
              </span>
              <span className="tz-region-dot" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
