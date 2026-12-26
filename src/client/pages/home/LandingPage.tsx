'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import Link from 'next/link';
import { Header } from '@/client/shared/ui/Header';
import { projects } from '@/client/shared/data/projects';

import { CasesList } from '@/client/shared/ui/CasesList';
import { ApplicationsMethodStory } from '@/client/shared/ui/ApplicationsMethodStory';
import { EcommerceSection } from '@/client/shared/ui/apps/EcommerceSection';
import { BrandsSection } from '@/client/shared/ui/BrandsSection';
import { FounderSection } from '@/client/shared/ui/FounderSection';
import { PricingSection } from '@/client/shared/ui/PricingSection';
import { SectionHeader } from '@/client/shared/ui/SectionHeader';
import { HeroBackground } from '@/client/shared/ui/hero/HeroBackground';
import { HeroMockups } from '@/client/shared/ui/hero/HeroMockups';
import { HeroBands } from '@/client/shared/ui/hero/HeroBackground';
import { AudienceSection } from '@/client/shared/ui/AudienceSection';
import { FinalCta } from '@/client/shared/ui/FinalCta';
import { Footer } from '@/client/shared/ui/Footer';

export function LandingPage() {
  // Cases e parcerias numa só lista: os cases primeiro, depois as parcerias.
  const allProjects = useMemo(
    () => [...projects.filter((p) => (p.category || 'case') === 'case'), ...projects.filter((p) => p.category === 'partnership')],
    [],
  );

  // No desktop o hero fica fixo e o scroll percorre as 3 etapas. No celular não há pin: o aparelho vem logo abaixo do texto.
  const heroRef = useRef<HTMLElement>(null);
  const [pinned, setPinned] = useState(false);
  const [heroStep, setHeroStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (pinned) setHeroStep(Math.min(2, Math.floor(v * 3)));
  });
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const update = () => setPinned(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col font-sans">
      <Header />

      {/* ── Hero ── */}
      <section ref={heroRef} data-hero-pin className="relative bg-background lg:h-[280vh]">
      <div className="relative overflow-clip px-6 pt-24 lg:sticky lg:top-0 md:px-12 md:pt-32 lg:flex lg:h-screen lg:items-center lg:pb-10 lg:pt-24">
        <HeroBackground />
        <div className="relative mx-auto grid w-full max-w-[1520px] grid-cols-[minmax(0,1fr)] items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div id="hero-copy" className="relative">
            <p className="mb-6 inline-flex items-center py-1 text-xs font-medium text-muted-foreground">
              Atendimento, site e CRM para quem vende
            </p>
            <h1 className="text-[2.5rem] font-extrabold leading-[1] tracking-[-0.045em] text-foreground sm:text-6xl lg:text-[3.5rem] xl:text-[4.25rem] 2xl:text-[4.75rem]">
              Responda quem chama e saiba em que pé está cada venda.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/85 md:text-xl">
              Para quem vende serviço e para quem vende produto. Montamos o atendente com IA no seu WhatsApp, o seu site e o CRM, onde ficam seus clientes e negociações.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/forms"
                className="inline-flex h-12 items-center rounded-full bg-brand px-7 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Quero organizar minhas vendas
              </Link>
              <Link
                href="#como-contratar"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-foreground underline underline-offset-4 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                Ver preços e prazos
              </Link>
            </div>
          </div>

          <div className="hidden lg:block">
            <HeroMockups step={heroStep} />
          </div>
        </div>
        {/* celular: a conversa já concluída, abaixo do texto e cortada na borda; nunca cobre os botões */}
        <div className="relative -mx-6 mt-6 h-[500px] overflow-hidden lg:hidden">
          <div aria-hidden="true" className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_45%)]"><HeroBands /></div>
          <div className="absolute inset-x-0 top-6 flex origin-top scale-[1.12] justify-center"><HeroMockups step={2} /></div>
        </div>
      </div>

      </section>

      {/* Para quem: serviço e produto */}
      <AudienceSection />

      {/* Cases (inclui as parcerias) */}
      <section id="cases" aria-labelledby="cases-title" className="overflow-x-clip bg-background pb-16 pt-16 md:pb-20 md:pt-24">
        <div className="mx-auto max-w-[1616px] px-6 md:px-12">
          <SectionHeader id="cases-title" eyebrow="Cases" title="Projetos em que" muted="já atuamos." />
          <div className="mt-10 md:mt-12">
            <CasesList projects={allProjects} />
          </div>
        </div>
      </section>

      {/* Aplicações */}
      <ApplicationsMethodStory />

      {/* E-commerce */}
      <EcommerceSection />

      {/* Como contratar */}
      <PricingSection />

      {/* Integrações */}
      <BrandsSection />

      {/* Quem somos */}
      <FounderSection />

      <FinalCta />

      <Footer />
    </div>
  );
}
