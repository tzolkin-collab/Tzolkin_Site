import type { Metadata } from "next";
import Link from "next/link";
import { AppShell, teamNav } from "@/components/shell/AppShell";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { clients, usd, type OrderStatus } from "@/lib/example-team";

export const metadata: Metadata = { title: "Orders · Team" };

const stages: { status: OrderStatus; hint: string }[] = [
  { status: "Brief", hint: "Waiting for a brief or materials" },
  { status: "In production", hint: "Being made" },
  { status: "Review", hint: "With the client for approval" },
  { status: "Delivered", hint: "In the client's library" },
];
const all = clients.flatMap((c) => c.orders.map((o) => ({ ...o, client: c.name, slug: c.slug })));
const unread = clients.filter((c) => c.lastMessage.unread).length;

export default function TeamOrdersPage() {
  const open = all.filter((o) => o.status !== "Delivered");
  return (
    <AppShell nav={teamNav} active="orders" brand={{ name: "Tzolkin team", organization: "Gustavo · Admin" }} unread={{ inbox: unread }} footer="Example data · phase 0">
      <div className="mx-auto max-w-[1120px] px-5 pb-10 pt-2 lg:px-8 lg:pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="tz-page-title">Orders</h1>
            <p className="tz-num mt-1 text-[length:var(--text-dense)] text-[var(--ink-muted)]">
              {open.length} in progress · {usd(open.reduce((a, o) => a + o.amount, 0))} in production
            </p>
          </div>
          <Link href="/team/orders/new" data-variant="primary" className="tz-button">
            <Icon name="plus" size={18} /> New order
          </Link>
        </div>

        {stages.map(({ status, hint }) => {
          const rows = all.filter((o) => o.status === status);
          return (
            <section key={status} className="mt-9">
              <div className="flex items-baseline gap-2 border-b border-[var(--panel-border)] pb-3">
                <h2 className="tz-panel-title">{status}</h2>
                <span className="tz-num text-[length:var(--text-ui)] text-[var(--ink-subtle)]">{rows.length}</span>
                <span className="ml-auto text-[length:var(--text-meta)] text-[var(--ink-subtle)] max-sm:hidden">{hint}</span>
              </div>
              <p className="pt-2 text-[length:var(--text-meta)] text-[var(--ink-subtle)] sm:hidden">{hint}</p>
              {rows.length === 0 ? (
                <p className="py-4 text-[length:var(--text-dense)] text-[var(--ink-subtle)]">Nothing at this stage.</p>
              ) : (
                <ul>
                  {rows.map((o) => (
                    <li key={o.id} className="border-b border-[var(--panel-border)]">
                      <Link href={`/team/clients/${o.slug}`} className="tz-focusable tz-row-hover grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-0.5 rounded-[12px] px-3 py-3.5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_6rem_6rem_7rem]">
                        <p className="truncate font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{o.what}</p>
                        <p className="truncate text-[length:var(--text-dense)] text-[var(--ink-muted)] max-lg:col-start-1 max-lg:row-start-2">
                          {o.client}
                          <span className="tz-num lg:hidden"> · {o.id} · {status === "Delivered" ? "delivered" : "due"} {o.due}</span>
                        </p>
                        <p className="tz-num text-[length:var(--text-dense)] text-[var(--ink-subtle)] max-lg:hidden">{o.id}</p>
                        <p className="tz-num text-[length:var(--text-dense)] text-[var(--ink-muted)] max-lg:hidden">{o.due}</p>
                        <p className="tz-num tz-money text-right font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)] max-lg:col-start-2 max-lg:row-span-2 max-lg:row-start-1">{usd(o.amount)}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </AppShell>
  );
}
