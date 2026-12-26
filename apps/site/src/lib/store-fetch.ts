/**
 * Reads a visitor's store from our server, for /api/store-check and /api/store-preview.
 * Server only. Every address is checked before it is fetched: these endpoints must never reach inside our own network.
 */

import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

/** Stores put a lot of script ahead of their content and tags: a page cut short loses both. */
export const WHOLE_PAGE = 4_000_000;
export const TIMEOUT = 7000;

/** Addresses that are not on the public internet. */
function isPrivate(ip: string): boolean {
  if (ip.includes(":")) {
    const v6 = ip.toLowerCase();
    return v6 === "::1" || v6 === "::" || v6.startsWith("fc") || v6.startsWith("fd") || v6.startsWith("fe80") || v6.startsWith("::ffff:");
  }
  const [a, b] = ip.split(".").map(Number);
  return a === 0 || a === 10 || a === 127 || a >= 224 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127);
}

export async function publicUrl(raw: string): Promise<URL | null> {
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

/** Follows redirects by hand so every hop is checked, and stops reading after `max` bytes. Null when the page cannot be read. */
export async function readPage(start: URL, max = WHOLE_PAGE): Promise<{ url: URL; html: string } | null> {
  try {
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
      while (size < max) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        size += value.length;
      }
      void reader.cancel().catch(() => {});
      return { url, html: Buffer.concat(chunks).toString("utf8") };
    }
    return null;
  } catch {
    return null;
  }
}
