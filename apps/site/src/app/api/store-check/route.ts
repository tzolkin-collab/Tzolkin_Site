import type { StoreCheck } from "@/lib/store";
import { publicUrl, readPage, TIMEOUT, WHOLE_PAGE } from "@/lib/store-fetch";
import { containers, readTracking, type Tracking } from "@/lib/store-tracking";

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

/** The page's own tags, plus the ones its Tag Manager containers load. */
async function tracking(html: string): Promise<Tracking> {
  const found = readTracking(html);
  if (found.meta && found.tiktok) return found;
  const inside = await Promise.all(
    containers(html).map(async (id) => {
      try {
        const res = await fetch(`https://www.googletagmanager.com/gtm.js?id=${id}`, { signal: AbortSignal.timeout(TIMEOUT) });
        return res.ok ? readTracking(await res.text()) : null;
      } catch {
        return null;
      }
    }),
  );
  return { meta: found.meta || inside.some((t) => t?.meta), google: found.google, tiktok: found.tiktok || inside.some((t) => t?.tiktok) };
}

const text = (s: string) => s.replace(/&amp;/g, "&").replace(/&#0?39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim().slice(0, 90);

/** The name the store gives itself (og:site_name), which is the brand far more often than the page title is. */
function siteName(html: string, title: string, host: string): string {
  const tag = /<meta[^>]+(?:property|name)=["'](?:og:site_name|application-name)["'][^>]*>/i.exec(html)?.[0];
  const stated = text((tag && /content=["']([^"']+)["']/i.exec(tag)?.[1]) || "").slice(0, 40);
  if (stated) return stated;
  // Otherwise the part of the title that matches the address ("Acme | Shoes for running" at acme.com), or a title short enough to be a name.
  const parts = title.split(/\s+[|–—·-]\s+|:\s+/).map((p) => p.trim()).filter(Boolean);
  const plain = (v: string) => v.toLowerCase().replace(/[^a-z0-9]/g, "");
  const word = plain(host.split(".")[0]);
  const match = parts.find((p) => plain(p).length >= 3 && (word.includes(plain(p)) || plain(p).includes(word)));
  return match ?? (parts.length === 1 && parts[0].length <= 30 ? parts[0] : "");
}

const NOT_A_PAGE = /cart|carrinho|sacola|login|entrar|conta|account|search|busca|checkout|wish|sign|cadastr|polic|politic|termos|terms|track|rastre|pedido|order|contato|contact|faq|ajuda|help/i;

/** Two links from the store's own menu that lead to other pages of the same site. */
function menuPages(html: string, home: URL): { label: string; url: string }[] {
  const found: { label: string; url: string }[] = [];
  for (const scope of [/<header\b[\s\S]*?<\/header>/i.exec(html)?.[0], /<nav\b[\s\S]*?<\/nav>/i.exec(html)?.[0], html]) {
    if (!scope) continue;
    for (const m of scope.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
      const label = text(m[2].replace(/<[^>]+>/g, " "));
      let url: URL;
      try {
        url = new URL(m[1].replace(/&amp;/g, "&"), home);
      } catch {
        continue;
      }
      if (url.protocol !== "https:" || url.hostname !== home.hostname || url.pathname === "/" || url.pathname === home.pathname) continue;
      if (label.length < 2 || label.length > 22 || NOT_A_PAGE.test(url.pathname) || NOT_A_PAGE.test(label)) continue;
      if (found.some((f) => f.url === url.href || f.label.toLowerCase() === label.toLowerCase())) continue;
      found.push({ label, url: url.href });
      if (found.length === 2) return found;
    }
    if (found.length > 0) return found;
  }
  return found;
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { url?: unknown } | null;
  const raw = typeof body?.url === "string" ? body.url.trim().slice(0, 300) : "";
  const start = raw ? await publicUrl(raw) : null;
  if (!start) return Response.json({ error: "invalid" }, { status: 400 });

  const page = await readPage(start, WHOLE_PAGE);
  if (!page) return Response.json({ error: "unreachable" }, { status: 422 });

  const { html, url } = page;
  const platform = PLATFORMS.find(([, sign]) => sign.test(html))?.[0] ?? null;
  const host = url.hostname.replace(/^www\./, "");
  const title = text(/<title[^>]*>([^<]{1,200})/i.exec(html)?.[1] ?? "");
  const [products, tags] = await Promise.all([platform === "Shopify" ? shopifyProducts(url) : null, tracking(html)]);
  const check: StoreCheck = {
    host,
    url: url.href,
    name: siteName(html, title, host),
    pages: menuPages(html, url),
    title,
    platform,
    products,
    ...tags,
  };
  return Response.json(check);
}
