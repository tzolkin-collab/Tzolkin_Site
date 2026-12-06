/**
 * Number formatting for figures that come from platform APIs.
 * `null` means "not provided by the source" and is never rendered as zero.
 */
export type FigureKind = "currency" | "integer" | "percent" | "decimal";

export interface FigureParts {
  sign: string;
  prefix: string;
  whole: string;
  fraction: string;
  suffix: string;
}

export function formatFigure(
  value: number,
  kind: FigureKind,
  { currency = "USD", locale = "en-US", digits }: { currency?: string; locale?: string; digits?: number } = {},
): FigureParts {
  const options: Intl.NumberFormatOptions =
    kind === "currency"
      ? { style: "currency", currency, minimumFractionDigits: digits ?? 2, maximumFractionDigits: digits ?? 2 }
      : kind === "percent"
        ? { style: "percent", minimumFractionDigits: digits ?? 2, maximumFractionDigits: digits ?? 2 }
        : kind === "decimal"
          ? { minimumFractionDigits: digits ?? 2, maximumFractionDigits: digits ?? 2 }
          : { maximumFractionDigits: 0 };

  const parts = new Intl.NumberFormat(locale, options).formatToParts(value);
  const out: FigureParts = { sign: "", prefix: "", whole: "", fraction: "", suffix: "" };
  let seenNumber = false;
  for (const p of parts) {
    if (p.type === "minusSign") out.sign = "−";
    else if (p.type === "integer" || p.type === "group") {
      out.whole += p.value;
      seenNumber = true;
    } else if (p.type === "decimal" || p.type === "fraction") out.fraction += p.value;
    else if (p.type === "currency" || p.type === "percentSign" || p.type === "literal") {
      if (seenNumber) out.suffix += p.value;
      else out.prefix += p.value;
    }
  }
  return out;
}

export function formatCompact(value: number, locale = "en-US") {
  return new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }).format(value);
}
