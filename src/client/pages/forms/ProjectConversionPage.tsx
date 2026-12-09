'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, ChevronDown, Loader2, ShieldCheck } from 'lucide-react';
import { readAttribution } from '@/client/shared/utils/attribution';
import { trackEvent } from '@/client/shared/utils/analytics';
import { FREE_MAIL, checkBrWhatsapp, suggestEmailFix } from '@/lib/contact-check';
import { SiteResult, canPreview, type SiteState } from './SitePreview';

const SERVICES = [
  'CRM com IA', 'Agentes de IA (mensagens e voz)', 'E-commerce e Marketplace',
  'Automação fiscal', 'Evoluir um piloto', 'Outro projeto',
] as const;

const APLICACAO: Record<string, (typeof SERVICES)[number]> = {
  'crm-ia': 'CRM com IA',
  'agentes-ia': 'Agentes de IA (mensagens e voz)',
  'ecommerce-marketplace': 'E-commerce e Marketplace',
  fiscal: 'Automação fiscal',
  piloto: 'Evoluir um piloto',
  outro: 'Outro projeto',
};

const SUITES: Record<string, string> = { recorte: 'Recorte', integrada: 'Integrada', completa: 'Completa' };
const USES = ['Interno, para a minha empresa', 'Comercial, para clientes ou para venda'] as const;
const STAGES = ['Só a ideia', 'Tenho um piloto ou protótipo', 'Já opero e quero evoluir'] as const;
const TIMES = ['Manhã (8h às 12h)', 'Tarde (12h às 18h)', 'Noite (18h às 21h)', 'Qualquer horário'] as const;
const SIZES = ['Autônomo ou MEI', 'Até 10 pessoas', 'De 11 a 50 pessoas', 'Mais de 50 pessoas'] as const;
const PERSON_YES = 'Sim, pessoa física';
const PERSON_NO = 'Não, é uma empresa';

// Etapas que a pessoa vê (3) e telas (4): dados, projeto (2 telas), agradecimento.
const STAGE_LABELS = ['Seus dados', 'Seu projeto', 'Pronto'] as const;
const screenToStage = (screen: number) => (screen === 0 ? 0 : screen <= 2 ? 1 : 2);

const field =
  'w-full rounded-none border-0 border-b border-foreground/25 bg-transparent px-0 py-3 text-lg text-foreground placeholder:text-muted-foreground/50 outline-none transition-colors hover:border-foreground/50 focus:border-brand focus:shadow-[0_1px_0_0_var(--brand)] aria-[invalid=true]:border-red-600 aria-[invalid=true]:shadow-[0_1px_0_0_#dc2626]';
const label = 'mb-1 block text-xs font-medium text-muted-foreground';
const hint = 'font-normal text-muted-foreground/70';
const note = 'mt-2 min-h-4 text-xs text-muted-foreground';

const primaryBtn =
  'inline-flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50';
const backBtn =
  'inline-flex h-12 cursor-pointer items-center justify-center gap-2 px-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand';

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const maskPhone = (v: string) => {
  let d = v.replace(/\D/g, '');
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2);
  d = d.slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};

type EmailStatus = 'idle' | 'checking' | 'ok' | 'bad' | 'unknown';

async function checkEmailDomain(value: string): Promise<'ok' | 'bad' | 'unknown'> {
  try {
    const res = await fetch('/api/email-check', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: value }) });
    if (!res.ok) return 'unknown';
    const { status } = (await res.json()) as { status: string };
    return status === 'domain_missing' || status === 'no_mail' ? 'bad' : 'ok';
  } catch {
    return 'unknown';
  }
}

async function requestSiteCheck(url: string) {
  const res = await fetch('/api/site-check', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }) });
  if (!res.ok) throw new Error('site_check_failed');
  return (await res.json()) as Extract<SiteState, { status: 'done' }>['result'];
}

function Choice({ checked, onSelect, name, children }: { checked: boolean; onSelect: () => void; name: string; children: React.ReactNode }) {
  return (
    <label
      className={`inline-flex cursor-pointer items-center rounded-full border px-4 py-2 text-[15px] transition-colors focus-within:ring-2 focus-within:ring-brand/40 ${
        checked ? 'border-foreground bg-foreground text-background' : 'border-foreground/20 text-foreground/80 hover:border-foreground/50'
      }`}
    >
      <input type="radio" name={name} checked={checked} onChange={onSelect} className="sr-only" />
      {children}
    </label>
  );
}

