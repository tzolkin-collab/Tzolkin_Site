import type { ReactNode } from "react";

export type Author = "client" | "staff" | "ai" | "system";

export interface ChatMessageProps {
  author: Author;
  name: string;
  time: string;
  channel?: string;
  children: ReactNode;
}

/**
 * Client messages sit right on a raised surface; the team sits left on the canvas.
 * AI output is never disguised as a person: labelled, ruled on the left, and always a draft until a human sends it.
 */
export function ChatMessage({ author, name, time, channel, children }: ChatMessageProps) {
  if (author === "system") {
    return (
      <p className="py-2 text-center text-[length:var(--text-meta)] text-[var(--ink-subtle)]">
        {children} · <span className="tz-num">{time}</span>
      </p>
    );
  }

  const mine = author === "client";
  const ai = author === "ai";

  return (
    <div className={`flex flex-col gap-1 ${mine ? "items-end" : "items-start"}`}>
      <p className="text-[length:var(--text-meta)] text-[var(--ink-subtle)]">
        <span className="text-[var(--ink-muted)]">{name}</span>
        {channel ? ` · via ${channel}` : ""} · <span className="tz-num">{time}</span>
      </p>
      <div
        className={
          ai
            ? "max-w-[min(36rem,100%)] border-l border-[var(--ink)] pl-4 text-[length:var(--text-ui)] leading-6 text-[var(--ink)]"
            : mine
              ? "max-w-[min(30rem,88%)] rounded-[var(--radius-surface)] bg-[var(--surface-3)] px-3 py-2 text-[length:var(--text-ui)] leading-6 text-[var(--ink)]"
              : "max-w-[min(30rem,88%)] rounded-[var(--radius-surface)] border border-[var(--border)] px-3 py-2 text-[length:var(--text-ui)] leading-6 text-[var(--ink)]"
        }
      >
        {children}
      </div>
    </div>
  );
}
