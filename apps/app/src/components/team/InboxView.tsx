import Link from "next/link";
import { ChannelMark } from "@/components/chat/ChannelMark";
import { Composer } from "@/components/chat/Composer";
import { Thread } from "@/components/chat/Thread";
import { AppShell, teamNav } from "@/components/shell/AppShell";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { InboxList, type InboxRow } from "@/components/team/InboxList";
import { clients } from "@/lib/example-team";
import { threads } from "@/lib/example-threads";

const rows: InboxRow[] = threads.map((t) => {
  const c = clients.find((x) => x.slug === t.slug)!;
  const last = [...t.messages].reverse().find((m) => m.author === "client")!;
  return { slug: t.slug, client: c.name, channel: t.channel, preview: last.text, at: c.lastMessage.at, unread: Boolean(c.lastMessage.unread), waiting: Boolean(t.assistant) };
});
const unread = rows.filter((r) => r.unread).length;

/**
 * One inbox for every channel. Desktop: list on the left, conversation on the right (Linear's inbox).
 * Phone: the list is /team/inbox and each conversation is its own screen.
 */
export function InboxView({ selected }: { selected?: string }) {
  const open = threads.find((t) => t.slug === selected) ?? threads[0];
  const client = clients.find((c) => c.slug === open.slug)!;

  return (
    <AppShell nav={teamNav} active="inbox" brand={{ name: "Tzolkin team", organization: "Gustavo · Admin" }} unread={{ inbox: unread }} footer="Example data · phase 0">
      <div className="-mb-6 lg:mb-0 lg:grid lg:h-[calc(100dvh-1rem-2px)] lg:grid-cols-[22rem_minmax(0,1fr)]">
        {/* List */}
        <div className={`min-w-0 lg:flex lg:flex-col lg:border-r lg:border-[var(--panel-border)] ${selected ? "max-lg:hidden" : ""}`}>
          <div className="px-5 pb-4 pt-2 lg:px-4 lg:pt-6">
            <h1 className="tz-page-title lg:px-2">Inbox</h1>
            <p className="mt-1 text-[length:var(--text-dense)] text-[var(--ink-muted)] lg:px-2">
              {unread} unread · {rows.filter((r) => r.waiting).length} waiting for you
            </p>
          </div>
          <div className="px-5 pb-6 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:px-0">
            <InboxList rows={rows} selected={open.slug} />
          </div>
        </div>

        {/* Conversation */}
        <section className={`min-w-0 flex-col lg:flex lg:min-h-0 ${selected ? "flex min-h-[calc(100dvh-4rem-var(--app-tabbar)-env(safe-area-inset-bottom))]" : "hidden"}`} aria-label={`Conversation with ${client.name}`}>
          <header className="flex items-center gap-3 border-b border-[var(--panel-border)] px-3 py-3 lg:px-6 lg:py-4">
            <Link href="/team/inbox" aria-label="Back to inbox" className="tz-focusable grid size-10 flex-none place-items-center rounded-full text-[var(--ink)] lg:hidden">
              <Icon name="chevron" size={20} className="rotate-180" />
            </Link>
            <div className="min-w-0 flex-1">
              <h2 className="truncate font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)] lg:text-[1.0625rem]">{client.name}</h2>
              <p className="flex items-center gap-1.5 truncate text-[length:var(--text-meta)] text-[var(--ink-muted)]">
                <ChannelMark channel={open.channel} size={14} />
                <span className="truncate">
                  {open.channel} · {open.from}
                </span>
              </p>
            </div>
            <Link href={`/team/clients/${client.slug}`} data-variant="secondary" data-size="sm" className="tz-button flex-none">
              Open client
            </Link>
          </header>

          <div className="flex-1 px-5 py-5 lg:min-h-0 lg:overflow-y-auto lg:px-6">
            <div className="mx-auto max-w-[44rem]">
              <Thread messages={open.messages} viewer="team" />
            </div>
          </div>

          <div className="sticky bottom-[calc(var(--app-tabbar)+env(safe-area-inset-bottom))] border-t border-[var(--panel-border)] bg-[var(--surface-0)] px-3 py-3 lg:static lg:px-6 lg:py-4">
            <div className="mx-auto max-w-[44rem]">
              {open.assistant && (
                <div className="mb-3 rounded-[var(--radius-surface)] bg-[var(--panel)] p-4">
                  <p className="text-[length:var(--text-meta)] text-[var(--ink-subtle)]">{open.assistant.kind === "draft" ? "Reply drafted by the assistant · not sent" : "Needs your confirmation"}</p>
                  <p className="mt-1.5 text-[length:var(--text-ui)] leading-6 text-[var(--ink)]">{open.assistant.text}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {open.assistant.kind === "draft" ? (
                      <>
                        <Button variant="primary" size="sm">Send on {open.channel}</Button>
                        <Button size="sm">Edit</Button>
                        <Button variant="quiet" size="sm">Discard</Button>
                      </>
                    ) : (
                      <>
                        <Button variant="primary" size="sm">Confirm and open order</Button>
                        <Button size="sm">Change the quote</Button>
                      </>
                    )}
                  </div>
                </div>
              )}
              <Composer placeholder={`Reply on ${open.channel}`} />
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
