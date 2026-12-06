"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { clients, usd } from "@/lib/example-team";
import { Choice } from "./controls";
import { Flow, FlowDone, FlowSection } from "./Flow";

const terms = ["Due in 7 days", "Due in 14 days", "Due in 30 days"] as const;
const dueDate: Record<(typeof terms)[number], string> = { "Due in 7 days": "Dec 12, 2026", "Due in 14 days": "Dec 19, 2026", "Due in 30 days": "Jan 4, 2027" };
const NEXT = "INV-0219";

/** The team bills a client. The right side is the invoice as the client will receive it. */
export function InvoiceFlow({ initialClient }: { initialClient?: string }) {
  const [slug, setSlug] = useState(clients.some((c) => c.slug === initialClient) ? initialClient! : clients[0].slug);
  const client = clients.find((c) => c.slug === slug)!;
  const [chosen, setChosen] = useState<string[]>(() => client.orders.slice(0, 1).map((o) => o.id));
  const [term, setTerm] = useState<(typeof terms)[number]>(terms[0]);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  const lines = client.orders.filter((o) => chosen.includes(o.id));
  const total = lines.reduce((a, o) => a + o.amount, 0);
  const ready = lines.length > 0;

  if (sent) {
    return (
      <FlowDone
        title={`${NEXT} sent`}
        body={`${usd(total)} to ${client.name}, due ${dueDate[term]}. ${client.contact} gets it by e-mail with a payment link, and it shows up in their Orders. It turns Paid when Stripe confirms the payment.`}
        links={[{ href: "/team/invoices", label: "All invoices", primary: true }, { href: `/team/clients/${client.slug}`, label: `Open ${client.name}` }]}
      />
    );
  }

  const action = (
    <Button variant="primary" disabled={!ready} onClick={() => setSent(true)}>
      Send invoice
    </Button>
  );

  return (
    <Flow
      back={{ href: "/team/invoices", label: "Invoices" }}
      title="Create invoice"
      barLine={ready ? <><span className="tz-num tz-money text-[var(--ink)]">{usd(total)}</span> · {client.name}</> : "Pick at least one order"}
      action={action}
      summary={
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="tz-panel-title">Invoice</h2>
            <span className="tz-num text-[length:var(--text-dense)] text-[var(--ink-subtle)]">{NEXT}</span>
          </div>
          <p className="mt-4 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">Bill to</p>
          <p className="font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{client.name}</p>
          <p className="text-[length:var(--text-dense)] text-[var(--ink-muted)]">{client.contact}</p>

          <ul className="mt-5 border-t border-[var(--panel-border)]">
            {lines.length === 0 ? (
              <li className="py-3 text-[length:var(--text-dense)] text-[var(--ink-subtle)]">No lines yet.</li>
            ) : (
              lines.map((o) => (
                <li key={o.id} className="flex items-baseline justify-between gap-4 border-b border-[var(--panel-border)] py-3">
                  <span className="min-w-0">
                    <span className="block truncate text-[length:var(--text-dense)] text-[var(--ink)]">{o.what}</span>
                    <span className="tz-num block text-[length:var(--text-meta)] text-[var(--ink-subtle)]">{o.id}</span>
                  </span>
                  <span className="tz-num tz-money flex-none text-[length:var(--text-dense)] text-[var(--ink)]">{usd(o.amount)}</span>
                </li>
              ))
            )}
          </ul>
          <div className="flex items-baseline justify-between gap-4 pt-4">
            <span className="text-[length:var(--text-dense)] text-[var(--ink-muted)]">Total, due {dueDate[term]}</span>
            <span className="tz-num tz-money font-sans text-[1.5rem] font-medium tracking-[-0.02em] text-[var(--ink)]">{usd(total)}</span>
          </div>
          {note && <p className="mt-4 border-t border-[var(--panel-border)] pt-4 text-[length:var(--text-dense)] leading-5 text-[var(--ink-muted)]">{note}</p>}
        </div>
      }
    >
      <FlowSection step={1} title="Client">
        <label className="relative block max-w-[24rem]">
          <span className="sr-only">Client</span>
          <select
            value={slug}
            onChange={(e) => {
              const next = clients.find((c) => c.slug === e.target.value)!;
              setSlug(next.slug);
              setChosen(next.orders.slice(0, 1).map((o) => o.id));
            }}
            className="tz-input h-12 appearance-none pr-10"
          >
            {clients.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
          <Icon name="chevron" size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-[var(--ink-muted)]" />
        </label>
      </FlowSection>

      <FlowSection step={2} title="What is being billed" hint="Orders of this client. The amount comes from the order.">
        <ul>
          {client.orders.map((o) => {
            const on = chosen.includes(o.id);
            return (
              <li key={o.id} className="border-t border-[var(--panel-border)] first:border-t-0">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={on}
                  onClick={() => setChosen((c) => (on ? c.filter((x) => x !== o.id) : [...c, o.id]))}
                  className="tz-focusable tz-row-hover -mx-3 flex w-[calc(100%+1.5rem)] items-center gap-3 rounded-[12px] px-3 py-3.5 text-left"
                >
                  <span className={`grid size-6 flex-none place-items-center rounded-[7px] border text-[13px] font-semibold leading-none ${on ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--surface-0)]" : "border-[var(--ink-faint)] text-transparent"}`} aria-hidden="true">
                    ✓
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{o.what}</span>
                    <span className="tz-num block text-[length:var(--text-meta)] text-[var(--ink-muted)]">
                      {o.id} · {o.status}
                    </span>
                  </span>
                  <span className="tz-num tz-money flex-none font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{usd(o.amount)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </FlowSection>

      <FlowSection step={3} title="Payment terms">
        <Choice label="Payment terms" options={terms} value={term} onChange={setTerm} />
      </FlowSection>

      <FlowSection step={4} title="Note to the client" hint="Optional. Printed on the invoice.">
        <label className="block">
          <span className="sr-only">Note to the client</span>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder="Thank you for the quick approvals this month." className="tz-input h-auto resize-y py-3 leading-6" />
        </label>
      </FlowSection>
    </Flow>
  );
}
