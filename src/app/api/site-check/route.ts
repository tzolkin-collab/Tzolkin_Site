import { checkSite } from '@/server/checks/site-check';

export const runtime = 'nodejs';
const reply = (status: number, body: object) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

// Limite simples por IP: melhor esforço (cada instância tem o seu contador), só para a rota não virar buscador de sites.
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 8;
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin || origin !== new URL(request.url).origin) return reply(403, { message: 'Origem não permitida.' });
  const ip = request.headers.get('cf-connecting-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  if (limited(ip)) return reply(429, { message: 'Muitas verificações. Aguarde um minuto.' });
  let url = '';
  try {
    const body = (await request.json()) as { url?: unknown };
    url = typeof body.url === 'string' ? body.url : '';
  } catch {
    return reply(400, { message: 'Envie o endereço em JSON.' });
  }
  return reply(200, await checkSite(url, origin));
}
