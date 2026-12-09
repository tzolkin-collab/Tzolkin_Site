import { lookupHost } from './dns';

export type SiteDiagnosis = 'ok' | 'invalid' | 'not_found' | 'unreachable' | 'blocked' | 'http_error';

export type SiteSpeed = {
  ttfbMs: number;
  downloadMs: number;
  htmlKb: number;
  compressed: boolean;
  redirects: number;
  https: boolean;
  scripts: number;
  styles: number;
  images: number;
  blockingScripts: number;
  hasViewport: boolean;
};

export type SiteCheck = {
  diagnosis: SiteDiagnosis;
  message: string;
  url?: string;
  host?: string;
  title?: string;
  embeddable?: boolean;
  speed?: SiteSpeed;
};

const BLOCKED_SUFFIX = /\.(local|localhost|internal|lan|home|corp|intranet|test|invalid|example)$/i;
const MAX_BYTES = 1_500_000;
const UA = 'Mozilla/5.0 (compatible; TzolkinSiteCheck/1.0; +https://tzolkin.com.br)';
const BOT_WALL = /just a moment|cf-chl|attention required|captcha|access denied|enable javascript and cookies|request unsuccessful/i;

/** Aceita "empresa.com.br" ou "https://empresa.com.br/x"; recusa IP, porta estranha, usuário na URL e nomes internos. */
export function normalizeSiteUrl(input: string): URL | null {
  let raw = input.trim();
  if (!raw || raw.length > 300 || /\s/.test(raw)) return null;
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(raw)) raw = `https://${raw}`;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
  if (url.username || url.password) return null;
  if (url.port && url.port !== '80' && url.port !== '443') return null;
  const host = url.hostname.toLowerCase();
  if (!/^[a-z0-9.-]+$/.test(host) || !/\.([a-z]{2,}|xn--[a-z0-9]+)$/.test(host) || BLOCKED_SUFFIX.test(host)) return null;
  return url;
}

function embeddableFrom(headers: Headers, ownOrigin: string): boolean {
  const xfo = headers.get('x-frame-options')?.toLowerCase().trim();
  if (xfo === 'deny' || xfo === 'sameorigin') return false;
  const csp = headers.get('content-security-policy');
  const fa = csp?.split(';').map((d) => d.trim()).find((d) => d.toLowerCase().startsWith('frame-ancestors'));
  if (fa) {
    const sources = fa.split(/\s+/).slice(1);
    return sources.includes('*') || sources.includes(ownOrigin);
  }
  return true;
}

