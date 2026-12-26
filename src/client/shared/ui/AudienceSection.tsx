'use client';

import { useState } from 'react';
import Link from 'next/link';
import { RedPlanes } from './RedPlanes';

type Line = { from: 'cliente' | 'atendente' | 'aviso'; text: string };

// Conversas fictícias. O aviso no fim mostra o que chega para a equipe.
const CHATS: Array<{ tab: string; cta: string; href: string; name: string; label: string; lines: Line[] }> = [
  {
    tab: 'Vendo serviço',
    cta: 'Ver como funciona para serviço',
    href: '/crm-com-ia',
    name: 'Assistência técnica',
    label: 'Exemplo de conversa de quem vende serviço',
    lines: [
      { from: 'cliente', text: 'Vocês consertam ar\u2011condicionado? O meu parou de gelar.' },
      { from: 'atendente', text: 'Consertamos sim. É split ou de janela? E em qual bairro?' },
      { from: 'cliente', text: 'Split, no Centro. Dá para ser esta semana?' },
      { from: 'atendente', text: 'Vou passar para o Rafael marcar a visita com você.' },
      { from: 'aviso', text: 'Pedido no CRM. Rafael avisado.' },
    ],
  },
  {
    tab: 'Vendo produto',
    cta: 'Quero o Atendente na minha loja',
    href: '/forms?aplicacao=agentes-ia&suite=atendente&vende=produto',
    name: 'Loja de roupas',
    label: 'Exemplo de conversa de quem vende produto',
    lines: [
      { from: 'cliente', text: 'Se o vestido não servir, posso trocar?' },
      { from: 'atendente', text: 'Pode, em até 7 dias e com a etiqueta. Quer ajuda com o tamanho?' },
      { from: 'cliente', text: 'Quero. Posso falar com alguém da loja?' },
      { from: 'atendente', text: 'Claro. A Bia já vai te responder por aqui.' },
      { from: 'aviso', text: 'Bia avisada para continuar.' },
    ],
  },
];

const BUBBLE: Record<Line['from'], string> = {
  cliente: 'max-w-[86%] self-start rounded-xl rounded-tl-sm bg-white px-3.5 py-2.5',
  atendente: 'max-w-[86%] self-end rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3.5 py-2.5',
  aviso: 'self-center rounded-lg bg-[#171717] px-3.5 py-2 text-center text-sm font-semibold text-white',
};

const CTA =
  'inline-flex h-14 items-center rounded-full px-7 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#c90000]';

/** Os dois públicos do site: a mesma dor (mensagem sem resposta), com um caminho para cada um. */
export function AudienceSection() {
  const [sel, setSel] = useState(0);
  return (
    <section id="para-quem" aria-labelledby="para-quem-title" className="relative overflow-hidden bg-[#c90000] text-white">
      <RedPlanes />
      <div className="relative mx-auto grid max-w-[1616px] grid-cols-[minmax(0,1fr)] gap-6 px-6 pb-10 pt-11 sm:gap-12 sm:py-16 md:px-12 lg:h-[720px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10 lg:py-0">
        <div className="lg:pt-24">
          <h2 id="para-quem-title" className="text-4xl font-extrabold leading-[1] tracking-[-0.045em] sm:text-6xl xl:text-[5.25rem] xl:leading-[0.96]">
            Você vende serviço ou produto?
          </h2>
          <p className="mt-4 max-w-md text-lg sm:mt-7 leading-relaxed md:text-xl">
            Nos dois casos, a venda começa na conversa. A gente cuida para nenhuma ficar sem resposta.
          </p>
          <div className="mt-9 hidden flex-wrap gap-3 sm:flex">
            <Link href="/crm-com-ia" className={`${CTA} bg-white text-[#a30000] hover:bg-neutral-200`}>Vendo serviço</Link>
            <Link href="/forms?aplicacao=agentes-ia&suite=atendente&vende=produto" className={`${CTA} bg-[#171717] text-white hover:bg-black`}>Vendo produto</Link>
          </div>
          <p className="mt-6 hidden text-sm sm:block">Conversas de exemplo.</p>
        </div>

        {/* Celular: uma conversa por vez, sem moldura de aparelho (o topo já mostra um). As duas ocupam a mesma célula. */}
        <div className="sm:hidden">
          <div className="grid grid-cols-2 rounded-full bg-[#7c0000] p-1" role="group" aria-label="O que você vende">
            {CHATS.map((c, i) => (
              <button
                key={c.tab}
                type="button"
                aria-pressed={i === sel}
                onClick={() => setSel(i)}
                className={`h-11 rounded-full text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${i === sel ? 'bg-white text-[#a30000]' : 'text-white'}`}
              >
                {c.tab}
              </button>
            ))}
          </div>
          <div className="mt-4 grid" aria-live="polite">
            {CHATS.map((c, i) => (
              <div key={c.name} aria-hidden={i !== sel} className={`col-start-1 row-start-1 flex flex-col ${i === sel ? '' : 'invisible'}`}>
                <div role="group" aria-label={c.label} className="flex flex-1 flex-col gap-2 rounded-2xl bg-[#efeae2] p-3.5 text-base leading-snug text-[#171717]">
                  <p className="pb-1 text-sm font-semibold text-[#4a4640]">Exemplo: {c.name.toLowerCase()}</p>
                  {c.lines.map((l) => <p key={l.text} className={BUBBLE[l.from]}>{l.text}</p>)}
                </div>
                <Link href={c.href} className={`${CTA} mt-4 w-full justify-center bg-[#171717] text-white`}>{c.cta}</Link>
              </div>
            ))}
          </div>
        </div>

        {/* No desktop os aparelhos sangram pela borda de baixo. */}
        <div className="hidden items-center gap-6 sm:flex sm:flex-row sm:items-start sm:justify-center lg:justify-end lg:gap-6">
          {CHATS.map((c, i) => (
            <div
              key={c.name}
              role="group"
              aria-label={c.label}
              className={`w-full max-w-[380px] shrink rounded-[46px] bg-[#0c0c0c] p-[10px] shadow-[0_36px_70px_rgba(40,0,0,0.4)] lg:h-[800px] ${i === 0 ? 'lg:mt-20' : 'lg:mt-28 xl:mt-36'}`}
            >
              <div className="flex h-full flex-col overflow-hidden rounded-[37px] bg-[#efeae2] text-[#171717]">
                <p className="bg-[#0b4f45] px-5 pb-3.5 pt-9 text-lg font-semibold text-white">{c.name}</p>
                <div className="flex flex-col gap-2.5 px-3.5 py-5 text-base leading-snug xl:text-lg xl:leading-snug">
                  {c.lines.map((l) => <p key={l.text} className={BUBBLE[l.from]}>{l.text}</p>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
