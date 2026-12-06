import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

/**
 * Layout for a task with a result (request, publish, test, invoice).
 * Desktop: form on the left, a summary that stays in view on the right with the action under it.
 * Phone: the same summary closes the form, and the action sits in a bar above the tabs with one line of it.
 */
export function Flow({
  back,
  title,
  intro,
  summary,
  barLine,
  action,
  children,
}: {
  back: { href: string; label: string };
  title: string;
  intro?: string;
  summary: ReactNode;
  /** The one fact the phone bar shows next to the action. */
  barLine: ReactNode;
  action: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto -mb-6 max-w-[1120px] lg:mb-0 lg:grid lg:grid-cols-[minmax(0,1fr)_23rem]">
      <div className="min-w-0 px-5 pb-8 pt-2 lg:border-r lg:border-[var(--panel-border)] lg:px-8 lg:pb-16 lg:pt-8">
        <Link href={back.href} className="tz-focusable inline-flex items-center gap-1 rounded-[8px] text-[length:var(--text-dense)] text-[var(--ink-muted)]">
          <Icon name="chevron" size={16} className="rotate-180" /> {back.label}
        </Link>
        <h1 className="tz-page-title mt-4">{title}</h1>
        {intro && <p className="mt-2 max-w-[36rem] text-[length:var(--text-ui)] leading-6 text-[var(--ink-muted)]">{intro}</p>}
        {children}
        <div className="mt-10 rounded-[var(--radius-surface)] bg-[var(--panel)] p-5 lg:hidden">{summary}</div>
      </div>

      <aside className="hidden lg:block">
        <div className="sticky top-2 px-8 py-8">
          {summary}
          <div className="mt-6 flex flex-col gap-2 [&>*]:w-full">{action}</div>
        </div>
      </aside>

      <div className="sticky bottom-[calc(var(--app-tabbar)+env(safe-area-inset-bottom))] z-10 flex items-center gap-4 border-t border-[var(--panel-border)] bg-[var(--surface-0)] px-5 py-3 lg:hidden">
        <div className="min-w-0 flex-1 text-[length:var(--text-dense)] leading-5 text-[var(--ink-muted)]">{barLine}</div>
        <div className="flex-none">{action}</div>
      </div>
    </div>
  );
}

export function FlowSection({ step, title, hint, children }: { step: number; title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="mt-9 border-t border-[var(--panel-border)] pt-7">
      <h2 className="tz-panel-title flex items-baseline gap-3">
        <span className="tz-num text-[length:var(--text-dense)] font-normal text-[var(--ink-subtle)]">{step}</span>
        {title}
      </h2>
      {hint && <p className="mt-1 pl-[1.375rem] text-[length:var(--text-dense)] leading-5 text-[var(--ink-muted)]">{hint}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

/** Summary rows: label left, value right. */
export function SummaryList({ title, rows }: { title: string; rows: { label: string; value: ReactNode; strong?: boolean }[] }) {
  return (
    <div>
      <h2 className="tz-panel-title">{title}</h2>
      <dl className="mt-4">
        {rows.map((r) => (
          <div key={r.label} className="flex items-baseline justify-between gap-4 border-t border-[var(--panel-border)] py-3 first:border-t-0 first:pt-0">
            <dt className="flex-none text-[length:var(--text-dense)] text-[var(--ink-muted)]">{r.label}</dt>
            <dd className={`min-w-0 text-right text-[var(--ink)] ${r.strong ? "tz-num font-sans text-[1.25rem] font-medium tracking-[-0.02em]" : "text-[length:var(--text-dense)]"}`}>{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** What the person sees after the action. Phase 0: nothing is stored. */
export function FlowDone({ title, body, links }: { title: string; body: string; links: { href: string; label: string; primary?: boolean }[] }) {
  return (
    <div className="mx-auto flex min-h-[60dvh] max-w-[30rem] flex-col justify-center px-5 py-12 lg:px-8">
      <span className="grid size-12 place-items-center rounded-full bg-[var(--ink)] text-[var(--surface-0)]">
        <Icon name="check" />
      </span>
      <h1 className="tz-page-title mt-6">{title}</h1>
      <p className="mt-2 text-[length:var(--text-ui)] leading-6 text-[var(--ink-muted)]">{body}</p>
      <div className="mt-8 flex flex-wrap gap-2">
        {links.map((l) => (
          <Link key={l.href} href={l.href} data-variant={l.primary ? "primary" : "secondary"} className="tz-button max-sm:flex-1">
            {l.label}
          </Link>
        ))}
      </div>
      <p className="mt-8 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">Preview with example data: nothing was sent or saved.</p>
    </div>
  );
}
