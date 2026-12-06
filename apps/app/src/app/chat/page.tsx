import type { Metadata } from "next";
import { Composer } from "@/components/chat/Composer";
import { Thread } from "@/components/chat/Thread";
import { AppShell } from "@/components/shell/AppShell";
import { TzolkinLogo } from "@tzolkin/ui/TzolkinLogo";
import { threadOf } from "@/lib/example-threads";

export const metadata: Metadata = { title: "Chat" };

/* EXAMPLE DATA: the Casa Aurora conversation, seen from the client's side. */
const thread = threadOf("casa-aurora")!;

export default function ChatPage() {
  return (
    <AppShell active="messages" brand={{ name: "Casa Aurora", organization: "Example brand" }} unread={{ messages: 1 }} footer="Example data · phase 0">
      <div className="-mb-6 flex min-h-[calc(100dvh-4rem-var(--app-tabbar)-env(safe-area-inset-bottom))] flex-col lg:mb-0 lg:h-[calc(100dvh-1rem-2px)] lg:min-h-0">
        <header className="flex items-center gap-3 border-b border-[var(--panel-border)] px-5 pb-4 pt-1 lg:px-8 lg:py-5">
          <span className="grid size-10 flex-none place-items-center rounded-full bg-[var(--ink)] text-[var(--surface-0)]">
            <TzolkinLogo className="h-3.5 w-auto" />
          </span>
          <div className="min-w-0">
            <h1 className="font-sans text-[1.0625rem] font-medium text-[var(--ink)]">Tzolkin team</h1>
            <p className="text-[length:var(--text-meta)] leading-5 text-[var(--ink-muted)]">The assistant answers first. A person confirms anything that has a price.</p>
          </div>
        </header>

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
    </AppShell>
  );
}
