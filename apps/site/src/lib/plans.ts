/**
 * The plans, as Gustavo defined them (Excalidraw and chat, Dec 2026).
 * There are two audiences, each with its own table: businesses (Free, Starter, Pro, Master)
 * and creators (Free, Creator). The header switch on the home page picks which one shows.
 * Prices are per video and differ by region: dollars on the English site, reais on /pt
 * (the reais prices are Gustavo's own numbers, not a conversion). The monthly total is videos × price.
 * A video beyond the plan's monthly volume starts at `extra` and gets cheaper the more are ordered:
 * EXTRA_STEP off each video for every 2 videos, never below `extraFloor`.
 * Social media and paid traffic management are sold apart from the plans (approved by Gustavo, 25 Dec 2026).
 * Change numbers here only: the home tables, the request form and the lead message all read this file.
 * Words shown to people live in src/i18n (home.ts and start.ts).
 */

export const MODES = ["business", "creator"] as const;
export type Mode = (typeof MODES)[number];

/** The business plans, in order. */
export const PLANS = ["free", "starter", "pro", "master"] as const;
/** The creator plans, in order. */
export const CREATOR_PLANS = ["free", "creator"] as const;
export type PlanId = (typeof PLANS)[number] | "creator";

/** Every answer the request form accepts for the plan question. */
export const PLAN_CHOICES = [...PLANS, "creator", "enterprise", "unsure"] as const;
export type PlanChoice = (typeof PLAN_CHOICES)[number];

export const FEATURES = ["changes", "app", "site", "seo", "tagging", "checkout", "notify", "weekend", "sla"] as const;
export const CREATOR_FEATURES = ["changes", "app", "shorts", "intros", "clone", "autopost", "spy"] as const;
export type Feature = (typeof FEATURES)[number] | (typeof CREATOR_FEATURES)[number];

/** What each audience's table shows: its columns and its rows. */
export const TABLE: Record<Mode, { plans: readonly PlanId[]; features: readonly Feature[] }> = {
  business: { plans: PLANS, features: FEATURES },
  creator: { plans: CREATOR_PLANS, features: CREATOR_FEATURES },
};

export interface Plan {
  /** Videos a month; null = on demand. */
  videos: number | null;
  /** Static images a month (thumbnails, for creators). */
  statics: number | null;
  includes: readonly Feature[];
}

const STARTER: readonly Feature[] = ["changes", "app", "site", "seo", "tagging", "checkout", "notify"];
const PRO: readonly Feature[] = [...STARTER, "weekend"];

export const PLAN: Record<PlanId, Plan> = {
  free: { videos: null, statics: null, includes: ["changes", "app"] },
  starter: { videos: 8, statics: 12, includes: STARTER },
  pro: { videos: 16, statics: 31, includes: PRO },
  master: { videos: 31, statics: 31, includes: [...PRO, "sla"] },
  creator: { videos: 12, statics: 12, includes: CREATOR_FEATURES },
};

export const PLAN_NAME: Record<PlanChoice, string> = {
  free: "Free", starter: "Starter", pro: "Pro", master: "Master", creator: "Creator", enterprise: "Enterprise", unsure: "Not sure yet",
};

export type Region = "US" | "BR";

export interface Price {
  perVideo: number;
  /** One more video in a month, beyond the plan's volume: the starting price. */
  extra: number;
  /** The lowest an extra video gets: the next plan's price per video (confirmed by Gustavo, Dec 2026). */
  extraFloor: number;
}

/**
 * `extra` equals the plan's own price per video (confirmed by Gustavo, Dec 2026).
 * Pro in reais went from R$ 60 to R$ 80 per video (approved by Gustavo, 25 Dec 2026).
 * 🟡 Creator in dollars mirrors Pro in dollars; only the reais price was given.
 */
export const PRICE: Record<Region, Record<PlanId, Price>> = {
  US: {
    free: { perVideo: 50, extra: 50, extraFloor: 25 },
    starter: { perVideo: 25, extra: 25, extraFloor: 22 },
    pro: { perVideo: 22, extra: 22, extraFloor: 18 },
    master: { perVideo: 18, extra: 18, extraFloor: 18 },
    creator: { perVideo: 22, extra: 22, extraFloor: 18 },
  },
  BR: {
    free: { perVideo: 150, extra: 150, extraFloor: 100 },
    starter: { perVideo: 100, extra: 100, extraFloor: 80 },
    pro: { perVideo: 80, extra: 80, extraFloor: 50 },
    master: { perVideo: 50, extra: 50, extraFloor: 50 },
    creator: { perVideo: 60, extra: 60, extraFloor: 50 },
  },
};

/** Taken off each extra video for every 2 ordered. R$ 5 is Gustavo's rule; 🟡 the dollar step is a stand-in. */
export const EXTRA_STEP: Record<Region, number> = { US: 1, BR: 5 };

/** Price of each video when `count` extra videos are ordered together. */
export const extraPrice = (id: PlanId, region: Region, count: number) => {
  const { extra, extraFloor } = PRICE[region][id];
  return Math.max(extraFloor, extra - EXTRA_STEP[region] * Math.floor(Math.max(0, count) / 2));
};

export const money = (n: number, region: Region) => (region === "BR" ? `R$ ${n.toLocaleString("pt-BR")}` : `$${n.toLocaleString("en-US")}`);

/** Monthly total, or null for the on-demand plan. */
export const monthly = (id: PlanId, region: Region) => {
  const { videos } = PLAN[id];
  return videos === null ? null : videos * PRICE[region][id].perVideo;
};
