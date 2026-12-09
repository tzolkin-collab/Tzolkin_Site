import { dohQuery } from './dns';

export type EmailDomainStatus = 'ok' | 'domain_missing' | 'no_mail' | 'unknown';

/** O domínio do e-mail recebe e-mails? MX (ou, na falta, endereço A, como manda o padrão). Não prova que a caixa existe. */
export async function checkEmailDomain(domain: string): Promise<EmailDomainStatus> {
  try {
    const mx = await dohQuery(domain, 'MX');
    if (mx.status === 3) return 'domain_missing';
    const hosts = mx.answers.filter((a) => a.type === 15).map((a) => a.data.trim().split(/\s+/)[1] ?? '');
    if (hosts.length > 0) return hosts.every((h) => h === '.' || h === '') ? 'no_mail' : 'ok';
    const a = await dohQuery(domain, 'A');
    return a.answers.some((x) => x.type === 1) ? 'ok' : 'no_mail';
  } catch {
    return 'unknown';
  }
}
