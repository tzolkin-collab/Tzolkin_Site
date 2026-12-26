import { countryFromUtm, flagsToCodes } from "./country";

/**
 * One place for funnel events. Every event goes to `window.dataLayer`; Google Analytics and the
 * Meta pixel receive it only when their script was loaded (see components/analytics/Analytics.tsx).
 * Never pass personal data (e-mail, brand name, free text) as a property.
 */
export type TrackEvent = "cta_click" | "lead_form_view" | "lead_form_start" | "lead_step" | "lead_submit" | "lead_submit_fallback" | "lead_submit_error" | "booking_click" | "store_check";

type Props = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function track(event: TrackEvent, data: Props = {}) {
  if (typeof window === "undefined") return;
  rememberSource(); // A form can report before <Analytics> has read the address.
  const country = readCountry();
  const props: Props = country ? { ...data, campaign_country: country } : data;
  (window.dataLayer ??= []).push({ event, ...props });
  window.gtag?.("event", event === "lead_submit" ? "generate_lead" : event, props);
  if (event === "lead_submit") window.fbq?.("track", "Lead", props);
  else window.fbq?.("trackCustom", event, props);
}

const SOURCE = "tz-source";
const COUNTRY = "tz-country";

/** Remembers, for this tab, which network or campaign brought the visit: ?utm_source=instagram, or the short ?de=instagram. The country of the campaign (see lib/country.ts) is kept apart. */
export function rememberSource() {
  const q = new URLSearchParams(window.location.search);
  const country = countryFromUtm(q);
  const value = flagsToCodes([q.get("utm_source") ?? q.get("de"), q.get("utm_medium"), q.get("utm_campaign")].filter(Boolean).join(" / ")).slice(0, 120);
  try {
    if (value) sessionStorage.setItem(SOURCE, value);
    if (country) sessionStorage.setItem(COUNTRY, country);
  } catch {
    // Without storage the lead simply arrives with no origin.
  }
}

const read = (key: string) => {
  try {
    return sessionStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
};
export const readSource = () => read(SOURCE);
/** The two letters of the campaign's country, or empty. */
export const readCountry = () => read(COUNTRY);
