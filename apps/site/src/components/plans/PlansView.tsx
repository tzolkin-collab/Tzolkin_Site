"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PlansTable } from "@/components/home/PlansTable";
import { RegionMenu } from "@/components/layout/RegionMenu";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { TzolkinLogo } from "@/components/ui/TzolkinLogo";
import { EMAIL_CONTACT } from "@/data/contact";
import { base, homeCopy, type Locale } from "@/i18n/home";
import { MODES, type Mode } from "@/lib/plans";
import "@/app/tzolkin-home.css";
import "@/app/pt/cases/cases.css";

/** The plans on a page of their own: the header and footer of the cases page around the comparison table. */
export function PlansView({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  const home = base[locale] || "/";
  /* Business or Creator: picks the table and where the buttons lead. Remembered on this device. */
  const [mode, setMode] = useState<Mode>("business");
  useEffect(() => {
    try {
      const saved = localStorage.getItem("tz-mode") as Mode | null;
      if (saved && MODES.includes(saved)) setMode(saved);
    } catch {
      // Storage blocked: the page opens on Business.
    }
  }, []);
  const changeMode = (next: Mode) => {
    setMode(next);
    try {
      localStorage.setItem("tz-mode", next);
    } catch {
      // The choice still holds for this visit.
    }
  };
  const startHref = `${base[locale]}/start${mode === "creator" ? "?for=youtube" : ""}`;

  return (
    <div className="cs cs-plans">
      <header className="cs-bar">
        <Link href={home} className="tz-wordmark tz-focus-ring cs-brand" aria-label="TZOLKIN">
          <TzolkinLogo className="h-4 w-auto shrink-0" />
          <span>TZOLKIN</span>
        </Link>
        <nav aria-label={t.nav.primary} className="cs-nav">
          {locale === "pt" && <Link href="/pt/cases" className="tz-focus-ring">Cases</Link>}
          <ThemeToggle locale={locale} />
          <RegionMenu locale={locale} path="/plans" />
          <Link href={startHref} className="cs-btn cs-btn-sm" data-cta="plans-nav">{t.nav.cta}</Link>
        </nav>
      </header>
      <main>
        <div className="tz-home">
          <PlansTable locale={locale} mode={mode} onMode={changeMode} />
        </div>
      </main>
      <footer className="cs-foot">
        <p>{t.footer.talk}</p>
        <ul>
          <li><a className="cs-link tz-focus-ring" href={`mailto:${EMAIL_CONTACT}`} data-cta="plans-mail">{EMAIL_CONTACT}</a></li>
        </ul>
      </footer>
    </div>
  );
}
