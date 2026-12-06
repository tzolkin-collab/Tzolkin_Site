"use client";

import Link from "next/link";
import { useState } from "react";
import { ChannelMark } from "@/components/chat/ChannelMark";
import type { Channel } from "@/lib/example-threads";

export interface InboxRow {
  slug: string;
  client: string;
  channel: Channel;
  preview: string;
  at: string;
  unread: boolean;
  waiting: boolean;
}

const filters: ("All" | Channel)[] = ["All", "Chat", "WhatsApp", "Instagram", "Email"];

/** Every conversation from every channel in one list. The chips filter by channel. */
export function InboxList({ rows, selected }: { rows: InboxRow[]; selected?: string }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = filter === "All" ? rows : rows.filter((r) => r.channel === filter);

  return (
    <>
      <div className="tz-scroll-x -mx-5 gap-2 px-5 pb-3 lg:mx-0 lg:px-4" role="group" aria-label="Filter by channel">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={f === filter}
            onClick={() => setFilter(f)}
            className={`tz-focusable h-9 flex-none rounded-full px-3.5 font-sans text-[length:var(--text-dense)] font-medium transition-colors duration-[var(--dur-fast)] ${
              f === filter ? "bg-[var(--ink)] text-[var(--surface-0)]" : "bg-[var(--panel-raised)] text-[var(--ink-muted)]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="px-1 py-10 text-center text-[length:var(--text-ui)] text-[var(--ink-muted)] lg:px-4">No conversations on {filter} right now.</p>
      ) : (
        <ul className="lg:px-2">
          {shown.map((r) => (
            <li key={r.slug} className="border-t border-[var(--panel-border)] first:border-t-0 lg:border-t-0">
              <Link
                href={`/team/inbox/${r.slug}`}
                aria-current={r.slug === selected ? "page" : undefined}
                className={`tz-focusable tz-row-hover grid grid-cols-[auto_minmax(0,1fr)_auto] gap-x-3 rounded-[12px] px-1 py-4 lg:px-3 lg:py-3 ${r.slug === selected ? "lg:bg-[var(--panel-raised)]" : ""}`}
              >
                <span className="mt-1 grid size-9 place-items-center rounded-full bg-[var(--panel-raised)]">
                  <ChannelMark channel={r.channel} size={18} />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2">
                    <span className={`truncate font-sans text-[length:var(--text-ui)] text-[var(--ink)] ${r.unread ? "font-semibold" : "font-medium"}`}>{r.client}</span>
                    {r.unread && <span className="size-2 flex-none rounded-full bg-[var(--ink)]" aria-label="Unread" />}
                  </span>
                  <span className={`mt-0.5 line-clamp-2 text-[length:var(--text-dense)] leading-5 ${r.unread ? "text-[var(--ink)]" : "text-[var(--ink-muted)]"}`}>{r.preview}</span>
                  {r.waiting && <span className="mt-1.5 block text-[length:var(--text-meta)] text-[var(--caution)]">Waiting for you</span>}
                </span>
                <span className="tz-num pt-0.5 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">{r.at}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
