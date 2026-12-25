import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./cases.css";
import { TzolkinLogo } from "@/components/ui/TzolkinLogo";
import { EMAIL_CONTACT, SOCIAL, whatsappLink } from "@/data/contact";
import { OFFERS } from "@/data/offers";

export const metadata: Metadata = {
  title: "Cases — TZOLKIN",
  description: "Sites, CRMs, sistemas com IA e criativos que a Tzolkin construiu, com o que foi entregue em cada um.",
  alternates: { canonical: "/pt/cases" },
};

/** Who uses what we built, and our part in it. Roles as confirmed on the previous site. */
const CLIENTS = [
  { name: "Kalidash", role: "Site, CRM e painéis", href: "https://www.kalidash.com" },
  { name: "Powerhouse Brasil", role: "Infraestrutura", href: "https://powerhousebrasil.com.br" },
  { name: "NovoDash", role: "Desenvolvimento da plataforma", href: "https://novodash.com" },
  { name: "Assinatura Marca Própria", role: "Arquitetura de software", href: "https://assinaturamarcapropria.com.br" },
];

/** The CRM screen redrawn with the example data of its training video, so it is sharp at any size. */
const FUNNEL = [
  { stage: "Qualificação", total: "R$ 50.500", deals: [["Implantação de IA Comercial", "Acme Corp", "R$ 28.500"], ["Mariana Costa", "Contato novo", "R$ 22.000"]] },
  { stage: "Proposta", total: "R$ 16.000", deals: [["Diagnóstico de Eficiência", "Lopes Consultoria", "R$ 16.000"]] },
  { stage: "Negociação", total: "R$ 61.500", deals: [["Treinamento AI Culture", "Grupo Vértice", "R$ 42.000"], ["Estruturação de Funil", "Clínica Bem Viver", "R$ 19.500"]] },
];

const PIECES = [
  { src: "/reels/hero/hero-photo-01.jpg", alt: "Frasco de sérum âmbar com gotas suspensas no ar" },
  { src: "/reels/hero/hero-photo-02.jpg", alt: "Tênis de corrida preto e vermelho espirrando água" },
  { src: "/reels/hero/hero-photo-07.jpg", alt: "Café sendo servido em um copo de vidro" },
];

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
          <Link href="/pt/start" className="cs-btn cs-btn-sm" data-cta="cases-nav">Fazer um pedido</Link>
        </nav>
      </header>

      <main>
        <section className="cs-open">
          <div>
            <h1>Está no ar. Pode abrir e conferir.</h1>
            <p>Quatro empresas para quem a gente já construiu, e o que fizemos em cada uma.</p>
          </div>
          <ul className="cs-clients">
            {CLIENTS.map((c) => (
              <li key={c.name}>
                <a href={c.href} target="_blank" rel="noreferrer" className="tz-focus-ring" data-cta={`client-${c.name}`}>
                  <strong>{c.name}</strong>
                  <span className="cs-role">{c.role}</span>
                  <span className="cs-visit">Abrir</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="trabalhos" className="cs-case" aria-labelledby="case-kalidash">
          <div className="cs-head">
            <h2 id="case-kalidash">Kalidash</h2>
            <p>A consultoria de IA precisava de um site que vendesse e de um lugar para cuidar de cada contato que ele trouxesse. Fizemos os dois, ligados um no outro.</p>
          </div>
          <Image className="cs-site" src="/cases/kalidash-site.webp" alt="Página inicial do site da Kalidash" width={1920} height={1013} sizes="(max-width: 900px) 100vw, 1264px" priority />
          <div className="cs-pair">
            <div>
              <h3>O contato sai do site e entra no funil</h3>
              <p>A equipe vê em que etapa cada oportunidade está e quanto ela vale. O painel separa o que administração, gerência e vendas podem fazer, e vem com vídeos que ensinam a usar cada parte.</p>
              <a className="cs-link tz-focus-ring" href="https://www.kalidash.com" target="_blank" rel="noreferrer" data-cta="case-kalidash">Abrir kalidash.com</a>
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
        </section>

        <section className="cs-case" aria-labelledby="case-designer">
          <div className="cs-head">
            <h2 id="case-designer">Assinatura Marca Própria</h2>
            <p>Uma ferramenta interna que transforma um briefing em apresentação pronta. O difícil era impedir a IA de inventar, então cada palavra do slide é comparada com o texto aprovado.</p>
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

        <section className="cs-case" aria-labelledby="case-pecas">
          <div className="cs-head">
            <h2 id="case-pecas">Peças do estúdio</h2>
            <p>Fotos de produto feitas com IA, sem estúdio e sem diária de gravação. São demonstrações nossas, não trabalhos de clientes.</p>
          </div>
          <div className="cs-pieces">
            {PIECES.map((p) => (
              <Image key={p.src} src={p.src} alt={p.alt} width={900} height={1600} sizes="(max-width: 700px) 60vw, 33vw" />
            ))}
          </div>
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
