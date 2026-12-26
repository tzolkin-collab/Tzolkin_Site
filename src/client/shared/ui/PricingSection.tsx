import Link from 'next/link';
import { Check } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { RedPlanes } from './RedPlanes';
import { contractSuites } from '@/client/shared/data/homeData';

/** O Atendente é a porta de entrada: ocupa o bloco vermelho. As outras contratações ficam ao lado, sem caixa. */
export function PricingSection() {
  const main = contractSuites.find((s) => s.highlight) ?? contractSuites[0];
  const others = contractSuites.filter((s) => s !== main);
  return (
    <section id="como-contratar" aria-labelledby="como-contratar-title" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-[1616px] px-6 md:px-12">
        <SectionHeader
          id="como-contratar-title"
          title="Preço e prazo antes de começar."
          description="Comece pelo que mais atrapalha hoje. O resto pode vir depois."
        />

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <article className="relative flex flex-col overflow-hidden rounded-3xl bg-[#c90000] p-7 text-white md:p-12">
            <RedPlanes />
            <div className="relative flex flex-1 flex-col items-start">
              <h3 className="text-3xl font-extrabold tracking-[-0.03em] md:text-4xl">{main.name}</h3>
              <p className="mt-2 max-w-md text-lg leading-relaxed">{main.summary}</p>
              <p className="mt-10 font-heading text-[4rem] font-extrabold leading-[0.9] tracking-[-0.055em] sm:text-8xl xl:text-[8.5rem]">{main.price}</p>
              <p className="mt-4 text-xl font-semibold md:text-2xl">{main.terms}</p>
              <ul className="mb-9 mt-auto max-w-xl space-y-3 pt-10 text-lg leading-snug">
                {main.items.map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={main.href}
                className="inline-flex h-14 items-center rounded-full bg-white px-8 text-base font-semibold text-[#a30000] transition-colors hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#c90000]"
              >
                {main.ctaText}
              </Link>
            </div>
          </article>

          <div className="flex flex-col justify-between gap-12">
            {others.map((s) => (
              <article key={s.slug} className="border-t-2 border-foreground pt-6">
                <h3 className="text-2xl font-extrabold tracking-[-0.03em]">{s.name}</h3>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">{s.summary}</p>
                <p className="mt-5 font-heading text-4xl font-extrabold tracking-[-0.045em] xl:text-5xl">{s.price}</p>
                <p className="mt-1.5 text-lg font-semibold">{s.terms}</p>
                <ul className="mt-5 space-y-2 leading-snug text-muted-foreground">
                  {s.items.map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={s.href}
                  className="mt-6 inline-flex h-12 items-center rounded-full bg-foreground px-7 text-base font-semibold text-background transition-colors hover:bg-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {s.ctaText}
                </Link>
              </article>
            ))}
          </div>
        </div>

        <p className="mt-10 max-w-3xl leading-relaxed text-muted-foreground">
          WhatsApp, uso de IA, domínio e outros serviços externos são cobrados à parte. A proposta mostra cada custo e o que a mensalidade cobre.
        </p>
      </div>
    </section>
  );
}
