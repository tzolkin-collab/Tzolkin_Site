import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./cases.css";
import { AppPhone } from "@/components/cases/AppPhone";
import { BrandRow } from "@/components/brands/BrandRow";
import { Carousel } from "@/components/cases/Carousel";
import { Mac } from "@/components/cases/Devices";
import { ReelPhone } from "@/components/cases/ReelPhone";
import { ServicesMenu } from "@/components/layout/ServicesMenu";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { TzolkinLogo, TzolkinName } from "@/components/ui/TzolkinLogo";
import { CASES } from "@/data/cases";
import { EMAIL_CONTACT, SOCIAL, TECH_ASK, TECH_URL, whatsappLink } from "@/data/contact";
import { OFFERS } from "@/data/offers";

export const metadata: Metadata = {
  title: "Cases — TZOLKIN",
  description: "Sites, CRMs, sistemas com IA e criativos que a Tzolkin construiu, com o que foi entregue em cada um.",
  alternates: { canonical: "/pt/cases" },
};

/** CRM, the assistant and a site: the middle one plays first. */
const HERO_APPS = [CASES[0].apps[0], CASES[1].apps[0], CASES[3].apps[0]];

const CLIPS = [
  { id: "corretora", label: "Corretora apresenta a maquete de um prédio" },
  { id: "joias", label: "Vendedora mostra anéis em uma loja de joias" },
  { id: "lota-sabado", label: "Animação para hamburgueria: lota no sábado, e na terça a chapa esfria" },
  { id: "creme-dental", label: "Mulher apresenta um creme dental no banheiro" },
  { id: "bateria", label: "Desenho em caderno explica a bateria do carro" },
  { id: "predio", label: "Prédio se monta andar por andar" },
  { id: "hamburgueria", label: "Animação para hamburgueria sobre anúncio no Instagram" },
  { id: "depoimento", label: "Apresentador fala para a câmera" },
  { id: "tzolkin-criativo", label: "Animação da Tzolkin sobre criativos para qualquer nicho" },
  { id: "marca", label: "Animação em inglês sobre estratégia de conteúdo" },
  { id: "papai-noel-familia", label: "Família assiste ao vídeo do Papai Noel" },
  { id: "animacao", label: "Animação de um programador cercado de avisos" },
  { id: "mini-filme", label: "Cenas de um mini filme de Natal" },
];

