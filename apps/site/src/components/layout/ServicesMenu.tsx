"use client";

import { useEffect, useId, useRef, useState } from "react";
import { base, type Locale } from "@/i18n/home";
import { SERVICES, servicesCopy } from "@/i18n/services";

/** "Services" in the header: opens the five services, each one a plain link to its explanation. */
export function ServicesMenu({ locale, className = "" }: { locale: Locale; className?: string }) {
  const t = servicesCopy[locale];
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();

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
    <div ref={root} className="tz-services">
      <button type="button" className={`${className} tz-focus-ring`} aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        {t.nav}
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M1.5 3.5 5 7l3.5-3.5" stroke="currentColor" strokeWidth="1.2" /></svg>
      </button>
      <ul id={id} hidden={!open}>
        {SERVICES.map((s) => (
          <li key={s}>
            <a href={`${base[locale]}/services#${s}`} className="tz-focus-ring" data-cta={`menu-${s}`} onClick={() => setOpen(false)}>
              {t.items[s].name}
              <span>{t.items[s].want}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
