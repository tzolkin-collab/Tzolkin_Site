// Conferências de contato que rodam no navegador, sem rede.

const COMMON_DOMAINS = [
  'gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com', 'yahoo.com.br', 'icloud.com', 'live.com', 'msn.com',
  'uol.com.br', 'bol.com.br', 'terra.com.br', 'globo.com', 'proton.me', 'protonmail.com', 'hotmail.com.br', 'outlook.com.br',
];
export const FREE_MAIL = new Set(COMMON_DOMAINS);

function distance(a: string, b: string): number {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)] as number[]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return dp[a.length][b.length];
}

/** "ana@gmial.com" -> "ana@gmail.com". Só sugere quando o domínio digitado não é um dos conhecidos e está a 1 ou 2 letras de um. */
export function suggestEmailFix(email: string): string | null {
  const [user, domain] = email.trim().toLowerCase().split('@');
  if (!user || !domain || COMMON_DOMAINS.includes(domain)) return null;
  const fixedTld = domain.replace(/\.(con|cmo|vom|comm|cim|xom)$/, '.com');
  if (fixedTld !== domain) return `${user}@${fixedTld}`;
  let best: { d: string; n: number } | null = null;
  for (const d of COMMON_DOMAINS) {
    const n = distance(domain, d);
    if (n <= 2 && (!best || n < best.n)) best = { d, n };
  }
  return best ? `${user}@${best.d}` : null;
}

const DDD = new Set(
  '11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99'.split(' '),
);

export type PhoneCheck = { ok: true } | { ok: false; reason: string };

/** Celular brasileiro: DDD existente + 9 dígitos começando em 9. WhatsApp não funciona em telefone fixo. */
export function checkBrWhatsapp(value: string): PhoneCheck {
  let d = value.replace(/\D/g, '');
  if ((d.length === 12 || d.length === 13) && d.startsWith('55')) d = d.slice(2);
  if (d.length < 10 || d.length > 11) return { ok: false, reason: 'O WhatsApp precisa ter DDD e número, por exemplo (31) 99999-9999.' };
  if (!DDD.has(d.slice(0, 2))) return { ok: false, reason: `O DDD ${d.slice(0, 2)} não existe. Confira o número.` };
  const number = d.slice(2);
  if (number.length === 8) return { ok: false, reason: 'Esse parece um telefone fixo. Informe um celular com WhatsApp (9 dígitos).' };
  if (number[0] !== '9') return { ok: false, reason: 'Celular começa com 9 depois do DDD. Confira o número.' };
  if (/^(\d)\1+$/.test(number)) return { ok: false, reason: 'Esse número parece inválido. Confira os dígitos.' };
  return { ok: true };
}
