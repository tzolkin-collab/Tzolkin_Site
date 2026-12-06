import { Fragment } from "react";
import { ChatMessage } from "@/components/ui/ChatMessage";
import type { ThreadMessage } from "@/lib/example-threads";

/** A conversation, oldest first, with day breaks. `viewer` decides which side is "mine". */
export function Thread({ messages, viewer }: { messages: ThreadMessage[]; viewer: "client" | "team" }) {
  return (
    <div className="flex flex-col gap-4">
      {messages.map((m, i) => (
        <Fragment key={i}>
          {m.day && <p className="pt-2 text-center text-[length:var(--text-meta)] text-[var(--ink-subtle)]">{m.day}</p>}
          <ChatMessage author={m.author} name={m.author === "ai" ? `${m.name} · AI` : m.name} time={m.time} viewer={viewer}>
            {m.text}
          </ChatMessage>
        </Fragment>
      ))}
    </div>
  );
}
