import type { StoreCheck } from "@/lib/store";
import { publicUrl, readPage, TIMEOUT } from "@/lib/store-fetch";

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

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { url?: unknown } | null;
  const raw = typeof body?.url === "string" ? body.url.trim().slice(0, 300) : "";
  const start = raw ? await publicUrl(raw) : null;
  if (!start) return Response.json({ error: "invalid" }, { status: 400 });

  const page = await readPage(start);
  if (!page) return Response.json({ error: "unreachable" }, { status: 422 });

  const { html, url } = page;
  const platform = PLATFORMS.find(([, sign]) => sign.test(html))?.[0] ?? null;
  const check: StoreCheck = {
    host: url.hostname.replace(/^www\./, ""),
    url: url.href,
    title: text(/<title[^>]*>([^<]{1,200})/i.exec(html)?.[1] ?? ""),
    platform,
    products: platform === "Shopify" ? await shopifyProducts(url) : null,
    meta: /connect\.facebook\.net|fbq\(|facebook-pixel/i.test(html),
    google: /googletagmanager\.com|google-analytics\.com|gtag\(/i.test(html),
    tiktok: /analytics\.tiktok\.com|ttq\.load/i.test(html),
  };
  return Response.json(check);
}
