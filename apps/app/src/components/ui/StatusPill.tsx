import type { ReactNode } from "react";

export type Tone = "neutral" | "positive" | "negative" | "caution" | "inverse";

const toneClass: Record<Tone, string> = {
  neutral: "bg-[var(--surface-2)] text-[var(--ink-muted)]",
  positive: "bg-[var(--positive-wash)] text-[var(--positive)]",
  negative: "bg-[var(--negative-wash)] text-[var(--negative)]",
  caution: "bg-[var(--caution-wash)] text-[var(--caution)]",
  inverse: "bg-[var(--ink)] text-[var(--surface-0)]",
};

/** State as a word on a tinted ground. Never a dot, never animated. */
export function StatusPill({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex h-6 items-center whitespace-nowrap rounded-[var(--radius-control)] px-2 text-[length:var(--text-meta)] font-medium leading-none ${toneClass[tone]}`}
    >
      {children}
    </span>
  );
}
