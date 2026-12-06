import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { CompareBars } from "@/components/charts/CompareBars";
import { TrendChart } from "@/components/charts/TrendChart";
import { AppShell } from "@/components/shell/AppShell";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PlatformAvatar, PlatformKey, platformName, type Platform } from "@/components/ui/PlatformKey";
import { PrivacyToggle } from "@/components/ui/PrivacyToggle";
import { StatusPill } from "@/components/ui/StatusPill";

export const metadata: Metadata = { title: "Home" };

/*
 * EXAMPLE DATA. Phase-0 composition reference: no real client, no real API response.
 * Phase 2 replaces these constants with synced metrics.
 */
const usd = (v: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(v);

const purchasesNow = [38, 41, 36, 44, 47, 43, 52, 49, 55, 51, 58, 62, 57, 66, 61, 69, 72, 68, 75, 71, 79, 83, 78, 86, 91, 88, 94, 102];
const purchasesPrev = [35, 33, 37, 36, 40, 38, 41, 43, 40, 45, 44, 47, 46, 49, 48, 51, 50, 54, 52, 55, 57, 54, 59, 58, 61, 60, 63, 62];
const totalPurchases = purchasesNow.reduce((a, b) => a + b, 0);
const totalSpend = 16311.75;

const shortcuts: { icon: IconName; label: string; primary?: boolean }[] = [
  { icon: "plus", label: "Request", primary: true },
  { icon: "publish", label: "Publish" },
  { icon: "split", label: "A/B test" },
  { icon: "invoice", label: "Invoices" },
  { icon: "link", label: "Accounts" },
];

const creatives = [
  { src: "/samples/hero-03.webp", title: "Lot 14 — sunrise reveal", cpp: 11.08, tag: "Winner" as const },
  { src: "/samples/hero-06.webp", title: "Hands-only WhatsApp demo", cpp: 13.1, tag: "Testing" as const },
  { src: "/samples/hero-05.webp", title: "“Still debugging at 2am?”", cpp: 14.9 },
  { src: "/samples/hero-04.webp", title: "Tower B, showroom pitch", cpp: 16.25 },
];

const winnerRuns: { platform: Platform; account: string; cpp: number }[] = [
  { platform: "meta_ads", account: "Casa Aurora — US", cpp: 10.62 },
  { platform: "meta_ads", account: "Casa Aurora Outlet", cpp: 11.84 },
  { platform: "google_ads", account: "Casa Aurora Search", cpp: 12.57 },
];

const accounts: { platform: Platform; name: string; value: string; sub: string }[] = [
  { platform: "meta_ads", name: "Casa Aurora — US", value: usd(9412.6), sub: "1,118 purchases" },
  { platform: "meta_ads", name: "Casa Aurora Outlet", value: usd(4180.25), sub: "408 purchases" },
  { platform: "google_ads", name: "Casa Aurora Search", value: usd(2718.9), sub: "290 purchases" },
  { platform: "instagram", name: "@casaaurora", value: "182,340", sub: "organic views" },
];

export default function HomePage() {
  return (
    <AppShell active="overview" brand={{ name: "Casa Aurora", organization: "Example brand" }} unread={{ messages: 2 }} footer="Example data · phase 0">
      <div className="mx-auto grid max-w-[1120px] grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_23rem]">
        {/* ── Main column ───────────────────────────────────────────── */}
        <div className="min-w-0 lg:border-r lg:border-[var(--panel-border)]">
          {/* Balance block */}
          <div className="px-5 pb-6 pt-2 lg:px-8 lg:pt-8">
            <div className="flex items-center justify-between">
              <p className="font-sans text-[length:var(--text-title)] font-medium tracking-[-0.015em]">Hi, Marina</p>
              <div className="hidden lg:block">
                <PrivacyToggle />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div>
                <a href="#" className="tz-focusable flex items-center justify-between rounded-[12px] lg:justify-start lg:gap-1">
                  <span className="text-[length:var(--text-ui)] text-[var(--ink-muted)]">Purchases from your creatives</span>
                  <Icon name="chevron" size={20} className="text-[var(--ink-muted)]" />
                </a>
                <p className="tz-figure tz-money mt-2 w-fit">{totalPurchases.toLocaleString("en-US")}</p>
                <p className="mt-3 text-[length:var(--text-ui)] text-[var(--ink-muted)]">
                  <span className="tz-num font-medium text-[var(--positive)]">31.4% more</span> than the previous 28 days
                </p>
              </div>
              <dl className="grid grid-cols-3 divide-x divide-[var(--panel-border)] rounded-[var(--radius-surface)] bg-[var(--panel)] lg:min-w-[23rem]">
                <HeroStat label="Per purchase" value={usd(totalSpend / totalPurchases)} trend="8.1% lower" />
                <HeroStat label="Ad spend" value={usd(totalSpend).replace(/\.\d+$/, "")} trend="19.2% more" neutral />
                <HeroStat label="Hook rate" value="31.3%" trend="3.4 pts up" />
              </dl>
            </div>
          </div>

          {/* Shortcuts */}
          <div className="tz-scroll-x scroll-px-3 gap-1 px-3 pb-7 lg:px-6">
            {shortcuts.map((s) => (
              <button key={s.label} type="button" data-primary={s.primary ? "" : undefined} className="tz-shortcut tz-focusable snap-start rounded-[12px]">
                <span>
                  <Icon name={s.icon} />
                </span>
                {s.label}
              </button>
            ))}
          </div>

          {/* What needs you */}
          <div className="tz-scroll-x scroll-px-5 gap-3 px-5 pb-7 lg:px-8">
            <Notice title="Invoice due tomorrow" body={<><span className="tz-num tz-money">{usd(900)}</span> · 10 static ads, delivered Dec 5</>} action="Pay invoice" primary />
            <Notice title="@casaaurora.outlet stopped syncing" body="Instagram access expired on Dec 3. Results for it are paused." action="Reconnect" />
          </div>

          {/* Creatives */}
          <Section title="Your creatives" href="#">
            <div className="mb-6 grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-6">
              <div className="relative aspect-[9/16] overflow-hidden rounded-[var(--radius-media)] bg-[var(--panel-raised)]">
                {/* The product is video: the winner plays, muted. Everything else on screen stays still.
                    suppressHydrationWarning: browsers/extensions tag <video> with their own classes before React hydrates. */}
                <video suppressHydrationWarning className="absolute inset-0 size-full object-cover motion-reduce:hidden" src="/samples/hero-03.mp4" poster="/samples/hero-03.webp" muted loop playsInline autoPlay preload="metadata" aria-label="Lot 14 — sunrise reveal, playing muted" />
                <Image src="/samples/hero-03.webp" alt="Lot 14 — sunrise reveal" fill sizes="152px" className="hidden object-cover motion-reduce:block" />
              </div>
              <div className="flex min-w-0 flex-col items-start py-1">
                <StatusPill tone="inverse">Winner this period</StatusPill>
                <p className="mt-3 font-sans text-[length:var(--text-title)] font-medium leading-tight tracking-[-0.015em] text-[var(--ink)]">Lot 14 — sunrise reveal</p>
                <p className="mt-2 text-[length:var(--text-ui)] leading-6 text-[var(--ink-muted)]">
                  <span className="tz-num tz-money font-medium text-[var(--ink)]">{usd(11.08)}</span> per purchase on 3 accounts. Your other creatives average{" "}
                  <span className="tz-num tz-money">{usd(14.77)}</span>.
                </p>
                <table className="mt-4 w-full max-w-[26rem] border-collapse text-left text-[length:var(--text-dense)] max-sm:hidden">
                  <tbody>
                    {winnerRuns.map((r) => (
                      <tr key={r.account} className="border-t border-[var(--panel-border)]">
                        <td className="py-2 pr-4 text-[var(--ink-muted)]">
                          <span className="flex items-center gap-2">
                            <PlatformKey platform={r.platform} showName={false} />
                            {r.account}
                          </span>
                        </td>
                        <td className="tz-num tz-money py-2 text-right font-medium text-[var(--ink)]">{usd(r.cpp)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="mt-auto flex flex-wrap gap-2 pt-4">
                  <Button variant="primary" size="sm">Order variations</Button>
                  <Button size="sm" className="max-sm:hidden">Publish to more accounts</Button>
                </div>
              </div>
            </div>
            <div className="tz-scroll-x -mx-5 scroll-px-5 gap-3 px-5 lg:mx-0 lg:scroll-px-0 lg:px-0">
              {creatives.slice(1).map((c, i) => (
                <a key={c.title} href="#" className="tz-focusable w-[9.75rem] flex-none snap-start rounded-[var(--radius-media)] lg:w-[11rem]">
                  <div className="relative aspect-[9/16] overflow-hidden rounded-[var(--radius-media)] bg-[var(--panel-raised)]">
                    <Image src={c.src} alt="" fill sizes="176px" className="object-cover" priority={i < 2} />
                    {c.tag && (
                      <div className="absolute left-2 top-2">
                        <StatusPill tone="neutral">{c.tag}</StatusPill>
                      </div>
                    )}
                  </div>
                  <p className="mt-3 line-clamp-2 font-sans text-[length:var(--text-dense)] font-medium leading-snug text-[var(--ink)]">{c.title}</p>
                  <p className="mt-1 text-[length:var(--text-meta)] text-[var(--ink-muted)]">
                    <span className="tz-num tz-money">{usd(c.cpp)}</span> per purchase
                  </p>
                </a>
              ))}
            </div>
          </Section>

          {/* Trend */}
          <Section title="Purchases per day" href="#">
            <TrendChart
              label="Daily purchases, last 28 days against the 28 days before"
              current={purchasesNow}
              previous={purchasesPrev}
              xLabels={["Nov 7", "Nov 14", "Nov 21", "Nov 28", "Dec 4"]}
              format={(v) => Math.round(v).toString()}
            />
            <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-0.5 w-4 rounded-full bg-[var(--ink)]" /> This period
              </span>
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="w-4 border-t border-dashed border-[var(--ink-subtle)]" /> Previous
              </span>
              <span className="lg:ml-auto">Meta Ads + Google Ads · updated today, 14:32</span>
            </p>
          </Section>
        </div>

        {/* ── Side column (stacks under on phones) ─────────────────── */}
        <div className="min-w-0">
          <Section title="Test · price on screen" aside={<StatusPill>Day 4 of 7</StatusPill>} first>
            <p className="-mt-2 mb-5 text-[length:var(--text-dense)] text-[var(--ink-muted)]">Cost per purchase, 2 accounts combined</p>
            <CompareBars
              lowerIsBetter
              format={usd}
              rows={[
                { name: "Price at 0:03", value: 10.94, detail: "212" },
                { name: "Price at end card", value: 13.31, detail: "171" },
                { name: "No price", value: 14.02, detail: "166" },
              ]}
            />
            <p className="mt-5 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">Too early to call. We name a winner at 300 purchases per version.</p>
          </Section>

          <Section title="Accounts" href="#">
            <ul className="-my-2">
              {accounts.map((a) => (
                <li key={a.name} className="flex items-center gap-3 py-3">
                  <PlatformAvatar platform={a.platform} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{a.name}</p>
                    <p className="mt-0.5 text-[length:var(--text-meta)] text-[var(--ink-muted)]">{platformName[a.platform]}</p>
                  </div>
                  <div className="text-right">
                    <p className="tz-num tz-money ml-auto w-fit text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{a.value}</p>
                    <p className="mt-0.5 text-[length:var(--text-meta)] text-[var(--ink-muted)]">{a.sub}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Tzolkin team" href="#">
            <div className="rounded-[var(--radius-surface)] bg-[var(--panel)] p-5">
              <p className="text-[length:var(--text-ui)] leading-6 text-[var(--ink)]">Same hook, price card at 0:03. The brief is drafted. Approve it and we start today.</p>
              <p className="mt-2 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">Gustavo · 09:44 · 2 unread</p>
              <div className="mt-5 flex gap-2">
                <Button variant="primary" size="sm">Review brief</Button>
                <Button size="sm">Reply</Button>
              </div>
            </div>
          </Section>
        </div>
      </div>
    </AppShell>
  );
}

function Section({ title, href, aside, first = false, children }: { title: string; href?: string; aside?: ReactNode; first?: boolean; children: ReactNode }) {
  const heading = <h2 className="tz-panel-title">{title}</h2>;
  return (
    <section className={`border-t border-[var(--panel-border)] px-5 py-7 lg:px-8 ${first ? "lg:border-t-0 lg:pt-8" : ""}`}>
      <div className="mb-5 flex items-center justify-between gap-4">
        {href ? (
          <a href={href} className="tz-focusable flex flex-1 items-center justify-between rounded-[8px]">
            {heading}
            <Icon name="chevron" size={20} className="text-[var(--ink-muted)]" />
          </a>
        ) : (
          heading
        )}
        {aside}
      </div>
      {children}
    </section>
  );
}

function HeroStat({ label, value, trend, neutral = false }: { label: string; value: string; trend: string; neutral?: boolean }) {
  return (
    <div className="min-w-0 px-4 py-4 first:pl-5 last:pr-5">
      <dt className="truncate text-[length:var(--text-meta)] text-[var(--ink-muted)]">{label}</dt>
      <dd className="tz-num tz-money mt-1 w-fit font-sans text-[1.125rem] font-medium tracking-[-0.01em] text-[var(--ink)]">{value}</dd>
      <dd className={`tz-num mt-1 truncate text-[length:var(--text-meta)] ${neutral ? "text-[var(--ink-subtle)]" : "text-[var(--positive)]"}`}>{trend}</dd>
    </div>
  );
}

function Notice({ title, body, action, primary = false }: { title: string; body: ReactNode; action: string; primary?: boolean }) {
  return (
    <div className="flex w-[19rem] flex-none snap-start flex-col items-start rounded-[var(--radius-surface)] bg-[var(--panel)] p-5 lg:w-auto lg:flex-1">
      <p className="font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{title}</p>
      <p className="mb-4 mt-1 text-[length:var(--text-dense)] leading-5 text-[var(--ink-muted)]">{body}</p>
      <Button size="sm" variant={primary ? "primary" : "secondary"} className="mt-auto">
        {action}
      </Button>
    </div>
  );
}
