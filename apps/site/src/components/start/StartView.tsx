import Link from "next/link";
import { RegionMenu } from "@/components/layout/RegionMenu";
import { LeadForm } from "@/components/lead/LeadForm";
import { TzolkinLogo } from "@/components/ui/TzolkinLogo";
import { base, type Locale } from "@/i18n/home";
import { startCopy } from "@/i18n/start";
import { SEGMENTS, TRACKS, type Segment, type TrackId } from "@/lib/lead";

/** The request page, the same in both languages: a quiet header and one question at a time. */
export function StartView({ locale, track, segment }: { locale: Locale; track?: string; segment?: string }) {
  const t = startCopy[locale];
  const initialTrack = track && track in TRACKS ? (track as TrackId) : null;
  // The offer buttons on the landing are ad offers, so they already say the kind of business.
  const initialSegment = SEGMENTS.includes(segment as Segment) ? (segment as Segment) : initialTrack ? "online" : null;

  return (
    <div className="flex min-h-svh flex-col">
      <header className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-5 py-5 lg:px-10">
        <Link href={base[locale] || "/"} className="tz-wordmark tz-focus-ring inline-flex items-center gap-2.5 text-sm text-[var(--ink)]">
          <TzolkinLogo className="h-4 w-auto shrink-0" />
          <span>TZOLKIN</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href={base[locale] || "/"} className="tz-step-quiet tz-focus-ring max-sm:hidden">
            {t.back}
          </Link>
          <RegionMenu locale={locale} path="/start" />
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 pb-16 pt-4 sm:pt-[8svh] lg:px-10">
        <LeadForm initialSegment={initialSegment} initialTrack={initialTrack} locale={locale} />
      </main>
    </div>
  );
}
