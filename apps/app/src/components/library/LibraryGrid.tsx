"use client";

import Image from "next/image";
import { useState } from "react";
import { StatusPill } from "@/components/ui/StatusPill";

export interface LibraryItem {
  id: string;
  src: string;
  title: string;
  kind: "Video" | "Static";
  format: string;
  delivered: string;
  /** Number of accounts it is live on; 0 = not published. */
  liveOn: number;
  tag?: "Winner" | "In test";
  /** null = the platforms have not reported it (never shown as zero). */
  purchases: number | null;
  costPerPurchase: number | null;
}

const filters = ["All", "Video", "Static", "In test", "Not published"] as const;
type Filter = (typeof filters)[number];
const match: Record<Filter, (i: LibraryItem) => boolean> = {
  All: () => true,
  Video: (i) => i.kind === "Video",
  Static: (i) => i.kind === "Static",
  "In test": (i) => i.tag === "In test",
  "Not published": (i) => i.liveOn === 0,
};
const usd = (v: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(v);

/** Every delivered creative. The creative is the only color on the screen; everything else is type. */
export function LibraryGrid({ items }: { items: LibraryItem[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = items.filter(match[filter]);

  return (
    <>
      <div className="tz-scroll-x -mx-5 gap-2 px-5 lg:mx-0 lg:px-0" role="group" aria-label="Filter creatives">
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
            <span className={`tz-num ml-1.5 font-normal ${f === filter ? "opacity-60" : "text-[var(--ink-subtle)]"}`}>{items.filter(match[f]).length}</span>
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="py-16 text-center text-[length:var(--text-ui)] text-[var(--ink-muted)]">Nothing here. Every creative in this filter has been dealt with.</p>
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-5">
          {shown.map((i, n) => (
            <li key={i.id} className="min-w-0">
              <a href="#" className="tz-focusable group block rounded-[var(--radius-media)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-media)] bg-[var(--surface-2)]">
                  <Image src={i.src} alt="" fill sizes="(min-width: 1024px) 250px, (min-width: 640px) 31vw, 46vw" className="object-cover" priority={n < 4} />
                  {i.tag && (
                    <div className="absolute left-2 top-2">
                      <StatusPill tone={i.tag === "Winner" ? "inverse" : "neutral"}>{i.tag}</StatusPill>
                    </div>
                  )}
                  <span className="tz-num absolute bottom-2 right-2 rounded-full bg-black/70 px-2 py-0.5 text-[11px] font-medium text-white">{i.format}</span>
                </div>
                <p className="mt-3 line-clamp-2 font-sans text-[length:var(--text-ui)] font-medium leading-5 text-[var(--ink)]">{i.title}</p>
                <p className="mt-1 truncate text-[length:var(--text-meta)] text-[var(--ink-muted)]">
                  {i.liveOn > 0 ? `Live on ${i.liveOn} ${i.liveOn === 1 ? "account" : "accounts"}` : "Not published"} · {i.delivered}
                </p>
                <dl className="mt-2.5 grid grid-cols-2 gap-2 border-t border-[var(--panel-border)] pt-2.5">
                  <div className="min-w-0">
                    <dt className="truncate text-[length:var(--text-meta)] text-[var(--ink-subtle)]">Purchases</dt>
                    <dd className="tz-num text-[length:var(--text-ui)] text-[var(--ink)]">{i.purchases === null ? <span className="text-[var(--ink-subtle)]">—</span> : i.purchases.toLocaleString("en-US")}</dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="truncate text-[length:var(--text-meta)] text-[var(--ink-subtle)]">Cost each</dt>
                    <dd className="tz-num tz-money w-fit text-[length:var(--text-ui)] text-[var(--ink)]">{i.costPerPurchase === null ? <span className="text-[var(--ink-subtle)]">—</span> : usd(i.costPerPurchase)}</dd>
                  </div>
                </dl>
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
