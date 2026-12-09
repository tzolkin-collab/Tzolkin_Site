// DNS por HTTPS (Cloudflare): só `fetch`, então funciona igual no Node e no Cloudflare Workers, sem chave nem conta.
const DOH = 'https://cloudflare-dns.com/dns-query';

export type DnsAnswer = { type: number; data: string };
export type DnsResult = { status: number; answers: DnsAnswer[] };

export async function dohQuery(name: string, type: 'A' | 'AAAA' | 'MX'): Promise<DnsResult> {
  const res = await fetch(`${DOH}?name=${encodeURIComponent(name)}&type=${type}`, {
    headers: { accept: 'application/dns-json' },
    signal: AbortSignal.timeout(4000),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('doh_failed');
  const json = (await res.json()) as { Status: number; Answer?: DnsAnswer[] };
  return { status: json.Status, answers: json.Answer ?? [] };
}

export function isPrivateIp(ip: string): boolean {
  const v4 = ip.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
  if (v4) {
    const [a, b] = [Number(v4[1]), Number(v4[2])];
    return a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || a >= 224;
  }
  const v6 = ip.toLowerCase();
  return v6 === '::' || v6 === '::1' || /^(fc|fd|fe[89ab])/.test(v6) || v6.startsWith('::ffff:');
}

export type HostLookup = { exists: boolean; privateOnly: boolean };

/** O nome tem endereço de site (A/AAAA)? NXDOMAIN ou sem endereço = não existe como site. */
export async function lookupHost(host: string): Promise<HostLookup> {
  const [a, aaaa] = await Promise.all([dohQuery(host, 'A'), dohQuery(host, 'AAAA')]);
  const ips = [...a.answers, ...aaaa.answers].filter((x) => x.type === 1 || x.type === 28).map((x) => x.data);
  if (a.status === 3 || ips.length === 0) return { exists: false, privateOnly: false };
  return { exists: true, privateOnly: ips.every(isPrivateIp) };
}
