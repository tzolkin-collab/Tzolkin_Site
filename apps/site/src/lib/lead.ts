/** Shared by the form and the endpoint, so both agree on what a lead is. */
export const TRACKS = { "test-batch": "Test Batch", "scale-engine": "Scale Engine" } as const;
export type TrackId = keyof typeof TRACKS;

export const SPEND = ["Under $10k", "$10k–$50k", "$50k–$200k", "Over $200k"] as const;
/** Brazil answers in reais. The value itself carries the currency, so a lead is never read in the wrong one. */
export const SPEND_BRL = ["Até R$ 10 mil", "R$ 10–50 mil", "R$ 50–200 mil", "Acima de R$ 200 mil"] as const;
export const SPEND_BY_LOCALE = { en: SPEND, pt: SPEND_BRL } as const;
const ALL_SPEND: readonly string[] = [...SPEND, ...SPEND_BRL];
export const PLATFORMS = ["Meta", "TikTok", "Google / YouTube", "Other"] as const;

export interface Lead {
  track: TrackId;
  email: string;
  brand: string;
  website: string;
  spend: (typeof SPEND)[number] | (typeof SPEND_BRL)[number];
  /** Which version of the site the request came from. */
  region: "US" | "BR";
  platforms: (typeof PLATFORMS)[number][];
  note: string;
}

export const CONTACT = "hello@tzolkin.studio";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns the cleaned lead, or the name of the first field that is wrong. */
export function parseLead(input: unknown): { lead: Lead } | { field: keyof Lead } {
  const d = (input ?? {}) as Record<string, unknown>;
  const s = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const track = s(d.track, 20) as TrackId;
  const email = s(d.email, 200).toLowerCase();
  const brand = s(d.brand, 120);
  const website = s(d.website, 200);
  const spend = s(d.spend, 30) as Lead["spend"];
  const region = d.region === "BR" ? "BR" : "US";
  const platforms = (Array.isArray(d.platforms) ? d.platforms : []).filter((p): p is Lead["platforms"][number] => PLATFORMS.includes(p as never));
  if (!(track in TRACKS)) return { field: "track" };
  if (!EMAIL.test(email)) return { field: "email" };
  if (brand.length < 2) return { field: "brand" };
  if (!ALL_SPEND.includes(spend)) return { field: "spend" };
  if (platforms.length === 0) return { field: "platforms" };
  return { lead: { track, email, brand, website, spend, region, platforms: [...new Set(platforms)], note: s(d.note, 1500) } };
}

/** The same answers as an e-mail, for when the endpoint cannot store the lead. */
export function leadMailto(l: Lead) {
  const body = [`Region: ${l.region}`, `Brand: ${l.brand}`, `Website: ${l.website || "-"}`, `Monthly ad spend: ${l.spend}`, `Platforms: ${l.platforms.join(", ")}`, `Reply to: ${l.email}`, "", l.note].join("\n");
  return `mailto:${CONTACT}?subject=${encodeURIComponent(`TZOLKIN ${TRACKS[l.track]} — ${l.brand}`)}&body=${encodeURIComponent(body)}`;
}
