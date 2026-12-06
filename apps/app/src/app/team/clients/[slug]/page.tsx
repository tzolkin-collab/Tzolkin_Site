import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { AppShell, teamNav } from "@/components/shell/AppShell";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PlatformAvatar, platformName } from "@/components/ui/PlatformKey";
import { StatusPill, type Tone } from "@/components/ui/StatusPill";
import { clients, openAmount, usd, type InvoiceStatus, type OrderStatus } from "@/lib/example-team";

export function generateStaticParams() {
  return clients.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${clients.find((c) => c.slug === slug)?.name ?? "Client"} · Team` };
}

const orderTone: Record<OrderStatus, Tone> = { Brief: "neutral", "In production": "neutral", Review: "caution", Delivered: "positive" };
const invoiceTone: Record<InvoiceStatus, Tone> = { Open: "neutral", Overdue: "negative", Paid: "positive" };

export default async function TeamClientPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = clients.find((x) => x.slug === slug);
  if (!c) notFound();

  return (
    <AppShell nav={teamNav} active="clients" brand={{ name: "Tzolkin team", organization: "Gustavo · Admin" }} footer="Example data · phase 0">
      <div className="mx-auto grid max-w-[1120px] grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="min-w-0 lg:border-r lg:border-[var(--panel-border)]">
          <div className="px-5 pb-7 pt-2 lg:px-8 lg:pt-8">
            <Link href="/team/clients" className="tz-focusable inline-flex items-center gap-1 rounded-[8px] text-[length:var(--text-dense)] text-[var(--ink-muted)]">
              <Icon name="chevron" size={16} className="rotate-180" /> Clients
            </Link>
            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="tz-page-title">{c.name}</h1>
                <p className="mt-1 text-[length:var(--text-ui)] text-[var(--ink-muted)]">
                  {c.contact} · {c.brands} {c.brands === 1 ? "brand" : "brands"} · client since {c.since}
                </p>
              </div>
              {c.attention && <StatusPill tone="caution">{c.attention}</StatusPill>}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              <Link href={`/team/orders/new?client=${c.slug}`} data-variant="primary" className="tz-button">
                New order
              </Link>
              <Link href={`/team/deliveries/new?client=${c.slug}`} data-variant="secondary" className="tz-button">
                Upload delivery
              </Link>
              <Link href={`/team/invoices/new?client=${c.slug}`} data-variant="secondary" className="tz-button">
                Create invoice
              </Link>
              <Link href="/home" data-variant="secondary" className="tz-button">
                View as client <Icon name="external" size={16} />
              </Link>
            </div>

            <dl className="mt-7 grid grid-cols-[auto_minmax(0,1fr)_auto] divide-x sm:grid-cols-3 divide-[var(--panel-border)] rounded-[var(--radius-surface)] bg-[var(--panel)]">
              <Stat label="Purchases 28d" value={c.purchases28d === null ? null : c.purchases28d.toLocaleString("en-US")} />
              <Stat label="Ad spend 28d" value={c.spend28d === null ? null : usd(c.spend28d)} />
              <Stat label="To receive" value={openAmount(c) ? usd(openAmount(c)) : "Paid up"} />
            </dl>
            {c.purchases28d === null && <p className="mt-2 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">No ad account connected yet, so there are no results to show.</p>}
          </div>

          <Section title="Orders">
            <ul className="-my-1">
              {c.orders.map((o) => (
                <li key={o.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-t border-[var(--panel-border)] py-4 first:border-t-0">
                  <div className="min-w-0">
                    <p className="truncate font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{o.what}</p>
                    <p className="tz-num mt-0.5 text-[length:var(--text-meta)] text-[var(--ink-muted)]">
                      {o.id} · due {o.due}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="tz-num text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{usd(o.amount)}</span>
                    <StatusPill tone={orderTone[o.status]}>{o.status}</StatusPill>
                  </div>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Invoices">
            {c.invoices.length === 0 ? (
              <p className="text-[length:var(--text-ui)] text-[var(--ink-muted)]">No invoices yet. One is created when the first order is confirmed.</p>
            ) : (
              <ul className="-my-1">
                {c.invoices.map((i) => (
                  <li key={i.id} className="flex items-center justify-between gap-4 border-t border-[var(--panel-border)] py-4 first:border-t-0">
                    <div>
                      <p className="tz-num font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{usd(i.amount)}</p>
                      <p className="tz-num mt-0.5 text-[length:var(--text-meta)] text-[var(--ink-muted)]">
                        {i.id} · due {i.due}
                      </p>
                    </div>
                    <StatusPill tone={invoiceTone[i.status]}>{i.status}</StatusPill>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        </div>

        <div className="min-w-0">
          <Section title="Conversation" first>
            <div className="rounded-[var(--radius-surface)] bg-[var(--panel)] p-5">
              <p className="text-[length:var(--text-ui)] leading-6 text-[var(--ink)]">{c.lastMessage.text}</p>
              <p className="mt-2 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">
                {c.lastMessage.from} · {c.lastMessage.at} · via {c.lastMessage.channel}
              </p>
              <div className="mt-5 flex gap-2">
                <Button variant="primary" size="sm">Reply</Button>
                <Button size="sm">Draft brief with AI</Button>
              </div>
            </div>
          </Section>

          <Section title="Connected accounts">
            <ul className="-my-2">
              {c.platforms.map((p) => (
                <li key={p.platform} className="flex items-center gap-3 py-3">
                  <PlatformAvatar platform={p.platform} />
                  <p className="min-w-0 flex-1 truncate font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{platformName[p.platform]}</p>
                  <StatusPill tone={p.ok ? "positive" : "caution"}>{p.ok ? "Connected" : "Disconnected"}</StatusPill>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">Only the client can connect or reconnect an account.</p>
          </Section>
        </div>
      </div>
    </AppShell>
  );
}

function Section({ title, first = false, children }: { title: string; first?: boolean; children: ReactNode }) {
  return (
    <section className={`border-t border-[var(--panel-border)] px-5 py-7 lg:px-8 ${first ? "lg:border-t-0 lg:pt-8" : ""}`}>
      <h2 className="tz-panel-title mb-5">{title}</h2>
      {children}
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="min-w-0 px-3.5 py-4 first:pl-4 sm:px-4 sm:first:pl-5">
      <dt className="truncate text-[length:var(--text-meta)] text-[var(--ink-muted)]">{label}</dt>
      <dd className={`tz-num mt-1 truncate font-sans text-[1rem] sm:text-[1.125rem] font-medium tracking-[-0.01em] ${value === null ? "text-[var(--ink-subtle)]" : "text-[var(--ink)]"}`}>{value ?? "—"}</dd>
    </div>
  );
}
