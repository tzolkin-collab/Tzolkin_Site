import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/lead/LeadForm";
import { TzolkinLogo } from "@/components/ui/TzolkinLogo";
import { CONTACT, TRACKS, type TrackId } from "@/lib/lead";

export const metadata: Metadata = {
  title: "Request a Test Batch — TZOLKIN",
  description: "Tell us the brand, the ad spend and where the ads run. We reply with the scope and the price.",
};

const next = [
  ["01", "You send this request", "Five answers. It takes about a minute."],
  ["02", "We reply with scope and price", "By e-mail, for your brand and your platforms. You approve before anything is charged."],
  ["03", "Production starts when you approve", "A Test Batch is delivered in five business days. Scale Engine runs in weekly sprints."],
] as const;

export default async function StartPage({ searchParams }: { searchParams: Promise<{ track?: string }> }) {
  const { track } = await searchParams;
  const initial: TrackId = track && track in TRACKS ? (track as TrackId) : "test-batch";

  return (
    <div className="min-h-svh">
      <header className="border-b border-[var(--border)]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-4 lg:px-10">
          <Link href="/" className="tz-wordmark tz-focus-ring inline-flex items-center gap-2.5 text-sm text-[var(--ink)]">
            <TzolkinLogo className="h-4 w-auto shrink-0" />
            <span>TZOLKIN</span>
          </Link>
          <Link href="/#offers" className="tz-label tz-focus-ring text-[var(--ink-muted)] hover:text-[var(--ink)]">
            Back to offers
          </Link>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1200px] gap-x-16 gap-y-12 px-5 pb-20 pt-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:px-10 lg:pt-16">
        <div className="min-w-0">
          <p className="tz-label">Start</p>
          <h1 className="tz-h2 mt-4 uppercase">Tell us what you sell and where you run it.</h1>
          <p className="mt-4 max-w-[52ch] text-[length:var(--text-body-lg)] text-[var(--ink-muted)]">
            We reply with a fixed scope and a price. No call needed to get the number.
          </p>
          <div className="mt-10 border-t border-[var(--border)] pt-10">
            <LeadForm initialTrack={initial} />
          </div>
        </div>

        <aside className="lg:border-l lg:border-[var(--border)] lg:pl-10">
          <h2 className="tz-label">What happens next</h2>
          <ol className="mt-5">
            {next.map(([n, title, body]) => (
              <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-t border-[var(--border)] py-5 first:border-t-0 first:pt-0">
                <span className="tz-label tz-tabular pt-0.5">{n}</span>
                <div>
                  <p className="text-[length:var(--text-body)] text-[var(--ink)]">{title}</p>
                  <p className="mt-1 text-[length:var(--text-mono-sm)] leading-6 text-[var(--ink-muted)]">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-[var(--border)] pt-5 text-[length:var(--text-mono-sm)] text-[var(--ink-muted)]">
            Prefer e-mail?{" "}
            <a href={`mailto:${CONTACT}`} className="tz-focus-ring text-[var(--ink)] underline underline-offset-4">
              {CONTACT}
            </a>
          </p>
        </aside>
      </main>
    </div>
  );
}