export default function CasesPage() {
  const whatsapp = whatsappLink("Oi! Vi os cases da Tzolkin e quero falar sobre um projeto.");
  return (
    <div className="cs">
      <header className="cs-bar">
        <Link href="/pt" className="tz-wordmark tz-focus-ring cs-brand">
          <TzolkinLogo className="h-4 w-auto shrink-0" />
          <span><TzolkinName /></span>
        </Link>
        <nav aria-label="Navegação principal" className="cs-nav">
          <a href="#marketing" className="tz-focus-ring">Marketing</a>
          <a href="#tecnologia" className="tz-focus-ring">Tecnologia</a>
          <a href="#janeiro" className="tz-focus-ring">Preços</a>
          <ServicesMenu locale="pt" />
          <Link href="/pt/faq" className="tz-focus-ring">Dúvidas</Link>
          <ThemeToggle locale="pt" />
          <Link href="/pt/start" className="cs-btn cs-btn-sm" data-cta="cases-nav">Fazer um pedido</Link>
        </nav>
      </header>

      <main>
        <section className="cs-open">
          <div className="cs-intro">
            <h1>Fazemos mais que apenas criativos.</h1>
            <p>Projetos que a gente fez com empresas de verdade. Toque nos aplicativos para abrir cada um.</p>
            <a href="#trabalhos" className="cs-btn">Ver os trabalhos</a>
          </div>
          <div className="cs-fan">
            {HERO_APPS.map((x, i) => <AppPhone key={x.name} apps={[x]} sizes="(max-width: 900px) 40vw, 280px" delay={[700, 0, 1400][i]} />)}
          </div>
        </section>

        <BrandRow locale="pt" />

        <section id="trabalhos" className="cs-case" aria-labelledby="trabalhos-titulo">
          <div className="cs-head">
            <h2 id="trabalhos-titulo">Marketing aqui, tecnologia na nossa fábrica</h2>
            <p>São dois serviços diferentes. Você contrata um, o outro ou os dois.</p>
          </div>
          <ul className="cs-suites">
            <li>
              <h3>Marketing</h3>
              <p>Vídeos, fotos e animações para anúncio, todo mês. É o que você contrata neste site.</p>
              <div>
                <a href="#marketing" className="cs-btn">Ver as peças</a>
                <Link href="/pt/services" className="cs-link tz-focus-ring" data-cta="suite-services">Como funciona cada serviço</Link>
                <Link href="/pt/plans" className="cs-link tz-focus-ring" data-cta="suite-plans">Ver os planos</Link>
              </div>
            </li>
            <li>
              <h3>Tecnologia</h3>
              <p>Sites, CRM, aplicativos e IA, feitos pela nossa própria fábrica de software. {TECH_URL ? " Ela tem um site só dela." : " São projetos separados do plano."}</p>
              <div>
                <a href="#tecnologia" className="cs-btn">Ver os projetos</a>
                <a href={TECH_ASK} className="cs-link tz-focus-ring" data-cta="suite-tech">{TECH_URL ? "Abrir o site de tecnologia" : "Pedir por e-mail"}</a>
              </div>
            </li>
          </ul>
        </section>

        <section id="marketing" className="cs-bleed cs-case" aria-labelledby="case-pecas">
          <div className="cs-head cs-edge">
            <h2 id="case-pecas">Marketing: peças do estúdio</h2>
            <p>Vídeos e animações para anúncio, feitos com IA e sem diária de gravação.</p>
          </div>
          <Carousel label="Peças do estúdio" className="cs-reels">
            {CLIPS.map((c) => <li key={c.id}><ReelPhone src={`/cases/criativo-${c.id}.mp4`} poster={`/cases/criativo-${c.id}.webp`} label={c.label} /></li>)}
          </Carousel>
        </section>

        <section id="tecnologia" className="cs-bleed cs-case cs-tech" aria-labelledby="tecnologia-titulo">
          <div className="cs-head cs-edge">
            <h2 id="tecnologia-titulo">Tecnologia: projetos da fábrica</h2>
            <p>Sites, CRMs e IA para cinco empresas. Em todas elas, também ajudamos no marketing. Os dados e os avisos nas telas são exemplos.</p>
          </div>
          <Carousel label="Trabalhos" className="cs-works">
            {CASES.map((c) => (
              <li key={c.id} id={`case-${c.id}`} className="cs-work" style={{ background: c.tone, color: c.ink }}>
                <div className="cs-work-text">
                  <h3>{c.name}</h3>
                  <p>{c.about}</p>
                  {/* Closed, every card has the same height. An open one grows alone and only pushes down what comes after it. */}
                  {c.delivered.length > 0 && (
                    <details>
                      <summary>
                        O que fizemos
                        <svg width="16" height="16" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M1.5 3.5 5 7l3.5-3.5" stroke="currentColor" strokeWidth="0.9" /></svg>
                      </summary>
                      <ul>{c.delivered.map((d) => <li key={d}>{d}</li>)}</ul>
                    </details>
                  )}
                  <div className="cs-work-links">
                    <a href={TECH_ASK} className="cs-btn" style={{ background: c.ink, color: c.tone }} data-cta={`case-ask-${c.id}`}>Quero algo parecido</a>
                    {c.href && <a className="cs-link tz-focus-ring" href={c.href} target="_blank" rel="noreferrer" data-cta={`case-${c.id}`} aria-label={`Abrir o site: ${c.name}`}>Abrir o site</a>}
                  </div>
                </div>
                <div className="cs-devices">
                  {c.mac && <Mac src={c.mac.src} alt={c.mac.alt} address={c.mac.address ?? c.address ?? ""} sizes="(max-width: 900px) 80vw, 640px" />}
                  <AppPhone apps={c.apps} sizes="260px" />
                </div>
              </li>
            ))}
          </Carousel>
        </section>

        <section id="janeiro" className="cs-case" aria-labelledby="ofertas">
          <div className="cs-head">
            <h2 id="ofertas">Para começar em janeiro</h2>
            <p>Vídeos e fotos você pede aqui. IA, CRM e sistemas têm um site só para eles.</p>
          </div>
          <ul className="cs-offers">
            {OFFERS.map((o) => (
              <li key={o.id}>
                <div>
                  <h3>{o.name}</h3>
                  <p>{o.outcome}</p>
                </div>
                <ul>
                  {o.includes.map((i) => <li key={i}>{i}</li>)}
                </ul>
                <div className="cs-price">
                  {o.price && <p className="tz-tabular">{o.price}</p>}
                  {o.priceNote && <p>{o.priceNote}</p>}
                  {o.deadline && <p>{o.deadline}</p>}
                  <Link href={o.href} className="cs-btn" data-cta={`offer-${o.id}`}>{o.cta}</Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="cs-foot">
        <p>Prefere conversar antes?</p>
        <ul>
          <li><Link className="cs-link tz-focus-ring" href="/pt/faq" data-cta="cases-faq">Dúvidas</Link></li>
          {whatsapp && <li><a className="cs-link tz-focus-ring" href={whatsapp} target="_blank" rel="noreferrer" data-cta="cases-whatsapp">WhatsApp</a></li>}
          <li><a className="cs-link tz-focus-ring" href={`mailto:${EMAIL_CONTACT}`} data-cta="cases-mail">{EMAIL_CONTACT}</a></li>
          {SOCIAL.map((n) => (
            <li key={n.id}><a className="cs-link tz-focus-ring" href={n.url} target="_blank" rel="noreferrer">{n.name}</a></li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
