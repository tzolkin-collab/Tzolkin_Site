import { publicUrl, readPage } from "@/lib/store-fetch";

export const runtime = "nodejs";

/**
 * The store's home page, served by us so the request form can show it inside a frame
 * (stores forbid being framed directly). The page gets no origin of its own: its scripts run, but cannot reach our site or leave the frame.
 */
const HEADERS = {
  "content-type": "text/html; charset=utf-8",
  // `sandbox` gives the page an opaque origin, away from our cookies and storage, even if someone opens this address directly.
  "content-security-policy": "sandbox allow-scripts; frame-ancestors 'self'",
  "cache-control": "private, max-age=300",
  "referrer-policy": "no-referrer",
  "x-robots-tag": "noindex",
  "x-content-type-options": "nosniff",
};

const EMPTY = "<!doctype html><title></title>";

export async function GET(request: Request) {
  // Only as a frame of our own pages: opened in a tab, someone else's page would sit under our address.
  if (request.headers.get("sec-fetch-dest") !== "iframe" || request.headers.get("sec-fetch-site") !== "same-origin") return new Response(null, { status: 403 });

  const raw = new URL(request.url).searchParams.get("url")?.trim().slice(0, 300) ?? "";
  const start = raw ? await publicUrl(raw) : null;
  const page = start && (await readPage(start));
  if (!page) return new Response(EMPTY, { headers: HEADERS });

  const base = `<base href="${page.url.href.replace(/"/g, "%22")}">`;
  // Without the store's own policy tags (they name its origin, not ours) and with addresses resolved against the store.
  const html = page.html.replace(/<meta[^>]+http-equiv=["']?content-security-policy["']?[^>]*>/gi, "").replace(/<base\b[^>]*>/gi, "");
  const at = /<head[^>]*>/i.exec(html);
  const body = at ? html.slice(0, at.index + at[0].length) + base + html.slice(at.index + at[0].length) : base + html;
  return new Response(body, { headers: HEADERS });
}