function ProjectForm({ site, onSite, isDesktop }: { site: SiteState; onSite: React.Dispatch<React.SetStateAction<SiteState>>; isDesktop: boolean }) {
  const params = useSearchParams();
  const aplicacao = params.get('aplicacao');
  const initialService =
    (aplicacao && Object.hasOwn(APLICACAO, aplicacao) && APLICACAO[aplicacao]) ||
    (params.get('interesse') === 'consultoria' ? 'Outro projeto' : '');
  const suiteKey = params.get('suite');
  const suite = suiteKey && Object.hasOwn(SUITES, suiteKey) ? SUITES[suiteKey] : '';

  const [screen, setScreen] = useState(0);
  const [fullName, setFullName] = useState('');
  const [person, setPerson] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [emailStatus, setEmailStatus] = useState<EmailStatus>('idle');
  const [emailHint, setEmailHint] = useState('');
  const [service, setService] = useState<string>(initialService);
  const [usage, setUsage] = useState('');
  const [stage, setStage] = useState('');
  const [message, setMessage] = useState('');
  const [size, setSize] = useState('');
  const [website, setWebsite] = useState('');
  const [suggestedSite, setSuggestedSite] = useState('');
  const [instagram, setInstagram] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [errorField, setErrorField] = useState('');
  const [contactTime, setContactTime] = useState('');
  const started = useRef(false);
  const idempotencyKey = useRef<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const typoWarned = useRef('');
  const checkedEmail = useRef('');
  const siteSeq = useRef(0);
  const discovered = useRef('');

  const firstName = fullName.trim().split(/\s+/)[0] ?? '';
  const showPerson = fullName.trim().length >= 2;

  // A cada tela nova o foco vai para o título, para quem usa teclado ou leitor de tela.
  const firstRender = useRef(true);
  useEffect(() => {
    // Na abertura da página o foco não é roubado: só nas trocas de tela.
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    heading.current?.focus();
  }, [screen]);

  // Verifica o site em silêncio assim que a pessoa para de digitar; o resultado vai para a prévia (ao lado no desktop, abaixo no celular).
  useEffect(() => {
    const value = website.trim();
    if (value.length < 4 || !value.includes('.')) {
      // Já está ocioso: devolve o mesmo estado para não redesenhar a página inteira a cada tecla.
      onSite((prev) => (prev.status === 'idle' ? prev : { status: 'idle' }));
      return;
    }
    const seq = ++siteSeq.current;
    const timer = setTimeout(async () => {
      onSite({ status: 'checking' });
      try {
        const result = await requestSiteCheck(value);
        if (seq === siteSeq.current) onSite({ status: 'done', input: value, result });
      } catch {
        if (seq === siteSeq.current) onSite({ status: 'idle' });
      }
    }, 900);
    return () => clearTimeout(timer);
  }, [website, onSite]);

  // Sem site informado e com e-mail da empresa: tenta o domínio do e-mail e oferece como sugestão se existir.
  useEffect(() => {
    if (screen !== 2 || website.trim()) return;
    const domain = email.trim().toLowerCase().split('@')[1];
    if (!domain || FREE_MAIL.has(domain) || discovered.current === domain) return;
    discovered.current = domain;
    requestSiteCheck(domain)
      .then((r) => { if (r.diagnosis === 'ok') setSuggestedSite(domain); })
      .catch(() => {});
  }, [screen, email, website]);

  // Mostra o erro, marca o campo e leva o cursor até ele.
  const fail = (id: string, msg: string) => {
    setError(msg);
    setErrorField(id);
    document.getElementById(id)?.focus();
  };

  const markStarted = () => {
    if (started.current) return;
    started.current = true;
    trackEvent('form_started', { service: service || undefined, suite: suite || undefined });
  };

  const onEmailBlur = async () => {
    const value = email.trim();
    setEmailHint('');
    if (!value || !emailOk(value)) return setEmailStatus('idle');
    const fix = suggestEmailFix(value);
    if (fix) {
      setEmailHint(fix);
      return setEmailStatus('idle');
    }
    checkedEmail.current = value;
    setEmailStatus('checking');
    const status = await checkEmailDomain(value);
    if (checkedEmail.current === value) setEmailStatus(status);
  };

  const next = async () => {
    setError('');
    setErrorField('');
    if (screen === 0) {
      if (fullName.trim().length < 2) return fail('f-name', 'Diga seu nome para a gente saber com quem falar.');
      if (!whatsapp.trim() && !email.trim()) return fail('f-whatsapp', 'Informe um WhatsApp ou um e-mail para retorno.');
      if (whatsapp.trim()) {
        const phone = checkBrWhatsapp(whatsapp);
        if (!phone.ok) return fail('f-whatsapp', phone.reason);
      }
      if (email.trim()) {
        const value = email.trim();
        if (!emailOk(value)) return fail('f-email', 'Confira o e-mail: ele parece incompleto.');
        const fix = suggestEmailFix(value);
        // Avisa uma vez; se a pessoa insistir no mesmo endereço, vale o que ela digitou.
        if (fix && typoWarned.current !== value) {
          typoWarned.current = value;
          setEmailHint(fix);
          return fail('f-email', `Esse e-mail parece ter um erro de digitação. Você quis dizer ${fix}?`);
        }
        let status: EmailStatus = emailStatus;
        if (status === 'idle' || status === 'checking') {
          checkedEmail.current = value;
          setEmailStatus('checking');
          status = await checkEmailDomain(value);
          setEmailStatus(status);
        }
        if (status === 'bad') return fail('f-email', 'Esse domínio de e-mail não recebe mensagens. Confira o que vem depois do @.');
      }
    }
    if (screen === 1 && !service) return setError('Escolha a aplicação mais próxima do que você precisa.');
    setScreen((s) => s + 1);
  };

  const submit = async () => {
    if (submitting) return;
    if (!message.trim()) return fail('f-message', 'Conte em uma ou duas frases o que você quer construir ou melhorar.');
    setSubmitting(true);
    setError('');
    setErrorField('');
    const tags = [
      suite && `[Suíte: ${suite}]`,
      person && `[Perfil: ${person === PERSON_YES ? 'Pessoa física' : 'Empresa'}]`,
      usage && `[Uso: ${usage.split(',')[0]}]`,
      stage && `[Estágio: ${stage}]`,
      contactTime && `[Melhor horário: ${contactTime}]`,
    ].filter(Boolean);
    const body = {
      fullName: fullName.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      companyName: companyName.trim(),
      companySize: size,
      website: website.trim(),
      instagram: instagram.trim(),
      service,
      message: `${tags.length ? `${tags.join(' ')} ` : ''}${message.trim()}`,
      attribution: readAttribution(),
    };
    try {
      idempotencyKey.current ??= crypto.randomUUID();
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': idempotencyKey.current },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error('lead_failed');
      trackEvent('lead', { service, suite: suite || undefined });
      setScreen(3);
    } catch {
      // Dados mudaram depois da falha? Nova chave, para não reaproveitar a resposta de outra tentativa.
      idempotencyKey.current = null;
      setError('Não foi possível enviar agora. Seus dados continuam aqui; tente de novo.');
    } finally {
      setSubmitting(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (screen === 2) void submit();
    else if (screen < 2) void next();
  };

  const active = screenToStage(screen);
  const phoneValid = whatsapp.trim() !== '' && checkBrWhatsapp(whatsapp).ok;
  const siteOk = canPreview(site);

  return (
    <div className="w-full" onFocusCapture={markStarted}>
      <ol className="mb-12 flex gap-3" aria-label="Etapas do formulário">
        {STAGE_LABELS.map((l, i) => (
          <li key={l} className="flex-1" aria-current={i === active ? 'step' : undefined}>
            <span className={`block h-1.5 rounded-full transition-colors ${i <= active ? 'bg-brand' : 'bg-foreground/15'}`} />
            <span className={`mt-2.5 block text-sm font-medium ${i === active ? 'text-foreground' : 'text-muted-foreground'}`}>
              <span className="tabular-nums">{i + 1}.</span> {l}
            </span>
          </li>
        ))}
      </ol>

      {screen === 3 ? (
        <div role="status">
          <h1 ref={heading} tabIndex={-1} className="text-3xl font-semibold tracking-tight text-foreground outline-none md:text-[2.5rem] md:leading-[1.1]">
            Recebemos o seu projeto.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {firstName}, nossa equipe vai entrar em contato
            {contactTime && contactTime !== 'Qualquer horário' ? `, de preferência pela ${contactTime.split(' ')[0].toLowerCase()}` : ''}
            {whatsapp.trim() && email.trim() ? ', por WhatsApp ou e-mail' : whatsapp.trim() ? ', pelo WhatsApp que você informou' : ', pelo e-mail que você informou'}.
          </p>
          <div className="mt-8 flex gap-3 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-foreground/60" aria-hidden="true" />
            <p>
              Usamos seus dados só para responder sobre o projeto. Para falar sobre eles, escreva para{' '}
              <a href="mailto:contato@tzolkin.com.br" className="font-medium text-foreground underline underline-offset-2 hover:text-brand">contato@tzolkin.com.br</a>.
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} onChange={markStarted} noValidate>
          {screen === 0 && (
            <div className="space-y-8">
              <div>
                <h1 ref={heading} tabIndex={-1} className="text-3xl font-semibold tracking-tight text-foreground outline-none md:text-[2.5rem] md:leading-[1.1]">Vamos começar por você.</h1>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">É só para saber com quem a equipe vai falar.</p>
              </div>
              {suite && <p className="text-sm font-medium text-brand">Suíte de interesse: {suite}</p>}
              <div>
                <label htmlFor="f-name" className={label}>Seu nome</label>
                <input id="f-name" type="text" autoComplete="name" aria-invalid={errorField === 'f-name'} value={fullName} onChange={(e) => { setFullName(e.target.value); setErrorField(''); }} className={field} />
              </div>

              {/* A pergunta só aparece depois do nome, já com ele dentro. */}
              <div className={`grid transition-[grid-template-rows,margin] duration-300 motion-reduce:transition-none ${showPerson ? 'grid-rows-[1fr]' : '-mt-8 grid-rows-[0fr]'}`} aria-hidden={!showPerson}>
                <fieldset className="min-h-0 overflow-hidden" disabled={!showPerson}>
                  <legend className={`${label} mb-3`}>{firstName ? `${firstName}, você é pessoa física?` : 'Você é pessoa física?'}</legend>
                  <div className="flex flex-wrap gap-2 pb-1">
                    <Choice name="person" checked={person === PERSON_YES} onSelect={() => { setPerson(PERSON_YES); setCompanyName(''); }}>{PERSON_YES}</Choice>
                    <Choice name="person" checked={person === PERSON_NO} onSelect={() => { setPerson(PERSON_NO); setTimeout(() => document.getElementById('f-company')?.focus(), 350); }}>{PERSON_NO}</Choice>
                  </div>
                </fieldset>
              </div>

              {/* Só abre quando a resposta é "Não, é uma empresa". */}
              <div className={`grid transition-[grid-template-rows,margin] duration-300 motion-reduce:transition-none ${person === PERSON_NO ? 'grid-rows-[1fr]' : '-mt-8 grid-rows-[0fr]'}`} aria-hidden={person !== PERSON_NO}>
                <div className="min-h-0 overflow-hidden">
                  <label htmlFor="f-company" className={label}>Nome da empresa</label>
                  <input id="f-company" type="text" autoComplete="organization" tabIndex={person === PERSON_NO ? 0 : -1} value={companyName} onChange={(e) => setCompanyName(e.target.value)} className={field} />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6">
                <div>
                  <label htmlFor="f-whatsapp" className={label}>WhatsApp</label>
                  <input id="f-whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="(31) 99999-9999" aria-invalid={errorField === 'f-whatsapp'} value={whatsapp} onChange={(e) => { setWhatsapp(maskPhone(e.target.value)); setErrorField(''); }} className={field} />
                  <p className={note} aria-live="polite">{phoneValid ? 'Celular válido.' : ''}</p>
                </div>
                <div>
                  <label htmlFor="f-email" className={label}>E-mail</label>
                  <input
                    id="f-email"
                    type="email"
                    autoComplete="email"
                    placeholder="voce@empresa.com"
                    aria-invalid={errorField === 'f-email'}
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setEmailStatus('idle'); setEmailHint(''); setErrorField(''); }}
                    onBlur={() => void onEmailBlur()}
                    className={field}
                  />
                  <p className={note} aria-live="polite">
                    {emailHint ? (
                      <button type="button" onClick={() => { setEmail(emailHint); setEmailHint(''); setEmailStatus('idle'); setError(''); setErrorField(''); }} className="text-left font-medium text-foreground underline underline-offset-2">
                        Você quis dizer {emailHint}?
                      </button>
                    ) : emailStatus === 'checking' ? 'Verificando o e-mail...' : emailStatus === 'ok' ? 'O domínio recebe e-mails.' : emailStatus === 'bad' ? <span className="text-red-600 dark:text-red-400">Esse domínio não recebe e-mails.</span> : ''}
                  </p>
                </div>
              </div>
              <p className="-mt-6 text-sm text-muted-foreground">Preencha pelo menos um dos dois.</p>
            </div>
          )}

          {screen === 1 && (
            <div className="space-y-9">
              <div>
                <h1 ref={heading} tabIndex={-1} className="text-3xl font-semibold tracking-tight text-foreground outline-none md:text-[2.5rem] md:leading-[1.1]">O que você precisa?</h1>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">Escolha a opção mais próxima. O escopo final a gente define em conversa.</p>
              </div>
              <fieldset>
                <legend className={`${label} mb-3`}>Aplicação</legend>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map((s) => (
                    <Choice key={s} name="service" checked={service === s} onSelect={() => setService(s)}>{s}</Choice>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className={`${label} mb-3`}>O projeto é para uso interno ou comercial? <span className={hint}>(opcional)</span></legend>
                <div className="flex flex-wrap gap-2">
                  {USES.map((u) => (
                    <Choice key={u} name="usage" checked={usage === u} onSelect={() => setUsage(u)}>{u}</Choice>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className={`${label} mb-3`}>Em que estágio está? <span className={hint}>(opcional)</span></legend>
                <div className="flex flex-wrap gap-2">
                  {STAGES.map((s) => (
                    <Choice key={s} name="stage" checked={stage === s} onSelect={() => setStage(s)}>{s}</Choice>
                  ))}
                </div>
              </fieldset>
            </div>
          )}

          {screen === 2 && (
            <div className="space-y-8">
              <div>
                <h1 ref={heading} tabIndex={-1} className="text-3xl font-semibold tracking-tight text-foreground outline-none md:text-[2.5rem] md:leading-[1.1]">Conte um pouco mais.</h1>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">Quanto mais claro, mais certeira a primeira resposta.</p>
              </div>
              <div>
                <label htmlFor="f-message" className={label}>O que você quer construir ou melhorar?</label>
                <textarea id="f-message" rows={3} placeholder="Ex.: quero atender meus clientes pelo WhatsApp sem perder nenhum contato" maxLength={4000} aria-invalid={errorField === 'f-message'} value={message} onChange={(e) => { setMessage(e.target.value); setErrorField(''); }} className={`${field} resize-none leading-relaxed`} />
              </div>

              <div>
                <label htmlFor="f-site" className={label}>Site da empresa <span className={hint}>(opcional)</span></label>
                <input id="f-site" type="text" inputMode="url" autoComplete="url" placeholder="suaempresa.com.br" value={website} onChange={(e) => setWebsite(e.target.value)} className={field} />
                {suggestedSite && !website.trim() && (
                  <p className="mt-2 text-sm text-muted-foreground">
                    Encontramos {suggestedSite} pelo seu e-mail. É o seu site?{' '}
                    <button type="button" onClick={() => { setWebsite(suggestedSite); setSuggestedSite(''); }} className="font-medium text-foreground underline underline-offset-2">Usar este</button>
                  </p>
                )}
                <div className="mt-3">
                  {isDesktop && siteOk ? (
                    <p role="status" className="text-sm text-muted-foreground">Site encontrado. A prévia está ao lado.</p>
                  ) : (
                    <SiteResult state={site} variant="inline" />
                  )}
                </div>
              </div>

              <fieldset>
                <legend className={`${label} mb-3`}>Melhor horário para falarmos <span className={hint}>(opcional)</span></legend>
                <div className="flex flex-wrap gap-2">
                  {TIMES.map((t) => (
                    <Choice key={t} name="contactTime" checked={contactTime === t} onSelect={() => setContactTime(t)}>{t}</Choice>
                  ))}
                </div>
              </fieldset>

              <details className="group rounded-lg border border-foreground/25 transition-colors hover:border-foreground/50 open:border-foreground/40" open={!!(size || instagram)}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-4 py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="block text-sm font-semibold text-foreground">Mais detalhes</span>
                    <span className="block text-xs text-muted-foreground">Tamanho da empresa e Instagram (opcional)</span>
                  </span>
                  <ChevronDown size={18} className="shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="space-y-8 border-t border-foreground/15 px-4 pb-5 pt-6">
                  <fieldset>
                    <legend className={`${label} mb-3`}>Tamanho da empresa</legend>
                    <div className="flex flex-wrap gap-2">
                      {SIZES.map((s) => (
                        <Choice key={s} name="size" checked={size === s} onSelect={() => setSize(s)}>{s}</Choice>
                      ))}
                    </div>
                  </fieldset>
                  <div>
                    <label htmlFor="f-insta" className={label}>Instagram</label>
                    <input id="f-insta" type="text" placeholder="@suaempresa" value={instagram} onChange={(e) => setInstagram(e.target.value)} className={field} />
                  </div>
                </div>
              </details>
            </div>
          )}

          {error && <p role="alert" className="mt-5 text-sm font-medium text-red-600 dark:text-red-400">{error}</p>}

          <div className="mt-12 flex items-center gap-3">
            {screen > 0 && (
              <button type="button" onClick={() => { setError(''); setErrorField(''); setScreen((s) => s - 1); }} className={backBtn}>
                <ArrowLeft size={16} aria-hidden="true" />
                Voltar
              </button>
            )}
            <button type="submit" disabled={submitting} className={primaryBtn}>
              {screen === 2 ? (
                <>
                  {submitting ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : null}
                  {submitting ? 'Enviando...' : 'Enviar meu projeto'}
                </>
              ) : (
                <>
                  Continuar
                  <ArrowRight size={16} aria-hidden="true" />
                </>
              )}
            </button>
          </div>
          {screen === 2 && (
            <p className="mt-4 text-center text-xs text-muted-foreground">Usamos seus dados só para responder sobre o projeto.</p>
          )}
        </form>
      )}
    </div>
  );
}

/**
 * Formulário partido ao meio: painel escuro da marca à esquerda (só no desktop) e o formulário em etapas à direita.
 * Quando a pessoa informa um site que abre, o painel troca o texto pela prévia do site com os números de velocidade;
 * no celular a mesma prévia aparece abaixo do campo.
 */
export function ProjectConversionPage() {
  const [site, setSite] = useState<SiteState>({ status: 'idle' });
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  const showPanel = isDesktop && canPreview(site);

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-2">
      <aside
        className="relative hidden overflow-hidden lg:block"
        style={{ backgroundImage: 'linear-gradient(160deg, #130a0b 0%, #1d0e0f 60%, #5c1212 100%)' }}
      >
        <div
          aria-hidden={showPanel}
          className={`absolute inset-x-10 bottom-14 max-w-md text-white transition-opacity duration-500 motion-reduce:transition-none ${showPanel ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
        >
          <p className="text-4xl font-semibold leading-tight tracking-tight">Conte o projeto.</p>
          <p className="mt-3 text-base leading-relaxed text-white/70">A equipe responde pelo canal que você escolher.</p>
          <ol className="mt-10 space-y-5 border-t border-white/15 pt-8">
            {['Você conta o que precisa, em poucas telas.', 'A equipe lê e responde por WhatsApp ou e-mail.', 'O escopo final a gente define em conversa.'].map((t, i) => (
              <li key={t} className="flex gap-4 text-[15px] leading-snug text-white/90">
                <span className="tabular-nums text-white/50">{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
        </div>
        {showPanel && (
          <div className="absolute inset-x-10 bottom-10 top-24 overflow-y-auto">
            <div className="mx-auto max-w-[600px]">
              <SiteResult state={site} variant="panel" />
            </div>
          </div>
        )}
      </aside>

      <section className="min-h-0 overflow-y-auto">
        <div className="mx-auto flex min-h-full w-full max-w-[520px] items-center px-6 pb-10 pt-24 md:px-8">
          <Suspense fallback={null}>
            <ProjectForm site={site} onSite={setSite} isDesktop={isDesktop} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
