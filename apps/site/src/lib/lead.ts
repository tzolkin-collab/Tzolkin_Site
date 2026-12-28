/**
 * What a request is, shared by the form and the endpoint.
 * The first answer is the kind of business; each kind has its own questions. A YouTube channel has none: its name and link say enough.
 * The plan is not asked: it comes with the link of a plan's own button, or stays "unsure" for the reply to suggest one.
 * Instead, the form offers a free sample (a video or a photo) made before anything is signed.
 * Everything here is ids: the words shown to people live in src/i18n/start.ts.
 */

import { countryCode } from "./country";
import { EMAIL_CONTACT, TECH_INFO } from "../data/contact";
import { PLAN, PLAN_CHOICES, PLAN_NAME, PRICE, money, type PlanChoice, type PlanId, type Region } from "./plans";

export const SEGMENTS = ["online", "realestate", "youtube", "local"] as const;
export type Segment = (typeof SEGMENTS)[number];
/** The kinds of business the site offers today. The endpoint still accepts all SEGMENTS, for requests already open in a tab. */
export const OPEN_SEGMENTS: readonly Segment[] = ["online", "realestate", /* YOUTUBE: "youtube", */ "local"];
/** What a visitor can pick: the kinds of business the request form covers, plus systems (AI, CRM, apps), which have a site of their own. */
export type Entry = Segment | "system";
export const ENTRIES: readonly Entry[] = [...OPEN_SEGMENTS, "system"];
export const entryHref = (id: Entry, base: string) => (id === "system" ? TECH_INFO : `${base}/start?for=${id}`);

export interface Question {
  id: string;
  /** "one" advances on choice; "many" waits for Continue; "store" is yes or no; "url" is the optional address the form asks after a yes. */
  pick: "one" | "many" | "store" | "url";
  options: readonly string[];
}

/** The questions each kind of business answers, in order. */
export const FLOW = {
  online: [
    { id: "spend", pick: "one", options: ["s1", "s2", "s3", "s4"] },
    { id: "platforms", pick: "many", options: ["meta", "tiktok", "google", "other"] },
    { id: "store", pick: "store", options: ["yes", "no"] },
  ],
  realestate: [
    { id: "sells", pick: "many", options: ["launches", "ready", "rentals"] },
    { id: "listings", pick: "one", options: ["l1", "l2", "l3"] },
  ],
  youtube: [],
  local: [
    { id: "kind", pick: "one", options: ["store", "factory", "food", "service"] },
    { id: "promote", pick: "many", options: ["products", "place", "offers", "brand"] },
  ],
} as const satisfies Record<Segment, readonly Question[]>;

export type Answers = Record<string, string[]>;

/** The free sample the visitor asked the team to make before the presentation, if any. */
export const SAMPLES = ["video", "photo", "none"] as const;
export type Sample = (typeof SAMPLES)[number];

export interface Lead {
  segment: Segment;
  /** Which version of the site the request came from. It also says the currency of the spend range. */
  region: "US" | "BR";
  answers: Answers;
  /** The plan picked on the site, or "unsure". */
  plan: PlanChoice;
  brand: string;
  website: string;
  sample: Sample;
  /** What the sample should show (a product, a property, a video of the channel). Empty: the team picks. */
  sampleAbout: string;
  email: string;
  /** Optional. Digits, with "+" when the visitor typed it. */
  phone: string;
  /** Where the visit came from ("instagram", "google / cpc / janeiro"), or empty. */
  source: string;
  /** The country in the campaign's UTM ("BR"), or empty. */
  country: string;
  note: string;
}

export type LeadField = "segment" | "sample" | "brand" | "email" | (string & {});

