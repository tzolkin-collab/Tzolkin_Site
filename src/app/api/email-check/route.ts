import { checkEmailDomain } from '@/server/checks/email-check';

export const runtime = 'nodejs';
const reply = (status: number, body: object) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 20;
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin || origin !== new URL(request.url).origin) return reply(403, { message: 'Origem não permitida.' });
  const ip = request.headers.get('cf-connecting-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  if (limited(ip)) return reply(429, { message: 'Muitas verificações. Aguarde um minuto.' });
  let email = '';
  try {
    const body = (await request.json()) as { email?: unknown };
    email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  } catch {
    return reply(400, { message: 'Envie o e-mail em JSON.' });
  }
  const domain = email.split('@')[1] ?? '';
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(domain)) return reply(200, { status: 'domain_missing' });
  return reply(200, { status: await checkEmailDomain(domain) });
}
