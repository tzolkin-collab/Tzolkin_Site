"use client";

import { useId, useState } from "react";

/** Period / view switcher. Underline marks the active option; state change is the only motion. */
export function Segmented({ options, defaultValue, label }: { options: string[]; defaultValue?: string; label: string }) {
  const [value, setValue] = useState(defaultValue ?? options[0]);
  const id = useId();
  return (
    <div role="tablist" aria-label={label} className="inline-flex gap-1 border-b border-[var(--border)]">
      {options.map((o) => {
        const active = o === value;
        return (
          <button
            key={o}
            id={`${id}-${o}`}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => setValue(o)}
            className={`tz-focusable -mb-px min-h-10 border-b px-3 text-[length:var(--text-dense)] font-medium transition-colors duration-[var(--dur-fast)] ${
              active ? "border-[var(--ink)] text-[var(--ink)]" : "border-transparent text-[var(--ink-subtle)] hover:text-[var(--ink-muted)]"
            }`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}
