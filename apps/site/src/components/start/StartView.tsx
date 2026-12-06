import Link from "next/link";
import { RegionMenu } from "@/components/layout/RegionMenu";
import { LeadForm } from "@/components/lead/LeadForm";
import { TzolkinLogo } from "@/components/ui/TzolkinLogo";
import { base, type Locale } from "@/i18n/home";
import { startCopy } from "@/i18n/start";
import { CONTACT, TRACKS, type TrackId } from "@/lib/lead";

/** The request page, the same in both languages. */
export function StartView({ locale, track }: { locale: Locale; track?: string }) {
  const t = startCopy[locale];
  const initial: TrackId = track && track in TRACKS ? (track as TrackId) : "test-batch";

  return (
    <div className="min-h-svh">
      <header className="border-b border-[var(--border)]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-4 lg:px-10">
          <Link href={base[locale] || "/"} className="tz-wordmark tz-focus-ring inline-flex items-center gap-2.5 text-sm text-[var(--ink)]">
            <TzolkinLogo className="h-4 w-auto shrink-0" />
            <span>TZOLKIN</span>
          </Link>
          <div className="flex items-center gap-5">
            <Link href={`${base[locale]}/#offers`} className="tz-label tz-focus-ring text-[var(--ink-muted)] hover:text-[var(--ink)] max-sm:hidden">
              {t.back}
            </Link>
            <RegionMenu locale={locale} path="/start" />
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1200px] gap-x-16 gap-y-12 px-5 pb-20 pt-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:px-10 lg:pt-16">
        <div className="min-w-0">
          <p className="tz-label">{t.kicker}</p>
          <h1 className="tz-h2 mt-4 uppercase">{t.title}</h1>
          <p className="mt-4 max-w-[52ch] text-[length:var(--text-body-lg)] text-[var(--ink-muted)]">{t.lead}</p>
          <div className="mt-10 border-t border-[var(--border)] pt-10">
            <LeadForm initialTrack={initial} locale={locale} />
          </div>
        </div>

        <aside className="lg:border-l lg:border-[var(--border)] lg:pl-10">
          <h2 className="tz-label">{t.nextTitle}</h2>
          <ol className="mt-5">
            {t.next.map(([title, body], i) => (
              <li key={title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-t border-[var(--border)] py-5 first:border-t-0 first:pt-0">
                <span className="tz-label tz-tabular pt-0.5">0{i + 1}</span>
                <div>
                  <p className="text-[length:var(--text-body)] text-[var(--ink)]">{title}</p>
                  <p className="mt-1 text-[length:var(--text-mono-sm)] leading-6 text-[var(--ink-muted)]">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-[var(--border)] pt-5 text-[length:var(--text-mono-sm)] text-[var(--ink-muted)]">
            {t.preferMail}{" "}
            <a href={`mailto:${CONTACT}`} className="tz-focus-ring text-[var(--ink)] underline underline-offset-4">
              {CONTACT}
            </a>
          </p>
        </aside>
      </main>
    </div>
  );
}
