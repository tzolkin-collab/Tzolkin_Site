import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./cases.css";
import { BrandRow } from "@/components/brands/BrandRow";
import { Carousel } from "@/components/cases/Carousel";
import { Mac, PhoneScreen } from "@/components/cases/Devices";
import { ReelPhone } from "@/components/cases/ReelPhone";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { TzolkinLogo } from "@/components/ui/TzolkinLogo";
import { CASES } from "@/data/cases";
import { EMAIL_CONTACT, SOCIAL, TECH_URL, whatsappLink } from "@/data/contact";
import { OFFERS } from "@/data/offers";

export const metadata: Metadata = {
  title: "Cases — TZOLKIN",
  description: "Sites, CRMs, sistemas com IA e criativos que a Tzolkin construiu, com o que foi entregue em cada um.",
  alternates: { canonical: "/pt/cases" },
};

const HERO_PHONES = [CASES[1].phones[0], CASES[0].phones[0], CASES[2].phones[0]];

const CLIPS = ["Sérum pingando do conta-gotas", "Tênis de corrida espirrando água", "Café servido no copo", "Cápsula verde na água", "Lente de câmera", "Casa iluminada ao anoitecer"];

export default function CasesPage() {
  const whatsapp = whatsappLink("Oi! Vi os cases da Tzolkin e quero falar sobre um projeto.");
  return (
    <div className="cs">
      <header className="cs-bar">
        <Link href="/pt" className="tz-wordmark tz-focus-ring cs-brand">
          <TzolkinLogo className="h-4 w-auto shrink-0" />
          <span>TZOLKIN</span>
        </Link>
        <nav aria-label="Navegação principal" className="cs-nav">
          <a href="#trabalhos" className="tz-focus-ring">Trabalhos</a>
          <a href="#janeiro" className="tz-focus-ring">Preços</a>
          <ThemeToggle locale="pt" />
          <Link href="/pt/start" className="cs-btn cs-btn-sm" data-cta="cases-nav">Fazer um pedido</Link>
        </nav>
      </header>

      <main>
        <section className="cs-open">
          <div className="cs-intro">
            <h1>Está no ar. Pode abrir e conferir.</h1>
            <p>Sites, lojas, CRM e sistemas com IA que a gente construiu para empresas de verdade.</p>
            <a href="#trabalhos" className="cs-btn">Ver os trabalhos</a>
          </div>
          <div className="cs-fan">
            {HERO_PHONES.map((x, i) => <PhoneScreen key={x.src} shot={x} sizes="(max-width: 900px) 40vw, 280px" priority={i === 1} />)}
          </div>
        </section>

        <BrandRow locale="pt" />

        <section id="trabalhos" className="cs-bleed cs-case" aria-labelledby="trabalhos-titulo">
          <div className="cs-head cs-edge">
            <h2 id="trabalhos-titulo">O que a gente construiu para cada um</h2>
          </div>
          <Carousel label="Trabalhos" className="cs-works">
            {CASES.map((c) => (
              <li key={c.id} id={`case-${c.id}`} className="cs-work" style={{ background: c.tone, color: c.ink }}>
                <div className="cs-work-text">
                  <h3>{c.name}</h3>
                  <p>{c.about}</p>
                  {c.delivered.length > 0 && <ul>{c.delivered.map((d) => <li key={d}>{d}</li>)}</ul>}
                  <div className="cs-work-links">
                    <a href={TECH_URL} className="cs-btn" style={{ background: c.ink, color: c.tone }} data-cta={`case-ask-${c.id}`}>Quero algo parecido</a>
                    {c.href && <a className="cs-link tz-focus-ring" href={c.href} target="_blank" rel="noreferrer" data-cta={`case-${c.id}`}>Abrir {c.address}</a>}
                  </div>
                </div>
                <div className={c.mac ? "cs-devices" : "cs-devices cs-devices-phones"}>
                  {c.mac && <Mac src={c.mac.src} alt={c.mac.alt} address={c.address ?? ""} sizes="(max-width: 900px) 80vw, 640px" />}
                  {c.phones.map((x) => <PhoneScreen key={x.src} shot={x} sizes="(max-width: 900px) 40vw, 260px" />)}
                </div>
              </li>
            ))}
          </Carousel>
        </section>

        <section className="cs-bleed cs-case" aria-labelledby="case-pecas">
          <div className="cs-head cs-edge">
            <h2 id="case-pecas">Peças do estúdio</h2>
            <p>Vídeos de produto feitos com IA, sem diária de gravação. São demonstrações nossas, não trabalhos de clientes.</p>
          </div>
          <Carousel label="Peças do estúdio" className="cs-reels">
            {CLIPS.map((label, i) => <li key={label}><ReelPhone src={`/reels/reel-0${i + 1}.mp4`} poster={`/cases/video-0${i + 1}.webp`} label={label} /></li>)}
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