function parseHtml(html: string) {
  const title = html.match(/<title[^>]*>([^<]{1,200})/i)?.[1]?.replace(/\s+/g, ' ').trim();
  const head = html.match(/<head[\s\S]*?<\/head>/i)?.[0] ?? '';
  const blockingScripts = (head.match(/<script\b[^>]*\bsrc=[^>]*>/gi) ?? []).filter((s) => !/\b(async|defer)\b|type=["']?module/i.test(s)).length;
  return {
    title,
    scripts: (html.match(/<script\b/gi) ?? []).length,
    styles: (html.match(/<link\b[^>]*rel=["']?stylesheet/gi) ?? []).length,
    images: (html.match(/<img\b/gi) ?? []).length,
    blockingScripts,
    hasViewport: /<meta[^>]+name=["']viewport["']/i.test(html),
    // Tela de desafio é curta; página real que só cita "captcha" em algum lugar não conta.
    wall: html.length < 20000 && BOT_WALL.test(html),
  };
}

async function readCapped(res: Response): Promise<string> {
  if (!res.body) return '';
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (total < MAX_BYTES) {
    const { done, value } = await reader.read();
    if (done || !value) break;
    chunks.push(value);
    total += value.length;
  }
  void reader.cancel().catch(() => {});
  const all = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) {
    all.set(c, off);
    off += c.length;
  }
  return new TextDecoder('utf-8', { fatal: false }).decode(all);
}

async function attempt(start: URL, ownOrigin: string): Promise<SiteCheck> {
  let url = start;
  let redirects = 0;
  for (;;) {
    const host = url.hostname.toLowerCase();
    // Cada salto de redirecionamento é conferido de novo: o nome precisa existir e não pode apontar para rede interna.
    let lookup = null;
    try {
      lookup = await lookupHost(host);
    } catch {
      /* DNS fora do ar: segue para o fetch, que dirá se o site abre */
    }
    if (lookup && (!lookup.exists || lookup.privateOnly)) {
      return { diagnosis: 'not_found', host, message: 'Não encontramos um site nesse endereço. Confira se digitou certo.' };
    }
    const t0 = performance.now();
    let res: Response;
    try {
      res = await fetch(url, {
        redirect: 'manual',
        signal: AbortSignal.timeout(8000),
        headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml', 'accept-language': 'pt-BR,pt;q=0.9' },
      });
    } catch {
      return { diagnosis: 'unreachable', host, message: 'O endereço existe, mas o site não respondeu agora.' };
    }
    const ttfbMs = Math.round(performance.now() - t0);

    const location = res.headers.get('location');
    if (res.status >= 300 && res.status < 400 && location) {
      void res.body?.cancel().catch(() => {});
      if (++redirects > 5) return { diagnosis: 'unreachable', host, message: 'O site redireciona em círculo e não abriu.' };
      let next: URL | null = null;
      try {
        next = normalizeSiteUrl(new URL(location, url).toString());
      } catch {
        /* endereço de destino inválido */
      }
      if (!next) return { diagnosis: 'unreachable', host, message: 'O site redirecionou para um endereço que não conseguimos verificar.' };
      url = next;
      continue;
    }

    const t1 = performance.now();
    const contentType = res.headers.get('content-type') ?? '';
    const body = /html|xml|text/i.test(contentType) ? await readCapped(res) : '';
    void res.body?.cancel().catch(() => {});
    const downloadMs = Math.round(performance.now() - t1);
    const parsed = parseHtml(body);
    const mitigated = res.headers.has('cf-mitigated') || parsed.wall;

    if (mitigated || [401, 403, 429].includes(res.status) || (res.status === 503 && /cloudflare|sucuri|akamai/i.test(res.headers.get('server') ?? ''))) {
      return { diagnosis: 'blocked', host, url: url.toString(), message: 'O site existe, mas bloqueou a verificação automática. Tudo bem, seguimos sem a prévia.' };
    }
    if (res.status >= 400) {
      return { diagnosis: 'http_error', host, url: url.toString(), message: `O endereço existe, mas a página inicial devolveu erro ${res.status}.` };
    }
    return {
      diagnosis: 'ok',
      message: 'Site encontrado.',
      host,
      url: url.toString(),
      title: parsed.title,
      embeddable: embeddableFrom(res.headers, ownOrigin),
      speed: {
        ttfbMs,
        downloadMs,
        htmlKb: Math.round(new TextEncoder().encode(body).length / 1024),
        compressed: Boolean(res.headers.get('content-encoding')),
        redirects,
        https: url.protocol === 'https:',
        scripts: parsed.scripts,
        styles: parsed.styles,
        images: parsed.images,
        blockingScripts: parsed.blockingScripts,
        hasViewport: parsed.hasViewport,
      },
    };
  }
}

export async function checkSite(input: string, ownOrigin: string): Promise<SiteCheck> {
  const url = normalizeSiteUrl(input);
  if (!url) return { diagnosis: 'invalid', message: 'Esse endereço não parece um site. Exemplo: suaempresa.com.br' };
  const first = await attempt(url, ownOrigin);
  // Sem "https://" digitado e o https falhou: tenta http antes de desistir.
  if (first.diagnosis === 'unreachable' && !/^https?:\/\//i.test(input.trim()) && url.protocol === 'https:') {
    const http = new URL(url);
    http.protocol = 'http:';
    const second = await attempt(http, ownOrigin);
    if (second.diagnosis !== 'unreachable') return second;
  }
  return first;
}
