import type { Metadata } from "next";
import Link from "next/link";
import { AppShell, teamNav } from "@/components/shell/AppShell";
import { Icon } from "@/components/ui/Icon";
import { StatusPill } from "@/components/ui/StatusPill";
import { clients } from "@/lib/example-team";

export const metadata: Metadata = { title: "Deliveries · Team" };

/* EXAMPLE DATA: file counts and what the client did with each delivery. */
const sent: Record<string, { files: number; seen: boolean; published: number }> = {
  "ORD-1041": { files: 10, seen: true, published: 0 },
  "ORD-1037": { files: 12, seen: true, published: 4 },
  "ORD-1036": { files: 20, seen: true, published: 9 },
  "ORD-1035": { files: 3, seen: false, published: 0 },
};
const all = clients.flatMap((c) => c.orders.map((o) => ({ ...o, client: c.name, slug: c.slug })));
const waiting = all.filter((o) => o.status === "In production" || o.status === "Review");
const delivered = all.filter((o) => o.status === "Delivered");
const cols = "lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_3.5rem_5rem_8rem_5rem]";

export default function TeamDeliveriesPage() {
  return (
    <AppShell nav={teamNav} active="deliveries" brand={{ name: "Tzolkin team", organization: "Gustavo · Admin" }} unread={{ inbox: 2 }} footer="Example data · phase 0">
      <div className="mx-auto max-w-[1120px] px-5 pb-10 pt-2 lg:px-8 lg:pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="tz-page-title">Deliveries</h1>
            <p className="tz-num mt-1 text-[length:var(--text-dense)] text-[var(--ink-muted)]">
              {waiting.length} orders waiting for files · {delivered.length} delivered
            </p>
          </div>
          <Link href="/team/deliveries/new" data-variant="primary" className="tz-button">
            <Icon name="publish" size={18} /> Upload delivery
          </Link>
        </div>

        <section className="mt-9">
          <h2 className="tz-panel-title border-b border-[var(--panel-border)] pb-3">
            Waiting for files <span className="tz-num ml-1 font-normal text-[var(--ink-subtle)]">{waiting.length}</span>
          </h2>
          <ul>
            {waiting.map((o) => (
              <li key={o.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 border-b border-[var(--panel-border)] px-3 py-3.5">
                <div className="min-w-0">
                  <p className="truncate font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{o.what}</p>
                  <p className="tz-num text-[length:var(--text-dense)] leading-5 text-[var(--ink-muted)] lg:truncate">
                    {o.client} · {o.id} · {o.status} · due {o.due}
                  </p>
                </div>
                <Link href={`/team/deliveries/new?client=${o.slug}`} data-variant="secondary" data-size="sm" className="tz-button">
                  Upload
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="tz-panel-title border-b border-[var(--panel-border)] pb-3">
            Delivered <span className="tz-num ml-1 font-normal text-[var(--ink-subtle)]">{delivered.length}</span>
          </h2>
          <div className={`hidden gap-4 border-b border-[var(--panel-border)] px-3 py-3 text-[length:var(--text-meta)] text-[var(--ink-subtle)] lg:grid ${cols}`}>
            <span>Order</span>
            <span>Client</span>
            <span className="text-right">Files</span>
            <span>Delivered</span>
            <span>Seen by client</span>
            <span className="text-right">Published</span>
          </div>
          <ul>
            {delivered.map((o) => {
              const d = sent[o.id] ?? { files: 0, seen: false, published: 0 };
              return (
                <li key={o.id} className="border-b border-[var(--panel-border)]">
                  <Link href={`/team/clients/${o.slug}`} className={`tz-focusable tz-row-hover grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 rounded-[12px] px-3 py-3.5 ${cols}`}>
                    <p className="truncate font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{o.what}</p>
                    <p className="text-[length:var(--text-dense)] leading-5 text-[var(--ink-muted)] max-lg:col-span-2 max-lg:row-start-2 lg:truncate">
                      {o.client}
                      <span className="tz-num lg:hidden">
                        {" "}
                        · {o.id} · {d.files} files · {o.due} · {d.published} published
                      </span>
                    </p>
                    <p className="tz-num text-right text-[length:var(--text-dense)] text-[var(--ink)] max-lg:hidden">{d.files}</p>
                    <p className="tz-num text-[length:var(--text-dense)] text-[var(--ink-muted)] max-lg:hidden">{o.due}</p>
                    <div className="max-lg:col-start-2 max-lg:row-start-1 max-lg:justify-self-end">
                      <StatusPill tone={d.seen ? "neutral" : "caution"}>{d.seen ? "Opened" : "Not opened yet"}</StatusPill>
                    </div>
                    <p className="tz-num text-right text-[length:var(--text-dense)] text-[var(--ink-muted)] max-lg:hidden">
                      {d.published} of {d.files}
                      
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </AppShell>
  );
}
