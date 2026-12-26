"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PlansTable } from "@/components/home/PlansTable";
import { PageBar } from "@/components/layout/PageBar";
import { EMAIL_CONTACT } from "@/data/contact";
import { base, homeCopy, type Locale } from "@/i18n/home";
import { MODES, type Mode } from "@/lib/plans";
import "@/app/tzolkin-home.css";
import "@/app/pt/cases/cases.css";

/** The plans on a page of their own: the header and footer of the cases page around the comparison table. */
export function PlansView({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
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
      <PageBar locale={locale} path="/plans" startHref={startHref} />
      <main>
        <div className="tz-home">
          <PlansTable locale={locale} mode={mode} onMode={changeMode} />
        </div>
      </main>
      <footer className="cs-foot">
        <p>{t.footer.talk}</p>
        <ul>
          <li><Link className="cs-link tz-focus-ring" href={`${base[locale]}/faq`} data-cta="plans-faq">{t.nav.faq}</Link></li>
          <li><a className="cs-link tz-focus-ring" href={`mailto:${EMAIL_CONTACT}`} data-cta="plans-mail">{EMAIL_CONTACT}</a></li>
        </ul>
      </footer>
    </div>
  );
}