export const CONTACT = EMAIL_CONTACT;
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns the cleaned lead, or the name of the first thing that is wrong (a field or a question id). */
export function parseLead(input: unknown): { lead: Lead } | { field: LeadField } {
  const d = (input ?? {}) as Record<string, unknown>;
  const s = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const segment = s(d.segment, 20) as Segment;
  if (!SEGMENTS.includes(segment)) return { field: "segment" };

  const given = (d.answers ?? {}) as Record<string, unknown>;
  const answers: Answers = {};
  for (const q of FLOW[segment] as readonly Question[]) {
    const raw = Array.isArray(given[q.id]) ? (given[q.id] as unknown[]) : [];
    const picked = [...new Set(raw.filter((v): v is string => typeof v === "string" && q.options.includes(v)))];
    if (picked.length === 0 || (q.pick !== "many" && picked.length !== 1)) return { field: q.id };
    answers[q.id] = picked;
  }

  // No plan picked is a valid request: the reply suggests one.
  const given_plan = s(d.plan, 20) as PlanChoice;
  const plan: PlanChoice = PLAN_CHOICES.includes(given_plan) ? given_plan : "unsure";
  const sample = s(d.sample, 10) as Sample;
  if (!SAMPLES.includes(sample)) return { field: "sample" };

  const brand = s(d.brand, 120);
  const email = s(d.email, 200).toLowerCase();
  if (brand.length < 2) return { field: "brand" };
  if (!EMAIL.test(email)) return { field: "email" };
  const phone = s(d.phone, 30).replace(/[^\d+]/g, "");
  if (phone && phone.replace(/\D/g, "").length < 8) return { field: "phone" };
  return {
    lead: { segment, region: d.region === "BR" ? "BR" : "US", answers, plan, brand, website: s(d.website, 200), sample, sampleAbout: sample === "none" ? "" : s(d.sampleAbout, 300), email, phone, source: s(d.source, 120).replace(/[^\p{L}\p{N}_ ./|-]/gu, ""), country: countryCode(s(d.country, 2)) ?? "", note: s(d.note, 1500) },
  };
}

/* Plain-English labels for whoever reads the lead (the webhook message and the fallback e-mail). */
const SEGMENT_LABEL: Record<Segment, string> = { online: "Sells online", realestate: "Sells real estate", youtube: "Makes YouTube videos", local: "Physical business" };
const QUESTION_LABEL: Record<string, string> = {
  spend: "Monthly ad spend", platforms: "Ads run on", store: "Has an online store", sells: "Sells", listings: "Listings advertised per month",
  kind: "Type of business", promote: "Wants to promote",
};
const SPEND_LABEL = {
  US: { s1: "Under $10k", s2: "$10k–$50k", s3: "$50k–$200k", s4: "Over $200k" },
  BR: { s1: "Até R$ 10 mil", s2: "R$ 10–50 mil", s3: "R$ 50–200 mil", s4: "Acima de R$ 200 mil" },
} as const;
const OPTION_LABEL: Record<string, string> = {
  yes: "Yes", no: "No",
  meta: "Meta", tiktok: "TikTok", google: "Google / YouTube", other: "Other",
  launches: "New developments", ready: "Ready homes", rentals: "Rentals", l1: "1–5", l2: "6–20", l3: "More than 20",
  store: "Store", factory: "Factory", food: "Restaurant or food", service: "Local service",
  products: "Products", place: "The place", offers: "Offers and sales", brand: "The brand",
};

function planLabel(p: PlanChoice, region: Region): string {
  if (!(p in PLAN)) return PLAN_NAME[p];
  const plan = PLAN[p as PlanId];
  return `${PLAN_NAME[p]} (${money(PRICE[region][p as PlanId].perVideo, region)} per video${plan.videos ? `, ${plan.videos} videos + ${plan.statics} statics a month` : ", on demand"})`;
}

/** The lead as lines of text, one answer per line. */
export function describeLead(l: Lead): string[] {
  const label = (id: string) => (SPEND_LABEL[l.region] as Record<string, string>)[id] ?? OPTION_LABEL[id] ?? id;
  return [
    `Business: ${SEGMENT_LABEL[l.segment]}`,
    `Region: ${l.region}`,
    ...Object.entries(l.answers).map(([q, a]) => `${QUESTION_LABEL[q] ?? q}: ${a.map(label).join(", ")}`),
    `Plan: ${planLabel(l.plan, l.region)}`,
    `Brand: ${l.brand}`,
    `Link: ${l.website || "-"}`,
    `Free sample: ${l.sample === "none" ? "Not now" : `${l.sample === "video" ? "Video" : "Photo"}${l.sampleAbout ? ` (${l.sampleAbout})` : " (team picks what to show)"}`}`,
    `Reply to: ${l.email}`,
    `Phone: ${l.phone || "-"}`,
    `Came from: ${l.source || "-"}`,
    `Campaign country: ${l.country || "-"}`,
  ];
}

/** The same answers as an e-mail, for when the endpoint cannot store the lead. */
export function leadMailto(l: Lead) {
  const body = [...describeLead(l), "", l.note].join("\n");
  return `mailto:${CONTACT}?subject=${encodeURIComponent(`TZOLKIN request — ${l.brand}`)}&body=${encodeURIComponent(body)}`;
}
