/**
 * A/B readout: one bar per variant on a shared scale. The leader is white, the rest grey.
 * `lowerIsBetter` only decides who leads; bar length is always the raw value.
 */
export interface CompareBarsProps {
  rows: { name: string; value: number; detail: string }[];
  format: (v: number) => string;
  lowerIsBetter?: boolean;
}

export function CompareBars({ rows, format, lowerIsBetter = false }: CompareBarsProps) {
  const max = Math.max(...rows.map((r) => r.value));
  const best = rows.reduce((a, b) => ((lowerIsBetter ? b.value < a.value : b.value > a.value) ? b : a));
  return (
    <ul className="flex flex-col gap-4">
      {rows.map((r) => {
        const lead = r === best;
        return (
          <li key={r.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-2">
            <p className={`truncate text-[length:var(--text-ui)] ${lead ? "text-[var(--ink)]" : "text-[var(--ink-muted)]"}`}>
              {r.name}
              <span className="ml-2 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">{r.detail}</span>
            </p>
            <p className={`tz-num text-[length:var(--text-ui)] font-medium ${lead ? "text-[var(--ink)]" : "text-[var(--ink-muted)]"}`}>{format(r.value)}</p>
            <div className="col-span-2 h-1.5 bg-[var(--panel-raised)]">
              <div className={`h-full ${lead ? "bg-[var(--ink)]" : "bg-[var(--ink-faint)]"}`} style={{ width: `${(r.value / max) * 100}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
