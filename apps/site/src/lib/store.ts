/**
 * What we can tell about a visitor's online store from its home page, and the plan that follows from it.
 * The reading is done by /api/store-check; the rule that turns it into a plan lives here so the form can show why.
 */

import type { PlanId } from "./plans";

export interface StoreCheck {
  host: string;
  /** The page the address ended on, shown back to its owner in the preview. */
  url: string;
  title: string;
  /** The brand's name, when the page states it. */
  name: string;
  /** Up to two other pages from the store's own menu, for the preview to tour. */
  pages: { label: string; url: string }[];
  /** Store platform, when its fingerprints are on the page. */
  platform: string | null;
  /** Products in the catalog, when the platform exposes the count. */
  products: number | null;
  /** Tracking found on the page. */
  meta: boolean;
  google: boolean;
  tiktok: boolean;
}

export type Reason = "spend" | "nostore" | "nopixel" | "catalog";

const BY_SPEND: Record<string, PlanId> = { s1: "starter", s2: "pro", s3: "master", s4: "master" };
/** From this many products on, a store has enough to show that Starter's 10 videos run short. */
const BIG_CATALOG = 50;

/**
 * 🟡 Rule written by Claude, pending Gustavo: the monthly ad spend picks the plan,
 * a large catalog lifts Starter to Pro, and someone without a store starts on Starter (it includes the site and checkout).
 */
export function recommend(spend: string | undefined, hasStore: boolean, check: StoreCheck | null): { plan: PlanId; reasons: Reason[] } {
  let plan: PlanId = (spend && BY_SPEND[spend]) || "starter";
  const reasons: Reason[] = spend ? ["spend"] : [];
  if (!hasStore) return { plan, reasons: [...reasons, "nostore"] };
  if (check?.products && check.products >= BIG_CATALOG && plan === "starter") {
    plan = "pro";
    reasons.push("catalog");
  }
  if (check && !check.meta) reasons.push("nopixel");
  return { plan, reasons };
}
