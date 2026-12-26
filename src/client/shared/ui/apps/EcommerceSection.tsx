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
 * Seção fixa conduzida pelo scroll em qualquer tela (mesmo padrão do hero): 3 etapas.
 * Em telas pequenas o layout é compacto: etapas em linha e a demonstração escalada para caber na altura que sobra.
 */
export function EcommerceSection() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => setStep(Math.min(2, Math.max(0, Math.floor(v * 3)))));

  const devices = <EcommerceDevices step={step} />;

  return (
    <section
      ref={ref}
      id="ecommerce-marketplace"
      aria-labelledby="ecommerce-title"
      className="relative bg-background h-[300svh]"
    >
      <div className="sticky top-0 flex h-[100lvh] flex-col overflow-hidden pb-[calc(100lvh-100svh+3rem)] pt-[72px] xl:justify-center xl:py-0">
        {/* cunha de cor no fundo da seção, encostada na borda de baixo, em qualquer tela */}
        <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-[1296px] flex-1 flex-col px-6 md:px-12 xl:grid xl:flex-none xl:grid-cols-12 xl:items-center xl:gap-0">
          <div className="xl:col-span-4 xl:pr-10">
            <h2 id="ecommerce-title" className="text-[1.65rem] font-semibold leading-[1.05] tracking-[-0.035em] md:text-4xl xl:text-5xl xl:leading-[1.03]">
              Sua loja online, do produto ao pedido.
            </h2>

            {/* os três textos ocupam a mesma célula: a altura é a do maior e nada se mexe ao trocar de etapa */}
            <div className="mt-4 grid xl:mt-8" aria-live="polite">
              {STEPS.map((s, i) => (
                <div key={s.label} aria-hidden={i !== step} className={`col-start-1 row-start-1 ${i === step ? '' : 'invisible'}`}>
                  <p className="text-base font-semibold tracking-tight xl:text-xl">{s.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/85 xl:mt-2 xl:text-base">{s.text}</p>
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
              className="mt-2 h-1 w-[min(240px,100%)] overflow-hidden rounded-full bg-border xl:mt-3"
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
          <FitBox className="mt-3 xl:hidden">{devices}</FitBox>
        </div>
      </div>
    </section>
  );
}
