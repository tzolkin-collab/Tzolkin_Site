"use client";

import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { PlatformAvatar } from "@/components/ui/PlatformKey";
import type { ClientAccount } from "@/lib/example-client";
import type { LibraryItem } from "@/components/library/LibraryGrid";

/** One-of-many as pills. */
export function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={o === value}
          onClick={() => onChange(o)}
          className={`tz-focusable h-11 rounded-full px-4 font-sans text-[length:var(--text-ui)] font-medium transition-colors duration-[var(--dur-fast)] ${
            o === value ? "bg-[var(--ink)] text-[var(--surface-0)]" : "bg-[var(--panel-raised)] text-[var(--ink)]"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export function Stepper({ label, value, min = 1, max = 99, onChange, format = String }: { label: string; value: number; min?: number; max?: number; onChange: (v: number) => void; format?: (v: number) => string }) {
  const step = (d: number) => onChange(Math.min(max, Math.max(min, value + d)));
  const btn = "tz-focusable grid size-11 place-items-center rounded-full bg-[var(--panel-raised)] font-sans text-[1.25rem] text-[var(--ink)] disabled:text-[var(--ink-faint)]";
  return (
    <div className="flex items-center gap-3" role="group" aria-label={label}>
      <button type="button" aria-label={`Less: ${label}`} disabled={value <= min} onClick={() => step(-1)} className={btn}>
        −
      </button>
      <output className="tz-num min-w-14 text-center font-sans text-[1.25rem] font-medium text-[var(--ink)]" aria-live="polite">
        {format(value)}
      </output>
      <button type="button" aria-label={`More: ${label}`} disabled={value >= max} onClick={() => step(1)} className={btn}>
        +
      </button>
    </div>
  );
}

function Check({ on }: { on: boolean }) {
  return (
    <span className={`grid size-6 flex-none place-items-center rounded-full border transition-colors duration-[var(--dur-fast)] ${on ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--surface-0)]" : "border-[var(--ink-faint)]"}`} aria-hidden="true">
      {on && <Icon name="check" size={14} strokeWidth={2.4} />}
    </span>
  );
}

/** Accounts as checkable rows. An account that needs reconnecting cannot be chosen and says why. */
export function AccountPicker({ accounts, selected, onToggle, note }: { accounts: ClientAccount[]; selected: string[]; onToggle: (id: string) => void; note?: (a: ClientAccount) => string }) {
  return (
    <ul>
      {accounts.map((a) => {
        const off = a.status !== "connected";
        const on = selected.includes(a.id);
        return (
          <li key={a.id} className="border-t border-[var(--panel-border)] first:border-t-0">
            <button type="button" role="checkbox" aria-checked={on} disabled={off} onClick={() => onToggle(a.id)} className="tz-focusable tz-row-hover -mx-3 flex w-[calc(100%+1.5rem)] items-center gap-3 rounded-[12px] px-3 py-3 text-left disabled:cursor-not-allowed">
              <span className={off ? "opacity-40" : ""}>
                <PlatformAvatar platform={a.platform} />
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block truncate font-sans text-[length:var(--text-ui)] font-medium ${off ? "text-[var(--ink-subtle)]" : "text-[var(--ink)]"}`}>{a.name}</span>
                <span className="block truncate text-[length:var(--text-meta)] text-[var(--ink-muted)]">
                  {a.handle}
                  {note && !off ? ` · ${note(a)}` : ""}
                </span>
              </span>
              {off ? <span className="flex-none text-[length:var(--text-meta)] text-[var(--caution)]">Reconnect in Account</span> : <Check on={on} />}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/** Creatives as a strip of thumbnails to pick from; `max` caps the selection. */
export function CreativePicker({ items, selected, onToggle, max }: { items: LibraryItem[]; selected: string[]; onToggle: (id: string) => void; max?: number }) {
  const full = max !== undefined && selected.length >= max;
  return (
    <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5">
      {items.map((i) => {
        const on = selected.includes(i.id);
        return (
          <li key={i.id} className="min-w-0">
            <button type="button" role="checkbox" aria-checked={on} aria-label={i.title} disabled={!on && full} onClick={() => onToggle(i.id)} className="tz-focusable group block w-full rounded-[var(--radius-media)] text-left disabled:opacity-40">
              <span className={`relative block aspect-[4/5] overflow-hidden rounded-[var(--radius-media)] bg-[var(--surface-2)] outline outline-2 -outline-offset-2 ${on ? "outline-[var(--ink)]" : "outline-transparent"}`}>
                <Image src={i.src} alt="" fill sizes="(min-width: 1024px) 130px, 30vw" className="object-cover" />
                <span className="absolute right-1.5 top-1.5 rounded-full bg-black/50">
                  <Check on={on} />
                </span>
              </span>
              <span className="mt-2 line-clamp-2 block text-[length:var(--text-meta)] leading-4 text-[var(--ink)]">{i.title}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/** Native select styled as a field: the phone gets its own picker, the desktop a menu. */
export function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <label className="relative block max-w-[26rem]">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="tz-input h-12 appearance-none pr-11">
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <Icon name="chevron" size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-[var(--ink-muted)]" />
    </label>
  );
}
