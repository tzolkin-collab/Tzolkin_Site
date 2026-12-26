/** Which ad and analytics tags a store runs, read from its page and from its Tag Manager containers. No imports, so the tests load it alone. */

export interface Tracking {
  meta: boolean;
  google: boolean;
  tiktok: boolean;
}

/** Shopify names its Meta pixel in a list of settings, with the quotes escaped: \"pixel_type\":\"facebook_pixel\". */
const META = /connect\.facebook\.net|\bfbq\(|facebook-pixel|facebook_pixel/i;
const TIKTOK = /analytics\.tiktok\.com|\bttq\.(?:load|track|page)/i;
/** The last one is a Google Analytics 4 id in quotes, the way frameworks hand it to their own loader. */
const GOOGLE = /googletagmanager\.com|google-analytics\.com|\bgtag\(|["']G-[A-Z0-9]{8,12}\\?["']/;

export function readTracking(html: string): Tracking {
  return { meta: META.test(html), google: GOOGLE.test(html), tiktok: TIKTOK.test(html) };
}

/** The page's Tag Manager containers. Many stores keep their pixels in there, out of the page itself. */
export function containers(html: string): string[] {
  return [...new Set(html.match(/\bGTM-[A-Z0-9]{4,10}\b/g) ?? [])].slice(0, 3);
}
