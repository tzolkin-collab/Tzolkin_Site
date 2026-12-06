import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AppShell, teamNav } from "@/components/shell/AppShell";
import { PlatformKey, type Platform } from "@/components/ui/PlatformKey";
import { StatusPill } from "@/components/ui/StatusPill";

export const metadata: Metadata = { title: "A/B tests · Team" };

/* EXAMPLE DATA. Illustrative numbers, not API responses. */
interface Arm {
  src: string;
  title: string;
  /** null = the platform has not reported it yet. */
  value: number | null;
}
interface Test {
  id: string;
  client: string;
  slug: string;
  metric: string;
  unit: "usd" | "count" | "pct";
  /** For cost, lower wins. */
  lowerWins: boolean;
  day: number;
  days: number;
  accounts: { platform: Platform; name: string }[];
  arms: Arm[];
}

const tests: Test[] = [
  {
    id: "T-031", client: "Casa Aurora", slug: "casa-aurora", metric: "Cost per purchase", unit: "usd", lowerWins: true, day: 5, days: 7,
    accounts: [{ platform: "meta_ads", name: "Casa Aurora — US" }, { platform: "meta_ads", name: "Casa Aurora Outlet" }],
    arms: [
      { src: "/samples/hero-06.webp", title: "Hands-only WhatsApp demo", value: 13.1 },
      { src: "/samples/hero-05.webp", title: "“Still debugging at 2am?”", value: 14.9 },
    ],
  },
  {
    id: "T-030", client: "Atlas Homes", slug: "atlas-homes", metric: "Purchases", unit: "count", lowerWins: false, day: 2, days: 14,
    accounts: [{ platform: "google_ads", name: "Atlas Homes Search" }],
    arms: [
      { src: "/samples/hero-04.webp", title: "Tower B, showroom pitch", value: 9 },
      { src: "/samples/hero-03.webp", title: "Lot 14, sunrise reveal", value: 7 },
      { src: "/samples/hero-photo-01.jpg", title: "Still, model unit", value: null },
    ],
  },
  {
    id: "T-028", client: "Norte Fit", slug: "norte-fit", metric: "Click-through rate", unit: "pct", lowerWins: false, day: 7, days: 7,
    accounts: [{ platform: "meta_ads", name: "Norte Fit" }],
    arms: [
      { src: "/samples/hero-photo-02.jpg", title: "Trail shoe, splash", value: 2.84 },
      { src: "/samples/hero-06.webp", title: "Hook: “5am club”", value: 1.97 },
    ],
  },
];

const show = (t: Test, v: number | null) =>
  v === null ? "—" : t.unit === "usd" ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(v) : t.unit === "pct" ? `${v.toFixed(2)}%` : v.toLocaleString("en-US");

function leader(t: Test) {
  const scored = t.arms.filter((a) => a.value !== null);
  return [...scored].sort((a, b) => (t.lowerWins ? a.value! - b.value! : b.value! - a.value!))[0];
}

export default function TeamTestsPage() {
  const running = tests.filter((t) => t.day < t.days).length;
  return (
    <AppShell nav={teamNav} active="tests" brand={{ name: "Tzolkin team", organization: "Gustavo · Admin" }} unread={{ inbox: 2 }} footer="Example data · phase 0">
      <div className="mx-auto max-w-[1120px] px-5 pb-10 pt-2 lg:px-8 lg:pt-8">
        <h1 className="tz-page-title">A/B tests</h1>
        <p className="tz-num mt-1 text-[length:var(--text-dense)] text-[var(--ink-muted)]">
          {running} running · {tests.length - running} ended
        </p>

        <ul className="mt-7">
          {tests.map((t) => {
            const ended = t.day >= t.days;
            const lead = leader(t);
            return (
              <li key={t.id} className="border-t border-[var(--panel-border)] py-6 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-8">
                <div>
                  <div className="flex items-center justify-between gap-3 lg:block">
                    <Link href={`/team/clients/${t.slug}`} className="tz-focusable rounded-[6px] font-sans text-[1.0625rem] font-medium text-[var(--ink)] hover:underline">
                      {t.client}
                    </Link>
                    <div className="lg:mt-2">
                      <StatusPill tone={ended ? "inverse" : "neutral"}>{ended ? "Ended" : `Day ${t.day} of ${t.days}`}</StatusPill>
                    </div>
                  </div>
                  <p className="tz-num mt-2 text-[length:var(--text-dense)] text-[var(--ink-muted)]">
                    {t.id} · winner by {t.metric.toLowerCase()}
                  </p>
                  <ul className="mt-3 flex flex-col gap-1.5 text-[length:var(--text-dense)] text-[var(--ink-muted)]">
                    {t.accounts.map((a) => (
                      <li key={a.name} className="flex items-center gap-2">
                        <PlatformKey platform={a.platform} showName={false} size={14} />
                        <span className="truncate">{a.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ul className="mt-5 flex flex-col gap-3 lg:mt-0">
                  {t.arms.map((a) => {
                    const first = a === lead;
                    return (
                      <li key={a.title} className="flex items-center gap-3">
                        <span className="relative h-14 w-11 flex-none overflow-hidden rounded-[8px] bg-[var(--surface-2)]">
                          <Image src={a.src} alt="" fill sizes="44px" className="object-cover" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[length:var(--text-ui)] text-[var(--ink)]">{a.title}</span>
                          <span className="block text-[length:var(--text-meta)] text-[var(--ink-muted)]">
                            {a.value === null ? "No data from the platform yet" : first ? (ended ? "Winner" : "Leading") : "Behind"}
                          </span>
                        </span>
                        <span className={`tz-num flex-none font-sans text-[1.0625rem] ${first ? "font-medium text-[var(--ink)]" : "text-[var(--ink-muted)]"}`}>{show(t, a.value)}</span>
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
        <p className="border-t border-[var(--panel-border)] pt-4 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">Numbers come from each ad platform. A creative with no data shows a dash, never a zero.</p>
      </div>
    </AppShell>
  );
}
