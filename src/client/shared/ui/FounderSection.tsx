import { Plus } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';

const FAQ = [
  {
    q: 'Quanto custa?',
    a: 'O Atendente custa R$ 2.900 + R$ 590 por mês para os 3 primeiros clientes. O Site com CRM começa em R$ 7.900 + R$ 590 por mês. Outros projetos têm valor na proposta.',
  },
  {
    q: 'O código fica comigo?',
    a: 'Sim. No fim do ciclo o repositório fica em nome da sua empresa, com documentação, testes e uma reunião de passagem para a sua equipe ou outra assumir.',
  },
  {
    q: 'Quem paga hospedagem, WhatsApp e IA?',
    a: 'Cada custo aparece separado na proposta. O que fica no contrato com a TZOLKIN e o que você paga direto ao fornecedor, como WhatsApp, modelos de IA e domínio, é combinado por escrito antes de começar.',
  },
  {
    q: 'Quanto tempo leva?',
    a: 'Atendente: 10 dias úteis. Site com CRM: 30 dias úteis. Outros projetos têm prazo na proposta.',
  },
  {
    q: 'O que vocês fazem com os meus dados?',
    a: 'Usamos os dados do formulário só para responder sobre o projeto. Para falar sobre eles, escreva para contato@tzolkin.com.br.',
  },
] as const;

// Suporte e privacidade ainda não têm página própria: por enquanto levam ao e-mail (ver a lista de páginas pendentes).
const LINKS = [
  { label: 'Iniciar projeto', href: '/forms' },
  { label: 'Suporte', href: 'mailto:contato@tzolkin.com.br?subject=Suporte' },
  { label: 'Privacidade e dados', href: 'mailto:contato@tzolkin.com.br?subject=Privacidade%20e%20dados' },
  { label: 'WhatsApp', href: `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}` },
];

export function FounderSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-[1616px] px-6 md:px-12">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <SectionHeader id="about-title" title="Quem constrói" muted="com você." />
            <div className="mt-7 max-w-xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              Gustavo Sales e Lucas fundaram a TZOLKIN, uma software house que desenha, cria e evolui produtos digitais com IA.
            </p>
            <p>
              Você conversa direto com quem define a arquitetura e acompanha a entrega. O escopo, o prazo e os custos de cada projeto são combinados antes de começar, e o código fica com você ao final.
            </p>
            </div>
              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-semibold">
                {LINKS.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="text-brand underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
          </div>
          <div>
              <h3 className="sr-only">Perguntas frequentes</h3>
              <div className="divide-y divide-border border-y border-t-2 border-border border-t-foreground">
                {FAQ.map((item) => (
                  <details key={item.q} name="faq" className="group">
                    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-lg font-semibold md:text-2xl text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <Plus size={22} className="shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
                    </summary>
                    <p className="pb-6 pr-8 text-base md:text-lg leading-relaxed text-muted-foreground">{item.a}</p>
                  </details>
                ))}
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}
