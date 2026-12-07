/**
 * The base plans, as Gustavo drew them in Excalidraw (Dec 2026).
 * Prices are per video, in the currency of the drawing ("$"); the monthly total is videos × price.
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
  perVideo: number;
  includes: readonly Feature[];
}

const STARTER: readonly Feature[] = ["changes", "app", "site", "seo", "tagging", "checkout", "notify"];
const PRO: readonly Feature[] = [...STARTER, "weekend", "social"];

export const PLAN: Record<PlanId, Plan> = {
  free: { videos: null, statics: null, perVideo: 50, includes: ["changes", "app"] },
  starter: { videos: 8, statics: 12, perVideo: 25, includes: STARTER },
  pro: { videos: 16, statics: 31, perVideo: 22, includes: PRO },
  master: { videos: 31, statics: 31, perVideo: 18, includes: [...PRO, "sla", "ads"] },
};

export const PLAN_NAME: Record<PlanChoice, string> = {
  free: "Free", starter: "Starter", pro: "Pro", master: "Master", enterprise: "Enterprise", unsure: "Not sure yet",
};

export const money = (n: number) => `$${n}`;

/** Monthly total, or null for the on-demand plan. */
export const monthly = (p: Plan) => (p.videos === null ? null : p.videos * p.perVideo);
