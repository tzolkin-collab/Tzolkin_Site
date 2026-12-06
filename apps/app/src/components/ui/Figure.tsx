import { formatFigure, type FigureKind } from "@/lib/format";
import { SourceStamp } from "./SourceStamp";

export interface FigureProps {
  label: string;
  /** `null` = the platform did not provide it. Rendered as an em dash with the reason, never as 0. */
  value: number | null;
  kind?: FigureKind;
  currency?: string;
  digits?: number;
  size?: "lg" | "sm";
  delta?: { ratio: number; period: string; goodWhen?: "up" | "down" };
  source?: { name: string; at: string; stale?: boolean };
  unavailableReason?: string;
}

/** A number the client can trust: big whole part, quiet decimals, delta in words, source underneath. */
export function Figure({
  label,
  value,
  kind = "integer",
  currency,
  digits,
  size = "lg",
  delta,
  source,
  unavailableReason = "Not provided by the platform",
}: FigureProps) {
  const big = size === "lg";
  const parts = value === null ? null : formatFigure(value, kind, { currency, digits });
  /* Quiet decimals only on large currency figures (bank-balance reading). Everything else reads inline. */
  const split = big && kind === "currency";

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <p className="text-[length:var(--text-ui)] text-[var(--ink-muted)]">{label}</p>

      {parts ? (
        <p className={big ? "tz-figure" : "tz-num text-[length:var(--text-figure-sm)] font-normal leading-none tracking-[-0.01em]"}>
          {split ? (
            <>
              {parts.sign}
              <span className="mr-1 align-[0.62em] text-[0.5em] text-[var(--ink-muted)]">{parts.prefix}</span>
              {parts.whole}
              <span className="align-[0.62em] text-[0.5em] text-[var(--ink-muted)]">{parts.fraction}</span>
            </>
          ) : (
            `${parts.sign}${parts.prefix}${parts.whole}${parts.fraction}${parts.suffix}`
          )}
        </p>
      ) : (
        <p className={big ? "tz-figure text-[var(--ink-subtle)]" : "text-[length:var(--text-figure-sm)] leading-none text-[var(--ink-subtle)]"}>
          —<span className="sr-only">{unavailableReason}</span>
        </p>
      )}

      {value === null ? (
        <p className="text-[length:var(--text-meta)] text-[var(--ink-subtle)]">{unavailableReason}</p>
      ) : delta ? (
        <DeltaLine {...delta} />
      ) : null}

      {source && <SourceStamp source={source.name} at={source.at} stale={source.stale} />}
    </div>
  );
}

function DeltaLine({ ratio, period, goodWhen = "up" }: NonNullable<FigureProps["delta"]>) {
  const flat = Math.abs(ratio) < 0.0005;
  const up = ratio > 0;
  const good = flat ? null : up === (goodWhen === "up");
  const color = good === null ? "text-[var(--ink-muted)]" : good ? "text-[var(--positive)]" : "text-[var(--negative)]";
  const pct = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 1 }).format(Math.abs(ratio));

  return (
    <p className="text-[length:var(--text-dense)]">
      <span className={`tz-num font-medium ${color}`}>
        {flat ? "No change" : `${up ? "Up" : "Down"} ${pct}`}
      </span>
      <span className="text-[var(--ink-subtle)]"> {period}</span>
    </p>
  );
}
