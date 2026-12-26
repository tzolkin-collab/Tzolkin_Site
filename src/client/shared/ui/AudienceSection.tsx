import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const AUDIENCES = [
  {
    slug: 'servico',
    title: 'Vendo serviço',
    text: 'Para quem fecha por orçamento, visita ou reunião.',
    items: [
      'O atendente responde e pergunta o que a pessoa precisa',
      'Quem quer avançar recebe o link para marcar uma conversa',
      'Cada orçamento fica no CRM, com responsável e próximo passo',
    ],
    ctaText: 'Quero organizar meu atendimento',
    href: '/crm-com-ia',
  },
  {
    slug: 'produto',
    title: 'Vendo produto',
    text: 'Para loja que atende pelo WhatsApp e pelo Instagram, ou quer vender também pelo próprio site.',
    items: [
      'O atendente responde no WhatsApp as perguntas que se repetem, com as informações que você aprovou',
      'Quando o cliente quer uma pessoa, a conversa passa para a sua equipe',
      'Se fizer sentido, montamos a sua loja online, com valor na proposta',
    ],
    ctaText: 'Quero vender melhor pelo WhatsApp',
    href: '/forms?aplicacao=agentes-ia&suite=atendente&vende=produto',
  },
] as const;

/** Os dois públicos do site. A dor inicial é a mesma (contato sem resposta); o caminho depois dela é diferente. */
export function AudienceSection() {
  return (
    <section id="para-quem" aria-labelledby="para-quem-title" className="bg-background pt-16 md:pt-24">
      <div className="mx-auto max-w-[1616px] px-6 md:px-12">
        <SectionHeader id="para-quem-title" title="Você vende serviço ou produto?" muted="Nos dois casos, a venda começa na conversa." />
        <div className="mt-10 grid gap-6 md:mt-12 md:grid-cols-2">
          {AUDIENCES.map((a) => (
            <article key={a.slug} className="flex flex-col rounded-2xl border border-border bg-card p-7 md:p-8">
              <h3 className="text-2xl font-semibold tracking-tight">{a.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{a.text}</p>
              <ul className="my-7 flex-1 space-y-4">
                {a.items.map((t) => (
                  <li key={t} className="flex items-start gap-3 leading-relaxed text-foreground/80">
                    <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-brand" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={a.href}
                className="inline-flex min-h-11 items-center gap-2 self-start font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                {a.ctaText}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-6 text-muted-foreground">Vende os dois? Dá para atender tudo no mesmo lugar.</p>
      </div>
    </section>
  );
}
