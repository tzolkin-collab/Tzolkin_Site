/**
 * Daily series for the selected period against the period before it.
 * Current = solid white line over a faint white area; previous = dashed grey.
 * Server-rendered SVG, no animation. Axis text is HTML so it never stretches.
 */
export interface TrendChartProps {
  current: number[];
  previous: number[];
  xLabels: string[];
  format: (v: number) => string;
  label: string;
}

const W = 720;
const H = 220;

export function TrendChart({ current, previous, xLabels, format, label }: TrendChartProps) {
  const max = niceMax(Math.max(...current, ...previous));
  const x = (i: number, n: number) => (i / (n - 1)) * W;
  const y = (v: number) => H - (v / max) * H;
  const path = (s: number[]) => s.map((v, i) => `${i ? "L" : "M"}${x(i, s.length).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const line = path(current);
  const area = `${line} L${W},${H} L0,${H} Z`;
  const ticks = [1, 2 / 3, 1 / 3];
  const last = current[current.length - 1];

  return (
    <figure className="flex flex-col gap-2">
      <figcaption className="sr-only">{label}</figcaption>
      <div className="relative ml-9">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-[200px] w-full overflow-visible sm:h-[220px]" role="img" aria-label={label}>
          <defs>
            <linearGradient id="tz-trend-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          {ticks.map((t) => (
            <line key={t} x1="0" x2={W} y1={H - t * H} y2={H - t * H} stroke="var(--panel-border)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
          <line x1="0" x2={W} y1={H} y2={H} stroke="var(--border-strong)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d={area} fill="url(#tz-trend-fill)" />
          <path d={path(previous)} fill="none" stroke="var(--ink-faint)" strokeWidth="1.5" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
          <path d={line} fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {/* last point marker + value, positioned in HTML */}
        <span aria-hidden="true" className="absolute right-0 size-2 translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--ink)] ring-4 ring-[var(--surface-0)]" style={{ top: `${(y(last) / H) * 100}%` }} />
        {ticks.map((t) => (
          <span key={t} aria-hidden="true" className="tz-num absolute -left-9 w-7 -translate-y-1/2 text-right text-[length:var(--text-meta)] text-[var(--ink-subtle)]" style={{ top: `${(1 - t) * 100}%` }}>
            {format(max * t)}
          </span>
        ))}
      </div>
      <div aria-hidden="true" className="tz-num ml-9 flex justify-between text-[length:var(--text-meta)] text-[var(--ink-subtle)]">
        {xLabels.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </figure>
  );
}

function niceMax(v: number) {
  const step = 10 ** Math.floor(Math.log10(v));
  return Math.ceil(v / (step * 0.3)) * step * 0.3;
}
