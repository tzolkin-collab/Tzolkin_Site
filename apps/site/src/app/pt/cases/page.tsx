import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./cases.css";
import { Carousel } from "@/components/cases/Carousel";
import { Mac, PhoneScreen } from "@/components/cases/Devices";
import { ReelPhone } from "@/components/cases/ReelPhone";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { TzolkinLogo } from "@/components/ui/TzolkinLogo";
import { BRANDS, CASES, type Brand } from "@/data/cases";
import { EMAIL_CONTACT, SOCIAL, TECH_URL, whatsappLink } from "@/data/contact";
import { OFFERS } from "@/data/offers";

export const metadata: Metadata = {
  title: "Cases — TZOLKIN",
  description: "Sites, CRMs, sistemas com IA e criativos que a Tzolkin construiu, com o que foi entregue em cada um.",
  alternates: { canonical: "/pt/cases" },
};

const HERO_PHONES = [CASES[1].phones[0], CASES[0].phones[0], CASES[2].phones[0]];

/** Same amount of ink for every logo, square or wide, without touching the edge of the circle. */
function inkSize(aspect: number) {
  let w = Math.sqrt(0.3 * aspect);
  if (w > 0.72) w = 0.72;
  if (w / aspect > 0.6) w = 0.6 * aspect;
  return { inlineSize: `${w * 100}%`, blockSize: `${(w / aspect) * 100}%` };
}

function BrandDisc({ brand }: { brand: Brand }) {
  const body = (
    <>
      <span className="cs-disc">
        <span style={inkSize(brand.aspect)}><Image src={brand.logo} alt="" fill unoptimized className={brand.white ? "cs-ink" : undefined} /></span>
      </span>
      <strong>{brand.name}</strong>
      <span>{brand.line}</span>
    </>
  );
  const cta = `client-${brand.name}`;
  if (brand.case) return <a href={`#case-${brand.case}`} className="cs-brand-item tz-focus-ring" data-cta={cta}>{body}</a>;
  if (brand.href) return <a href={brand.href} target="_blank" rel="noreferrer" className="cs-brand-item tz-focus-ring" data-cta={cta}>{body}</a>;
  return <div className="cs-brand-item">{body}</div>;
}

/** The CRM screen redrawn with the example data of its training video, so it is sharp at any size. */
const FUNNEL = [
  { stage: "Qualificação", total: "R$ 50.500", deals: [["Implantação de IA Comercial", "Acme Corp", "R$ 28.500"], ["Mariana Costa", "Contato novo", "R$ 22.000"]] },
  { stage: "Proposta", total: "R$ 16.000", deals: [["Diagnóstico de Eficiência", "Lopes Consultoria", "R$ 16.000"]] },
  { stage: "Negociação", total: "R$ 61.500", deals: [["Treinamento AI Culture", "Grupo Vértice", "R$ 42.000"], ["Estruturação de Funil", "Clínica Bem Viver", "R$ 19.500"]] },
];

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

        <section className="cs-bleed cs-brands" aria-label="Quem já trabalhou com a gente">
          <Carousel label="Quem já trabalhou com a gente">
            {BRANDS.map((b) => <li key={b.name}><BrandDisc brand={b} /></li>)}
          </Carousel>
        </section>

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

        <section className="cs-case" aria-labelledby="por-dentro">
          <div className="cs-head">
            <h2 id="por-dentro">Por dentro do que a gente entrega</h2>
          </div>
          <div className="cs-pair">
            <div>
              <h3>O contato sai do site e entra no funil</h3>
              <p>No CRM da Kalidash, a equipe vê em que etapa cada oportunidade está e quanto ela vale.</p>
            </div>
            <figure>
              <div className="cs-funnel">
                {FUNNEL.map((f) => (
                  <div key={f.stage}>
                    <p className="cs-stage-name"><span>{f.stage}</span><span className="tz-tabular">{f.total}</span></p>
                    <ul>
                      {f.deals.map(([title, who, value]) => (
                        <li key={title}><strong>{title}</strong><span>{who}</span><span className="tz-tabular">{value}</span></li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <figcaption>Tela do CRM redesenhada para leitura, com dados de exemplo.</figcaption>
            </figure>
          </div>
          <div className="cs-sub">
            <h3>A IA não muda o que foi aprovado</h3>
            <p>Na ferramenta da Assinatura, cada palavra do slide é comparada com o texto aprovado antes de sair.</p>
          </div>
          <figure className="cs-check">
            <div className="cs-check-body">
              <div className="cs-approved">
                <p>Texto aprovado</p>
                <blockquote>Café de torra <mark>clara</mark>, embalado no dia do pedido.</blockquote>
              </div>
              <div className="cs-slide">
                <p>Café de torra <mark>escura</mark>, embalado no dia do pedido.</p>
                <Image src="/reels/hero/hero-photo-07.jpg" alt="" width={900} height={1600} sizes="(max-width: 900px) 40vw, 300px" />
              </div>
            </div>
            <p className="cs-verdict"><strong>Uma palavra diferente.</strong> O slide não publica nem exporta até alguém corrigir.</p>
            <figcaption>Demonstração do funcionamento, com marca fictícia.</figcaption>
          </figure>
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
