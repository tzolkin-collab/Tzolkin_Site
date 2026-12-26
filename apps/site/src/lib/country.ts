/**
 * The country a campaign was made for, read from the UTMs of the link.
 * Every campaign carries it in one of two ways:
 *   - the country code opening utm_campaign: utm_campaign=br_janeiro, BR-janeiro, [BR] janeiro
 *   - the flag anywhere in any UTM: utm_campaign=🇧🇷 janeiro
 * Only the first word counts as a code, so "promo_de_janeiro" is not read as Germany (DE).
 * No imports: src/proxy.ts and scripts/country.test.mjs run this file on its own.
 */
const UTM = ["utm_campaign", "utm_source", "utm_medium", "utm_content", "utm_term"] as const;
const FLAG = /[\u{1F1E6}-\u{1F1FF}]{2}/gu;
/** Where people read Portuguese. Every other country gets the English site. */
const PORTUGUESE = new Set(["BR", "PT", "AO", "MZ", "CV", "GW", "ST", "TL"]);

const flagCode = (flag: string) => [...flag].map((c) => String.fromCharCode((c.codePointAt(0) ?? 0) - 0x1f1e6 + 65)).join("");
const names = new Intl.DisplayNames(["en"], { type: "region", fallback: "none" });

/** "br" → "BR", "uk" → "GB". Null when no country has that code. */
export function countryCode(value: string): string | null {
  const code = value.toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return null;
  if (code === "UK") return "GB";
  return names.of(code) && !["EU", "EZ", "UN", "XA", "XB", "ZZ"].includes(code) ? code : null;
}

/** Flags as plain letters ("🇧🇷 janeiro" → "BR janeiro"), so reports and e-mails can always show them. */
export const flagsToCodes = (text: string) => text.replace(FLAG, flagCode);

export function countryFromUtm(query: URLSearchParams): string | null {
  for (const key of UTM) {
    for (const flag of (query.get(key) ?? "").match(FLAG) ?? []) {
      const code = countryCode(flagCode(flag));
      if (code) return code;
    }
  }
  const first = (query.get("utm_campaign") ?? "").match(/^[\s[(]*([A-Za-z]{2})(?![\p{L}\p{N}])/u);
  return first ? countryCode(first[1]) : null;
}

export const localeOf = (country: string): "pt" | "en" => (PORTUGUESE.has(country) ? "pt" : "en");
