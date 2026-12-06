import type { Metadata } from "next";
import Link from "next/link";
import { AppShell, teamNav } from "@/components/shell/AppShell";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { StatusPill, type Tone } from "@/components/ui/StatusPill";
import { clients, usd, type InvoiceStatus } from "@/lib/example-team";

export const metadata: Metadata = { title: "Invoices · Team" };

const tone: Record<InvoiceStatus, Tone> = { Open: "neutral", Overdue: "negative", Paid: "positive" };
const rank: Record<InvoiceStatus, number> = { Overdue: 0, Open: 1, Paid: 2 };
const all = clients.flatMap((c) => c.invoices.map((i) => ({ ...i, client: c.name, slug: c.slug }))).sort((a, b) => rank[a.status] - rank[b.status]);
const sum = (s: InvoiceStatus) => all.filter((i) => i.status === s).reduce((a, i) => a + i.amount, 0);
const unread = clients.filter((c) => c.lastMessage.unread).length;

export default function TeamInvoicesPage() {
  return (
    <AppShell nav={teamNav} active="invoices" brand={{ name: "Tzolkin team", organization: "Gustavo · Admin" }} unread={{ inbox: unread }} footer="Example data · phase 0">
      <div className="mx-auto max-w-[1120px] px-5 pb-10 pt-2 lg:px-8 lg:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="tz-page-title">Invoices</h1>
          <Link href="/team/invoices/new" data-variant="primary" className="tz-button">
            <Icon name="plus" size={18} /> Create invoice
          </Link>
        </div>

        <dl className="mt-6 grid grid-cols-3 divide-x divide-[var(--panel-border)] rounded-[var(--radius-surface)] bg-[var(--panel)]">
          <Kpi label="Open" value={usd(sum("Open"))} />
          <Kpi label="Overdue" value={usd(sum("Overdue"))} tone={sum("Overdue") ? "negative" : undefined} />
          <Kpi label="Paid, 30 days" value={usd(sum("Paid"))} />
        </dl>

        <div className="mt-6">
          <div className="hidden grid-cols-[6rem_minmax(0,1fr)_7rem_6rem_7rem_9rem] gap-4 border-b border-[var(--panel-border)] px-3 pb-3 text-[length:var(--text-meta)] text-[var(--ink-subtle)] lg:grid">
            <span>Invoice</span>
            <span>Client</span>
            <span className="text-right">Amount</span>
            <span>Due</span>
            <span>Status</span>
            <span />
          </div>
          <ul>
            {all.map((i) => (
              <li key={i.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-b border-[var(--panel-border)] px-3 py-4 lg:grid-cols-[6rem_minmax(0,1fr)_7rem_6rem_7rem_9rem]">
                <p className="tz-num text-[length:var(--text-dense)] text-[var(--ink-subtle)] max-lg:col-start-1 max-lg:row-start-2">
                  {i.id}
                  <span className="lg:hidden"> · due {i.due}</span>
                </p>
                <Link href={`/team/clients/${i.slug}`} className="tz-focusable truncate rounded-[6px] font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)] hover:underline max-lg:col-start-1 max-lg:row-start-1">
                  {i.client}
                </Link>
                <p className="tz-num tz-money justify-self-end font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)] max-lg:col-start-2 max-lg:row-start-1">{usd(i.amount)}</p>
                <p className="tz-num text-[length:var(--text-dense)] text-[var(--ink-muted)] max-lg:hidden">{i.due}</p>
                <div className="max-lg:col-start-2 max-lg:row-start-2 max-lg:justify-self-end">
                  <StatusPill tone={tone[i.status]}>{i.status}</StatusPill>
                </div>
                <div className="flex justify-end max-lg:col-span-2 max-lg:justify-start">
                  {i.status === "Overdue" && <Button size="sm" variant="primary">Send reminder</Button>}
                  {i.status === "Open" && <Button size="sm">Copy payment link</Button>}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">An invoice only turns Paid when Stripe confirms the payment. Nobody marks it by hand.</p>
        </div>
      </div>
    </AppShell>
  );
}

function Kpi({ label, value, tone }: { label: string; value: string; tone?: "negative" }) {
  return (
    <div className="min-w-0 px-3.5 py-4 first:pl-4 sm:px-5 sm:first:pl-5">
      <dt className="truncate text-[length:var(--text-meta)] text-[var(--ink-muted)]">{label}</dt>
      <dd className={`tz-num tz-money mt-1 w-fit max-w-full truncate font-sans text-[1rem] font-medium tracking-[-0.02em] sm:text-[1.5rem] ${tone === "negative" ? "text-[var(--negative)]" : "text-[var(--ink)]"}`}>{value}</dd>
    </div>
  );
}
