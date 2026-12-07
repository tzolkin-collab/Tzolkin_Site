/**
 * The base plans, as Gustavo drew them in Excalidraw (Dec 2026).
 * Prices are per video and differ by region: dollars on the English site, reais on /pt
 * (the reais prices are Gustavo's own numbers, not a conversion). The monthly total is videos × price.
 * A video beyond the plan's monthly volume starts at `extra` and gets cheaper the more are ordered:
 * EXTRA_STEP off each video for every 2 videos, never below `extraFloor`.
 * Change numbers here only: the home table, the request form and the lead message all read this file.
 * Words shown to people live in src/i18n (home.ts and start.ts).
 */

export const PLANS = ["free", "starter", "pro", "master"] as const;
export type PlanId = (typeof PLANS)[number];

/** Every answer the request form accepts for the plan question. */
export const PLAN_CHOICES = [...PLANS, "enterprise", "unsure"] as const;
export type PlanChoice = (typeof PLAN_CHOICES)[number];

export const FEATURES = ["changes", "app", "site", "seo", "tagging", "checkout", "notify", "weekend", "social", "sla", "ads"] as const;
export type Feature = (typeof FEATURES)[number];

export interface Plan {
  /** Videos a month; null = on demand. */
  videos: number | null;
  statics: number | null;
  includes: readonly Feature[];
}

const STARTER: readonly Feature[] = ["changes", "app", "site", "seo", "tagging", "checkout", "notify"];
const PRO: readonly Feature[] = [...STARTER, "weekend", "social"];

export const PLAN: Record<PlanId, Plan> = {
  free: { videos: null, statics: null, includes: ["changes", "app"] },
  starter: { videos: 8, statics: 12, includes: STARTER },
  pro: { videos: 16, statics: 31, includes: PRO },
  master: { videos: 31, statics: 31, includes: [...PRO, "sla", "ads"] },
};

export const PLAN_NAME: Record<PlanChoice, string> = {
  free: "Free", starter: "Starter", pro: "Pro", master: "Master", enterprise: "Enterprise", unsure: "Not sure yet",
};

export type Region = "US" | "BR";

export interface Price {
  perVideo: number;
  /** One more video in a month, beyond the plan's volume: the starting price. */
  extra: number;
  /** The lowest an extra video gets. 🟡 Set to the next plan's price per video, pending Gustavo. */
  extraFloor: number;
}

/** `extra` equals the plan's own price per video (confirmed by Gustavo, Dec 2026). */
export const PRICE: Record<Region, Record<PlanId, Price>> = {
  US: {
    free: { perVideo: 50, extra: 50, extraFloor: 25 },
    starter: { perVideo: 25, extra: 25, extraFloor: 22 },
    pro: { perVideo: 22, extra: 22, extraFloor: 18 },
    master: { perVideo: 18, extra: 18, extraFloor: 18 },
  },
  BR: {
    free: { perVideo: 150, extra: 150, extraFloor: 100 },
    starter: { perVideo: 100, extra: 100, extraFloor: 60 },
    pro: { perVideo: 60, extra: 60, extraFloor: 50 },
    master: { perVideo: 50, extra: 50, extraFloor: 50 },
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
