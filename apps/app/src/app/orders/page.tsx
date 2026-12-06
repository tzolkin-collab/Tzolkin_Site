import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { OrderSteps } from "@/components/ui/OrderSteps";
import { StatusPill, type Tone } from "@/components/ui/StatusPill";
import { clients, usd, type InvoiceStatus } from "@/lib/example-team";

export const metadata: Metadata = { title: "Orders" };

/* EXAMPLE DATA: Casa Aurora's orders and invoices. */
const me = clients.find((c) => c.slug === "casa-aurora")!;
const active = me.orders.filter((o) => o.status !== "Delivered");
const delivered = me.orders.filter((o) => o.status === "Delivered");
const due = me.invoices.filter((i) => i.status !== "Paid");
const toPay = due.reduce((a, b) => a + b.amount, 0);
const invoiceTone: Record<InvoiceStatus, Tone> = { Open: "neutral", Overdue: "negative", Paid: "positive" };
/** What each invoice is for (example). */
const invoiceFor: Record<string, string> = { "INV-0218": "Static ads ×10", "INV-0211": "Product photos ×12" };

export default function OrdersPage() {
  return (
    <AppShell active="orders" brand={{ name: "Casa Aurora", organization: "Example brand" }} unread={{ messages: 1 }} footer="Example data · phase 0">
      <div className="mx-auto flex max-w-[1120px] flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_23rem] lg:grid-rows-[auto_1fr]">
        <div className="flex items-center justify-between gap-4 px-5 pb-5 pt-2 lg:col-start-1 lg:row-start-1 lg:border-r lg:border-[var(--panel-border)] lg:px-8 lg:pb-2 lg:pt-8">
          <h1 className="tz-page-title">Orders</h1>
          <Link href="/orders/new" data-variant="primary" className="tz-button">
            <Icon name="plus" size={18} /> New request
          </Link>
        </div>

        {/* To pay: the one number that needs an action */}
        <div className="max-lg:contents lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:px-8 lg:pb-8 lg:pt-8">
          <div className="rounded-[var(--radius-surface)] bg-[var(--panel)] p-5 max-lg:mx-5 max-lg:mb-7">
            <p className="text-[length:var(--text-ui)] text-[var(--ink-muted)]">To pay</p>
            {toPay > 0 ? (
              <>
                <p className="tz-figure tz-money mt-2 w-fit text-[2.25rem]">{usd(toPay)}</p>
                <p className="tz-num mt-2 text-[length:var(--text-dense)] text-[var(--ink-muted)]">
                  {due[0].id} · {invoiceFor[due[0].id]} · due {due[0].due}
                </p>
                <div className="mt-5 flex gap-2">
                  <Button variant="primary" className="flex-1">Pay now</Button>
                  <Button className="flex-1">View invoice</Button>
                </div>
                <p className="mt-3 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">Card or bank transfer, processed by Stripe.</p>
              </>
            ) : (
              <p className="mt-2 font-sans text-[length:var(--text-title)] font-medium text-[var(--ink)]">Nothing to pay</p>
            )}
          </div>

          <section className="max-lg:order-last max-lg:border-t max-lg:border-[var(--panel-border)] max-lg:px-5 max-lg:py-7 lg:mt-8">
            <h2 className="tz-panel-title">Invoices</h2>
            <ul className="mt-2">
              {me.invoices.map((i) => (
                <li key={i.id} className="flex items-center gap-3 border-t border-[var(--panel-border)] py-4 first:border-t-0">
                  <div className="min-w-0 flex-1">
                    <p className="tz-num tz-money w-fit font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{usd(i.amount)}</p>
                    <p className="tz-num mt-0.5 truncate text-[length:var(--text-meta)] text-[var(--ink-muted)]">
                      {i.id} · {i.status === "Paid" ? "paid" : "due"} {i.due}
                    </p>
                  </div>
                  <StatusPill tone={invoiceTone[i.status]}>{i.status}</StatusPill>
                  <button type="button" aria-label={`Download ${i.id} as PDF`} className="tz-focusable -mr-2 grid size-10 place-items-center rounded-full text-[var(--ink-muted)]">
                    <Icon name="download" size={18} />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="min-w-0 lg:col-start-1 lg:row-start-2 lg:border-r lg:border-[var(--panel-border)]">
          <Section title="In progress" count={active.length} first>
            {active.length === 0 ? (
              <p className="text-[length:var(--text-ui)] text-[var(--ink-muted)]">Nothing in production. Ask for new creatives with New request or in the chat.</p>
            ) : (
              <ul>
                {active.map((o) => (
                  <li key={o.id} className="border-t border-[var(--panel-border)] py-5 first:border-t-0 first:pt-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-sans text-[1.0625rem] font-medium text-[var(--ink)]">{o.what}</p>
                        <p className="tz-num mt-0.5 text-[length:var(--text-meta)] text-[var(--ink-muted)]">
                          {o.id} · due {o.due}
                        </p>
                      </div>
                      <p className="tz-num tz-money font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{usd(o.amount)}</p>
                    </div>
                    <div className="mt-4">
                      <OrderSteps status={o.status} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Section>

          <Section title="Delivered" count={delivered.length}>
            <ul>
              {delivered.map((o) => (
                <li key={o.id} className="border-t border-[var(--panel-border)] first:border-t-0">
                  <Link href="/library" className="tz-focusable tz-row-hover -mx-3 flex items-center gap-4 rounded-[12px] px-3 py-4">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{o.what}</p>
                      <p className="tz-num mt-0.5 text-[length:var(--text-meta)] text-[var(--ink-muted)]">
                        {o.id} · delivered {o.due}
                      </p>
                    </div>
                    <span className="text-[length:var(--text-dense)] text-[var(--ink-muted)]">In library</span>
                    <Icon name="chevron" size={18} className="text-[var(--ink-subtle)]" />
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>
    </AppShell>
  );
}

function Section({ title, count, first = false, children }: { title: string; count: number; first?: boolean; children: ReactNode }) {
  return (
    <section className={`border-t border-[var(--panel-border)] px-5 py-7 lg:px-8 ${first ? "lg:border-t-0" : ""}`}>
      <h2 className="tz-panel-title mb-5">
        {title} <span className="tz-num ml-1 font-normal text-[var(--ink-subtle)]">{count}</span>
      </h2>
      {children}
    </section>
  );
}
