import type { Metadata } from "next";
import Link from "next/link";
import { AppShell, teamNav } from "@/components/shell/AppShell";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PlatformKey } from "@/components/ui/PlatformKey";
import { StatusPill } from "@/components/ui/StatusPill";
import { clients, openAmount, openOrders, usd } from "@/lib/example-team";

export const metadata: Metadata = { title: "Clients · Team" };

export default function TeamClientsPage() {
  const inProduction = clients.reduce((a, c) => a + openOrders(c), 0);
  const receivable = clients.reduce((a, c) => a + openAmount(c), 0);
  const attention = clients.filter((c) => c.attention);
  const unread = clients.filter((c) => c.lastMessage.unread).length;

  return (
    <AppShell nav={teamNav} active="clients" brand={{ name: "Tzolkin team", organization: "Gustavo · Admin" }} unread={{ inbox: unread }} footer="Example data · phase 0">
      <div className="mx-auto max-w-[1120px] px-5 pb-10 pt-2 lg:px-8 lg:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="tz-page-title">Clients</h1>
          <Button variant="primary">
            <Icon name="plus" size={18} /> New client
          </Button>
        </div>

        {/* What the team needs to know before opening anyone */}
        <dl className="mt-6 grid grid-cols-2 divide-[var(--panel-border)] rounded-[var(--radius-surface)] bg-[var(--panel)] max-lg:[&>*:nth-child(-n+2)]:border-b max-lg:[&>*:nth-child(odd)]:border-r lg:grid-cols-4 lg:divide-x [&>*]:border-[var(--panel-border)]">
          <Kpi label="Active clients" value={String(clients.length)} />
          <Kpi label="Orders in progress" value={String(inProduction)} />
          <Kpi label="To receive" value={usd(receivable)} />
          <Kpi label="Need attention" value={String(attention.length)} tone={attention.length ? "caution" : undefined} />
        </dl>

        <label className="relative mt-6 block">
          <span className="sr-only">Search clients</span>
          <Icon name="search" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--ink-subtle)]" />
          <input type="search" placeholder="Search by client, contact or order" className="tz-input h-12 pl-11" />
        </label>

        {/* Desktop: table. Phone: the same rows as a list. */}
        <div className="mt-4">
          <div className="hidden grid-cols-[minmax(0,1.5fr)_7rem_6rem_7rem_7rem_minmax(0,1.2fr)] gap-4 border-b border-[var(--panel-border)] px-3 pb-3 text-[length:var(--text-meta)] text-[var(--ink-subtle)] lg:grid">
            <span>Client</span>
            <span>Accounts</span>
            <span className="text-right">Orders</span>
            <span className="text-right">Purchases 28d</span>
            <span className="text-right">To receive</span>
            <span>Last message</span>
          </div>
          <ul>
            {clients.map((c) => (
              <li key={c.slug} className="border-b border-[var(--panel-border)]">
                <Link href={`/team/clients/${c.slug}`} className="tz-focusable tz-row-hover grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 rounded-[12px] px-3 py-4 lg:grid-cols-[minmax(0,1.5fr)_7rem_6rem_7rem_7rem_minmax(0,1.2fr)]">
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">
                      <span className="truncate">{c.name}</span>
                      {c.lastMessage.unread && <span className="size-2 flex-none rounded-full bg-[var(--ink)]" aria-label="Unread message" />}
                    </p>
                    <p className="mt-0.5 truncate text-[length:var(--text-meta)] text-[var(--ink-muted)]">
                      {c.attention ? <span className="text-[var(--caution)]">{c.attention}</span> : `${c.contact} · since ${c.since}`}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 max-lg:col-start-1 max-lg:row-start-2">
                    {c.platforms.map((p) => (
                      <span key={p.platform} className={p.ok ? "" : "opacity-30"} title={p.ok ? undefined : "Disconnected"}>
                        <PlatformKey platform={p.platform} showName={false} size={18} />
                      </span>
                    ))}
                    <span className="tz-num ml-1 text-[length:var(--text-meta)] text-[var(--ink-muted)] lg:hidden">
                      {c.purchases28d === null ? "No ad account yet" : `${c.purchases28d.toLocaleString("en-US")} purchases, 28d`}
                    </span>
                  </div>

                  <p className="tz-num text-right text-[length:var(--text-ui)] text-[var(--ink)] max-lg:hidden">{openOrders(c) || <span className="text-[var(--ink-subtle)]">—</span>}</p>
                  <p className="tz-num text-right text-[length:var(--text-ui)] text-[var(--ink)] max-lg:hidden">
                    {c.purchases28d === null ? <abbr title="No ad account connected" className="text-[var(--ink-subtle)] no-underline">—</abbr> : c.purchases28d.toLocaleString("en-US")}
                  </p>
                  <p className="tz-num text-right font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)] max-lg:col-start-2 max-lg:row-span-2 max-lg:row-start-1">
                    {openAmount(c) ? usd(openAmount(c)) : <span className="font-normal text-[var(--ink-subtle)]">Paid up</span>}
                    <span className="mt-0.5 block text-[length:var(--text-meta)] font-normal text-[var(--ink-muted)] lg:hidden">
                      {openOrders(c) ? `${openOrders(c)} in progress` : "No open orders"}
                    </span>
                  </p>
                  <p className="min-w-0 truncate text-[length:var(--text-dense)] text-[var(--ink-muted)] max-lg:col-span-2 max-lg:row-start-3">
                    <span className="text-[var(--ink-subtle)]">{c.lastMessage.at} · {c.lastMessage.channel} · </span>
                    {c.lastMessage.text}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {attention.length > 0 && (
          <p className="mt-6 flex flex-wrap items-center gap-2 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">
            <StatusPill tone="caution">{attention.length} need attention</StatusPill>
            {attention.map((c) => `${c.name}: ${c.attention}`).join(" · ")}
          </p>
        )}
      </div>
    </AppShell>
  );
}

function Kpi({ label, value, tone }: { label: string; value: string; tone?: "caution" }) {
  return (
    <div className="min-w-0 px-5 py-4">
      <dt className="truncate text-[length:var(--text-meta)] text-[var(--ink-muted)]">{label}</dt>
      <dd className={`tz-num mt-1 font-sans text-[1.5rem] font-medium tracking-[-0.02em] ${tone === "caution" ? "text-[var(--caution)]" : "text-[var(--ink)]"}`}>{value}</dd>
    </div>
  );
}
