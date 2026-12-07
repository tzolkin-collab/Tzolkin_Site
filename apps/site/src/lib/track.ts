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

export function track(event: TrackEvent, props: Props = {}) {
  if (typeof window === "undefined") return;
  (window.dataLayer ??= []).push({ event, ...props });
  window.gtag?.("event", event === "lead_submit" ? "generate_lead" : event, props);
  if (event === "lead_submit") window.fbq?.("track", "Lead", props);
  else window.fbq?.("trackCustom", event, props);
}
