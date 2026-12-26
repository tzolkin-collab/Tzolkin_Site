import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

type Line = { from: 'cliente' | 'atendente'; text: string };

// Conversas fictícias. O fim de cada uma mostra o que chega para a equipe.
const AUDIENCES: Array<{
  slug: string;
  title: string;
  text: string;
  chat: Line[];
  resultTitle: string;
  result: Array<[string, string]>;
  ctaText: string;
  href: string;
}> = [
  {
    slug: 'servico',
    title: 'Vendo serviço',
    text: 'Para quem fecha por orçamento, visita ou reunião.',
    chat: [
      { from: 'cliente', text: 'Boa tarde! Vocês consertam ar‑condicionado? O meu parou de gelar.' },
      { from: 'atendente', text: 'Consertamos sim. É split ou de janela? E em qual bairro?' },
      { from: 'cliente', text: 'Split, no Centro. Dá para ser esta semana?' },
    ],
    resultTitle: 'O que fica no seu CRM',
    result: [
      ['Pedido', 'Conserto de split, no Centro'],
      ['Responsável', 'Rafael'],
      ['Próximo passo', 'Marcar a visita'],
    ],
    ctaText: 'Quero organizar meu atendimento',
    href: '/crm-com-ia',
  },
  {
    slug: 'produto',
    title: 'Vendo produto',
    text: 'Para loja que vende conversando, ou quer vender também pelo próprio site.',
    chat: [
      { from: 'cliente', text: 'Oi! Se o vestido não servir, posso trocar?' },
      { from: 'atendente', text: 'Pode, em até 7 dias e com a etiqueta. Quer ajuda com o tamanho?' },
      { from: 'cliente', text: 'Quero. Posso falar com alguém da loja?' },
    ],
    resultTitle: 'O que chega para a sua equipe',
    result: [
      ['Pedido', 'Ajuda com o tamanho do vestido'],
      ['Quem assume', 'Bia'],
      ['Próximo passo', 'Responder na mesma conversa'],
    ],
    ctaText: 'Quero vender melhor pelo WhatsApp',
    href: '/forms?aplicacao=agentes-ia&suite=atendente&vende=produto',
  },
];

/** Os dois públicos do site: a mesma dor (mensagem sem resposta), com um fim diferente para cada um. */
export function AudienceSection() {
  return (
    <section id="para-quem" aria-labelledby="para-quem-title" className="bg-background pt-16 md:pt-24">
      <div className="mx-auto max-w-[1616px] px-6 md:px-12">
        <SectionHeader wide id="para-quem-title" title="Você vende serviço ou produto?" muted="Nos dois casos, a venda começa na conversa." />
        {/* As linhas são compartilhadas (subgrid) para conversa, resultado e link ficarem na mesma altura. */}
        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-y-16 md:mt-16 md:grid-cols-2 md:grid-rows-[repeat(4,auto)] md:gap-y-0">
          {AUDIENCES.map((a, i) => (
            <article
              key={a.slug}
              className={`grid grid-cols-[minmax(0,1fr)] gap-y-7 md:row-span-4 md:grid-rows-subgrid md:gap-y-8 ${i === 0 ? 'md:pr-10 xl:pr-16' : 'md:border-l md:border-border md:pl-10 xl:pl-16'}`}
            >
              <div>
                <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{a.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-muted-foreground">{a.text}</p>
              </div>

              <div
                role="group"
                aria-label={`Exemplo de conversa: ${a.title.toLowerCase()}`}
                className="flex flex-col gap-3 rounded-2xl bg-[#efeae2] p-5 text-base leading-snug text-[#171717] md:p-7 xl:text-lg xl:leading-snug"
              >
                {a.chat.map((l) => (
                  <p
                    key={l.text}
                    className={`max-w-[84%] rounded-xl px-4 py-3 ${l.from === 'cliente' ? 'self-start rounded-tl-sm bg-white' : 'self-end rounded-tr-sm bg-[#d9fdd3]'}`}
                  >
                    <span className="mb-0.5 block text-sm font-semibold text-[#0b4f45]">{l.from === 'cliente' ? 'Cliente' : 'Atendente com IA'}</span>
                    {l.text}
                  </p>
                ))}
              </div>

              <div>
                <h4 className="font-semibold">{a.resultTitle}</h4>
                <dl className="mt-3 border-t border-border">
                  {a.result.map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4 border-b border-border py-3 leading-snug">
                      <dt className="text-muted-foreground">{k}</dt>
                      <dd className="font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <Link
                href={a.href}
                className="inline-flex min-h-11 items-center gap-2 self-start justify-self-start font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                {a.ctaText}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-10 text-muted-foreground">Conversas de exemplo. Vende os dois? Dá para atender tudo no mesmo lugar.</p>
      </div>
    </section>
  );
}
