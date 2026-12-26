'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { EcommerceDevices } from './EcommerceDevices';
import { FitBox } from './FitBox';

const STEPS = [
  {
    label: 'A loja',
    title: 'Seu produto bem apresentado.',
    text: 'Fotos, opções e preço fáceis de ver no computador e no celular.',
  },
  {
    label: 'O checkout',
    title: 'Pagamento sem complicação.',
    text: 'As formas de pagamento são definidas com você e aparecem na proposta.',
  },
  {
    label: 'O pedido',
    title: 'Pedido organizado.',
    text: 'Sua equipe vê o que entrou e o que falta enviar. Marketplaces, estoque e nota fiscal são avaliados caso a caso.',
  },
];

/**
 * Seção fixa conduzida pelo scroll a partir de md (mesmo padrão do hero): 3 etapas.
 * No celular a página rola normalmente e as etapas são botões.
 */
export function EcommerceSection() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    // No celular não há pin: quem troca a etapa são os botões.
    if (window.matchMedia('(min-width: 1024px)').matches) setStep(Math.min(2, Math.max(0, Math.floor(v * 3))));
  });

  const devices = <EcommerceDevices step={step} />;

  return (
    <section
      ref={ref}
      id="ecommerce-marketplace"
      aria-labelledby="ecommerce-title"
      className="relative bg-background md:h-[300svh]"
    >
      <div className="flex flex-col py-14 md:sticky md:top-0 md:h-[100lvh] md:overflow-hidden md:pb-[calc(100lvh-100svh+3rem)] md:pt-[72px] xl:justify-center xl:py-0">
        {/* cunha de cor no fundo da seção, encostada na borda de baixo, em qualquer tela */}
        <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-[1616px] flex-1 flex-col px-6 md:px-12 xl:grid xl:flex-none xl:grid-cols-12 xl:items-center xl:gap-0">
          <div className="xl:col-span-4 xl:pr-10">
            <h2 id="ecommerce-title" className="text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] md:text-4xl xl:text-5xl xl:leading-[1.03]">
              Sua loja online, do produto ao pedido.
            </h2>

            {/* os três textos ocupam a mesma célula: a altura é a do maior e nada se mexe ao trocar de etapa */}
            <div className="mt-4 grid xl:mt-8" aria-live="polite">
              {STEPS.map((s, i) => (
                <div key={s.label} aria-hidden={i !== step} className={`col-start-1 row-start-1 ${i === step ? '' : 'invisible'}`}>
                  <p className="text-lg font-semibold tracking-tight xl:text-xl">{s.title}</p>
                  <p className="mt-1 text-base leading-relaxed text-foreground/85 md:text-sm xl:mt-2 xl:text-base">{s.text}</p>
                </div>
              ))}
            </div>

            {/* só a barra: o nome de cada etapa já está dentro das telas */}
            <div
              role="progressbar"
              aria-label="Progresso da demonstração"
              aria-valuemin={1}
              aria-valuemax={3}
              aria-valuenow={step + 1}
              className="mt-2 hidden h-1 w-[min(240px,100%)] md:block overflow-hidden rounded-full bg-border xl:mt-3"
            >
              <motion.div className="h-full origin-left bg-brand" style={{ scaleX: scrollYProgress }} />
            </div>
            <Link
              href="/forms?aplicacao=ecommerce-marketplace&vende=produto"
              className="mt-4 inline-flex h-11 items-center self-start rounded-full bg-brand px-6 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background xl:mt-8"
            >
              Quero uma loja online
            </Link>
            <p className="mt-4 hidden text-sm text-foreground/85 xl:block">Telas de exemplo, com loja, clientes e valores fictícios.</p>
          </div>

          <div className="relative hidden min-w-0 xl:col-span-8 xl:block">{devices}</div>
          <div className="mt-7 grid grid-cols-3 rounded-full bg-muted p-1 md:hidden" role="group" aria-label="Etapas da demonstração">
            {STEPS.map((s, i) => (
              <button
                key={s.label}
                type="button"
                aria-pressed={i === step}
                onClick={() => setStep(i)}
                className={`h-11 rounded-full text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${i === step ? 'bg-foreground text-background' : 'text-foreground'}`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <FitBox className="mt-5 max-md:h-[520px] max-md:flex-none! md:mt-3 xl:hidden">{devices}</FitBox>
        </div>
      </div>
    </section>
  );
}
