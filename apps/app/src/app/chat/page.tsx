import type { Metadata } from "next";
import { Composer } from "@/components/chat/Composer";
import { Thread } from "@/components/chat/Thread";
import { AppShell } from "@/components/shell/AppShell";
import { TzolkinLogo } from "@tzolkin/ui/TzolkinLogo";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { OrderSteps } from "@/components/ui/OrderSteps";
import { clients, usd } from "@/lib/example-team";
import { threadOf } from "@/lib/example-threads";

export const metadata: Metadata = { title: "Chat" };

/* EXAMPLE DATA: the Casa Aurora conversation, seen from the client's side. */
const thread = threadOf("casa-aurora")!;
const me = clients.find((c) => c.slug === "casa-aurora")!;
const active = me.orders.filter((o) => o.status !== "Delivered");
const toPay = me.invoices.filter((i) => i.status !== "Paid").reduce((a, b) => a + b.amount, 0);

export default function ChatPage() {
  return (
    <AppShell active="messages" brand={{ name: "Casa Aurora", organization: "Example brand" }} unread={{ messages: 1 }} footer="Example data · phase 0">
      <div className="lg:grid lg:h-[calc(100dvh-1rem-2px)] lg:grid-cols-[minmax(0,1fr)_21rem]">
      <div className="-mb-6 flex min-h-[calc(100dvh-4rem-var(--app-tabbar)-env(safe-area-inset-bottom))] min-w-0 flex-col lg:mb-0 lg:min-h-0 lg:border-r lg:border-[var(--panel-border)]">
        <header className="flex items-center gap-3 border-b border-[var(--panel-border)] px-5 pb-4 pt-1 lg:px-8 lg:py-5">
          <span className="grid size-10 flex-none place-items-center rounded-full bg-[var(--ink)] text-[var(--surface-0)]">
            <TzolkinLogo className="h-3.5 w-auto" />
          </span>
          <div className="min-w-0">
            <h1 className="font-sans text-[1.0625rem] font-medium text-[var(--ink)]">Tzolkin team</h1>
            <p className="text-[length:var(--text-meta)] leading-5 text-[var(--ink-muted)]">The assistant answers first. A person confirms anything that has a price.</p>
          </div>
        </header>

        {/* Phone: what the desktop shows in the side column, as one row */}
        <Link href="/orders" className="tz-focusable flex items-center gap-3 border-b border-[var(--panel-border)] px-5 py-3 lg:hidden">
          <span className="min-w-0 flex-1">
            <span className="block truncate font-sans text-[length:var(--text-dense)] font-medium text-[var(--ink)]">
              {active.length > 0 ? `${active[0].what} · ${active[0].status}` : "No order in progress"}
            </span>
            <span className="tz-num block text-[length:var(--text-meta)] text-[var(--ink-muted)]">
              {toPay > 0 ? <><span className="tz-money">{usd(toPay)}</span> to pay</> : "Nothing to pay"}
            </span>
          </span>
          <Icon name="chevron" size={18} className="text-[var(--ink-subtle)]" />
        </Link>

        <div className="flex-1 px-5 py-5 lg:min-h-0 lg:overflow-y-auto lg:px-8">
          <div className="mx-auto max-w-[44rem]">
            <Thread messages={thread.messages} viewer="client" />
          </div>
        </div>

        <div className="sticky bottom-[calc(var(--app-tabbar)+env(safe-area-inset-bottom))] border-t border-[var(--panel-border)] bg-[var(--surface-0)] px-3 py-3 lg:static lg:px-8 lg:py-4">
          <div className="mx-auto max-w-[44rem]">
            <Composer placeholder="Message Tzolkin" />
          </div>
        </div>
      </div>

      {/* Desktop: the orders this conversation is about */}
      <aside className="hidden min-w-0 overflow-y-auto px-6 py-6 lg:block">
        <h2 className="tz-panel-title">In progress</h2>
        {active.length === 0 ? (
          <p className="mt-3 text-[length:var(--text-dense)] text-[var(--ink-muted)]">No order in progress.</p>
        ) : (
          <ul className="mt-4">
            {active.map((o) => (
              <li key={o.id}>
                <p className="font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{o.what}</p>
                <p className="tz-num mb-3 mt-0.5 text-[length:var(--text-meta)] text-[var(--ink-muted)]">
                  {o.id} · due {o.due}
                </p>
                <OrderSteps status={o.status} labels="line" />
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8 border-t border-[var(--panel-border)] pt-6">
          <p className="text-[length:var(--text-dense)] text-[var(--ink-muted)]">To pay</p>
          <p className="tz-num tz-money mt-1 w-fit font-sans text-[1.5rem] font-medium tracking-[-0.02em] text-[var(--ink)]">{usd(toPay)}</p>
          <div className="mt-4 flex gap-2">
            {toPay > 0 && <Button variant="primary" size="sm">Pay now</Button>}
            <Link href="/orders" data-variant="secondary" data-size="sm" className="tz-button">All orders</Link>
          </div>
        </div>
      </aside>
      </div>
    </AppShell>
  );
}
