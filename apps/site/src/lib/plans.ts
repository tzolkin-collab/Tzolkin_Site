/**
 * The plans, as Gustavo defined them (Excalidraw and chat, Dec 2026).
 * There are two audiences, each with its own table: businesses (Free, Starter, Pro, Master)
 * and creators (Free, Creator). The switch on the plans page picks which one shows, when both are on (see MODES).
 * Prices are per video and differ by region: dollars on the English site, reais on /pt
 * (the reais prices are Gustavo's own numbers, not a conversion). The monthly total is videos × price.
 * A video beyond the plan's monthly volume starts at `extra` and gets cheaper the more are ordered.
 * Starter, Pro and Master: in bands of EXTRA_BAND videos. The first band costs `extra`, each next one
 * EXTRA_PERCENT less, up to EXTRA_PERCENT_MAX. A band never lowers the price of the videos before it.
 * Free and Creator: EXTRA_STEP off each video for every 2 ordered. Never below `extraFloor`.
 * Social media and paid traffic management are sold apart from the plans (approved by Gustavo, 25 Dec 2026).
 * Change numbers here only: the home tables, the request form and the lead message all read this file.
 * Words shown to people live in src/i18n (home.ts and start.ts).
 */

/**
 * YOUTUBE: off since 28 Dec 2026, businesses first (Gustavo). Everything about YouTube channels is kept and commented out.
 * To bring it back, search for "YOUTUBE" in src and undo each comment.
 */
export type Mode = "business" | "creator";
export const MODES: readonly Mode[] = ["business" /* YOUTUBE: , "creator" */];

/** The business plans, in order. */
export const PLANS = ["free", "starter", "pro", "master"] as const;
/** The creator plans, in order. */
export const CREATOR_PLANS = ["free", "creator"] as const;
export type PlanId = (typeof PLANS)[number] | "creator";

/**
 * Months a monthly plan is signed for; a free sample comes first. Starter can be cancelled at any time (Gustavo, 26 Dec 2026).
 * Free has no monthly fee, so nothing to sign for.
 */
export const MIN_MONTHS: Record<PlanId, number> = { free: 0, starter: 0, pro: 3, master: 3, creator: 3 };

/**
 * Creating the clone of a person (image and voice): charged once, in reais. After that, each video of up to CLONE_SECONDS counts as one video
 * of the plan (approved by Gustavo, 28 Dec 2026). No dollar price yet, and none for the voice alone or for editing: those are quoted.
 */
export const CLONE_SETUP_BR = 500;
export const CLONE_SECONDS = 30;

/** Every answer the request form accepts for the plan question. */
export const PLAN_CHOICES = [...PLANS, "creator", "enterprise", "unsure"] as const;
export type PlanChoice = (typeof PLAN_CHOICES)[number];

export const FEATURES = ["changes", "app", "page", "seo", "tagging", "checkout", "notify", "automation", "weekend", "site", "sla"] as const;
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

/** The conversion page is free on every monthly plan, simple automations start on Pro and the full website on Master (Gustavo, 25 Dec 2026). */
const STARTER: readonly Feature[] = ["changes", "app", "page", "seo", "tagging", "checkout", "notify"];
const PRO: readonly Feature[] = [...STARTER, "automation", "weekend"];

export const PLAN: Record<PlanId, Plan> = {
  free: { videos: null, statics: null, includes: ["changes", "app"] },
  starter: { videos: 10, statics: 12, includes: STARTER },
  pro: { videos: 20, statics: 31, includes: PRO },
  master: { videos: 30, statics: 31, includes: [...PRO, "site", "sla"] },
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
  /** The lowest an extra video gets. On Starter, Pro and Master it is `extra` less EXTRA_PERCENT_MAX. */
  extraFloor: number;
}

/**
 * `extra` equals the plan's own price per video (confirmed by Gustavo, Dec 2026).
 * Pro R$ 1.580 and Master R$ 2.250 a month in reais (approved by Gustavo, 25 Dec 2026).
 * Starter R$ 100 per video, R$ 1.000 a month (Gustavo, 26 Dec 2026). 🟡 Its dollar price was not mentioned and stays as it was.
 * 🟡 Creator in dollars mirrors Pro in dollars; only the reais price was given.
 */
export const PRICE: Record<Region, Record<PlanId, Price>> = {
  US: {
    free: { perVideo: 50, extra: 50, extraFloor: 25 },
    starter: { perVideo: 25, extra: 25, extraFloor: 20 },
    pro: { perVideo: 22, extra: 22, extraFloor: 17.6 },
    master: { perVideo: 18, extra: 18, extraFloor: 14.4 },
    creator: { perVideo: 22, extra: 22, extraFloor: 18 },
  },
  BR: {
    free: { perVideo: 150, extra: 150, extraFloor: 100 },
    starter: { perVideo: 100, extra: 100, extraFloor: 80 },
    pro: { perVideo: 79, extra: 79, extraFloor: 63.2 },
    master: { perVideo: 75, extra: 75, extraFloor: 60 },
    creator: { perVideo: 60, extra: 60, extraFloor: 50 },
  },
};

/** Starter, Pro and Master: videos per band, percent off added by each band, and the limit (approved by Gustavo, 25 Dec 2026). */
export const EXTRA_BAND = 4;
export const EXTRA_PERCENT = 5;
export const EXTRA_PERCENT_MAX = 20;

/** Free and Creator: taken off each extra video for every 2 ordered. R$ 5 is Gustavo's rule; 🟡 the dollar step is a stand-in. */
export const EXTRA_STEP: Record<Region, number> = { US: 1, BR: 5 };

/** What `count` extra videos ordered in the same month cost together. */
export const extraTotal = (id: PlanId, region: Region, count: number) => {
  const { extra, extraFloor } = PRICE[region][id];
  if (id === "free" || id === "creator") {
    return count * Math.max(extraFloor, extra - EXTRA_STEP[region] * Math.floor(count / 2));
  }
  let cents = 0;
  for (let i = 0; i < count; i++) {
    const off = Math.min(EXTRA_PERCENT_MAX, EXTRA_PERCENT * Math.floor(i / EXTRA_BAND));
    cents += Math.round(extra * (100 - off));
  }
  return cents / 100;
};

/** Cents show only when there are any: R$ 80, R$ 63,20. */
export const money = (n: number, region: Region) => {
  const cents = { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 };
  return region === "BR" ? `R$ ${n.toLocaleString("pt-BR", cents)}` : `$${n.toLocaleString("en-US", cents)}`;
};

/** Monthly total, or null for the on-demand plan. */
export const monthly = (id: PlanId, region: Region) => {
  const { videos } = PLAN[id];
  return videos === null ? null : videos * PRICE[region][id].perVideo;
};
