import { publicUrl, readPage, WHOLE_PAGE } from "@/lib/store-fetch";
import { tourScript } from "@/lib/store-tour";

export const runtime = "nodejs";

/**
 * The store's home page, served by us so the request form can show it inside a frame
 * (stores forbid being framed directly). The page gets no origin of its own: its scripts run, but cannot reach our site or leave the frame.
 */
const headers = (scripts: "all" | "none" | { nonce: string }) => ({
  "content-type": "text/html; charset=utf-8",
  // `sandbox` gives the page an opaque origin, away from our cookies and storage, even if someone opens this address directly.
  // With a nonce, only the script we add ourselves runs: the page's own stay off.
  "content-security-policy": `sandbox${scripts === "none" ? "" : " allow-scripts"}; ${typeof scripts === "object" ? `script-src 'nonce-${scripts.nonce}'; ` : ""}frame-ancestors 'self'`,
  "cache-control": "no-store",
  "referrer-policy": "no-referrer",
  "x-robots-tag": "noindex",
  "x-content-type-options": "nosniff",
});

/**
 * Sites built on these frameworks arrive fully drawn from the server, and their scripts take the page down
 * when they wake up at an address that is not theirs. They are shown as delivered, with scripts off.
 * Classic stores (Shopify and the like) need their scripts to fill in banners and images, so those keep them.
 */
const DRAWN_ON_SERVER = /\/_next\/static|__NEXT_DATA__|\/_nuxt\/|__NUXT__|__remixContext|___gatsby|data-sveltekit|\/_astro\//;

/** The preview scrolls by itself, so its bar stays out of sight. */
const NO_BAR = "html{scrollbar-width:none}";
/** Blocks that a page hides until its script fades them in. With scripts off nothing would, and the preview would scroll through blank space. */
const REVEAL = '[style*="opacity:0;"],[style*="opacity: 0;"],[style$="opacity:0"],[style$="opacity: 0"],[data-aos]{opacity:1!important;transform:none!important}';

const EMPTY = "<!doctype html><title></title>";

export async function GET(request: Request) {
  // Only as a frame of our own pages: opened in a tab, someone else's page would sit under our address.
  if (request.headers.get("sec-fetch-dest") !== "iframe" || request.headers.get("sec-fetch-site") !== "same-origin") return new Response(null, { status: 403 });

  const params = new URL(request.url).searchParams;
  const raw = params.get("url")?.trim().slice(0, 300) ?? "";
  const start = raw ? await publicUrl(raw) : null;
  const page = start && (await readPage(start, WHOLE_PAGE));
  if (!page) return new Response(EMPTY, { headers: headers("none") });

  const base = `<base href="${page.url.href.replace(/"/g, "%22")}">`;
  // Without the store's own policy tags (they name its origin, not ours) and with addresses resolved against the store.
  const html = page.html.replace(/<meta[^>]+http-equiv=["']?content-security-policy["']?[^>]*>/gi, "").replace(/<base\b[^>]*>/gi, "");
  const at = /<head[^>]*>/i.exec(html);
  const own = !DRAWN_ON_SERVER.test(html);
  const tour = params.has("tour");
  const nonce = crypto.randomUUID();
  const extra = `${base}<style>${NO_BAR}${own ? "" : REVEAL}</style>` + (tour ? tourScript(Number(params.get("zoom")), params.get("lang"), nonce) : "");
  const body = at ? html.slice(0, at.index + at[0].length) + extra + html.slice(at.index + at[0].length) : extra + html;
  return new Response(body, { headers: headers(own ? "all" : tour ? { nonce } : "none") });
}
