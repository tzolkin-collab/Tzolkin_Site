import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import type { StoreCheck } from "@/lib/store";

export const runtime = "nodejs";

/** Fingerprints left on a store's home page by the platform that runs it. */
const PLATFORMS: [string, RegExp][] = [
  ["Shopify", /cdn\.shopify\.com|myshopify\.com|Shopify\.theme/i],
  ["Nuvemshop", /nuvemshop|tiendanube|mitiendanube/i],
  ["VTEX", /vteximg|vtexassets|vtex\.com/i],
  ["WooCommerce", /woocommerce|wc-ajax/i],
  ["Loja Integrada", /lojaintegrada/i],
  ["Tray", /tray\.com\.br|traycdn|tcdn\.com\.br/i],
  ["Yampi", /yampi/i],
  ["Wix", /wixstatic|parastorage/i],
  ["Magento", /Magento|mage\/cookies/i],
];
const MAX_BYTES = 700_000;
const TIMEOUT = 7000;

/** Addresses that are not on the public internet: this endpoint must never reach inside our own network. */
function isPrivate(ip: string): boolean {
  if (ip.includes(":")) {
    const v6 = ip.toLowerCase();
    return v6 === "::1" || v6 === "::" || v6.startsWith("fc") || v6.startsWith("fd") || v6.startsWith("fe80") || v6.startsWith("::ffff:");
  }
  const [a, b] = ip.split(".").map(Number);
  return a === 0 || a === 10 || a === 127 || a >= 224 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127);
}

async function publicUrl(raw: string): Promise<URL | null> {
  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  if (url.username || url.password || (url.port && url.port !== "80" && url.port !== "443")) return null;
  if (!url.hostname.includes(".") || isIP(url.hostname)) return null;
  try {
    const found = await lookup(url.hostname, { all: true });
    if (found.length === 0 || found.some((f) => isPrivate(f.address))) return null;
  } catch {
    return null;
  }
  return url;
}

/** Follows redirects by hand so every hop is checked, and stops reading after MAX_BYTES. */
async function read(start: URL): Promise<{ url: URL; html: string } | null> {
  let url = start;
  for (let hop = 0; hop < 4; hop++) {
    const res = await fetch(url, {
      redirect: "manual",
      signal: AbortSignal.timeout(TIMEOUT),
      headers: { "user-agent": "Mozilla/5.0 (compatible; store-check/1.0)", accept: "text/html,*/*;q=0.5" },
    });
    if (res.status >= 300 && res.status < 400) {
      const next = await publicUrl(new URL(res.headers.get("location") ?? "", url).href);
      if (!next) return null;
      url = next;
      continue;
    }
    if (!res.ok || !res.body) return null;
    const reader = res.body.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (size < MAX_BYTES) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      size += value.length;
    }
    void reader.cancel().catch(() => {});
    return { url, html: Buffer.concat(chunks).toString("utf8") };
  }
  return null;
}

/** Shopify lists its catalog in public; other platforms do not, so the count stays unknown. */
async function shopifyProducts(url: URL): Promise<number | null> {
  try {
    const res = await fetch(new URL("/products.json?limit=250", url), { redirect: "error", signal: AbortSignal.timeout(TIMEOUT) });
    if (!res.ok) return null;
    const data = (await res.json()) as { products?: unknown[] };
    return Array.isArray(data.products) ? data.products.length : null;
  } catch {
    return null;
  }
}

const text = (s: string) => s.replace(/&amp;/g, "&").replace(/&#0?39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim().slice(0, 90);

/** The og:image of the page, as an https address. */
function shareImage(html: string, page: URL): string | null {
  const tag = /<meta[^>]+(?:property|name)=["']og:image(?::secure_url)?["'][^>]*>/i.exec(html)?.[0];
  const src = tag && /content=["']([^"']+)["']/i.exec(tag)?.[1];
  if (!src) return null;
  try {
    const url = new URL(src.replace(/&amp;/g, "&"), page);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { url?: unknown } | null;
  const raw = typeof body?.url === "string" ? body.url.trim().slice(0, 300) : "";
  const start = raw ? await publicUrl(raw) : null;
  if (!start) return Response.json({ error: "invalid" }, { status: 400 });

  let page: { url: URL; html: string } | null = null;
  try {
    page = await read(start);
  } catch {
    page = null;
  }
  if (!page) return Response.json({ error: "unreachable" }, { status: 422 });

  const { html, url } = page;
  const platform = PLATFORMS.find(([, sign]) => sign.test(html))?.[0] ?? null;
  const check: StoreCheck = {
    host: url.hostname.replace(/^www\./, ""),
    title: text(/<title[^>]*>([^<]{1,200})/i.exec(html)?.[1] ?? ""),
    image: shareImage(html, url),
    platform,
    products: platform === "Shopify" ? await shopifyProducts(url) : null,
    meta: /connect\.facebook\.net|fbq\(|facebook-pixel/i.test(html),
    google: /googletagmanager\.com|google-analytics\.com|gtag\(/i.test(html),
    tiktok: /analytics\.tiktok\.com|ttq\.load/i.test(html),
  };
  return Response.json(check);
}
