import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./cases.css";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { TzolkinLogo } from "@/components/ui/TzolkinLogo";
import { EMAIL_CONTACT, SOCIAL, whatsappLink } from "@/data/contact";
import { OFFERS } from "@/data/offers";

export const metadata: Metadata = {
  title: "Cases — TZOLKIN",
  description: "Sites, CRMs, sistemas com IA e criativos que a Tzolkin construiu, com o que foi entregue em cada um.",
  alternates: { canonical: "/pt/cases" },
};

/** Who uses what we built, and our part in it. Logos come from each client's own site. */
const CLIENTS = [
  { name: "Kalidash", role: "Site, CRM e painéis", href: "https://www.kalidash.com", logo: "/cases/logo-kalidash.svg", w: 174, h: 27, size: 1.75 },
  { name: "Powerhouse Brasil", role: "Powerhouse Brasil: site e loja", href: "https://www.powerhousebrasil.com.br", logo: "/cases/logo-oce.png", w: 612, h: 354, size: 4 },
  { name: "NovoDash", role: "Desenvolvimento da plataforma", href: "https://novodash.com", logo: "/cases/logo-novodash.svg", w: 2124, h: 348, size: 1.75 },
  { name: "Assinatura Marca Própria", role: "Diagnóstico e sistema com IA", href: "https://assinaturamarcapropria.com.br", logo: "/cases/logo-assinatura.png", w: 240, h: 244, size: 5 },
];

const HERO_PHONES = [
  { src: "/cases/kalidash-celular.webp", alt: "Site da Kalidash no celular", w: 780, h: 1688 },
  { src: "/cases/oce-loja-celular.webp", alt: "Loja da Powerhouse Brasil no celular", w: 780, h: 1688 },
  { src: "/cases/novodash-celular.webp", alt: "Site da NovoDash no celular", w: 780, h: 1633 },
];

type Shot = { src: string; alt: string; w: number; h: number };

/** Real screens side by side at the same height, on the client's own color. Nothing overlaps. */
function Stage({ tone, shots, caption }: { tone: string; shots: Shot[]; caption?: string }) {
  return (
    <figure className="cs-figure">
      <div className="cs-stage" style={{ background: tone }}>
        {shots.map((x) => (
          <Image key={x.src} src={x.src} alt={x.alt} width={x.w} height={x.h}
            className={x.w > x.h ? "cs-desk" : "cs-phone"} style={{ flexGrow: x.w / x.h }}
            sizes={x.w > x.h ? "(max-width: 640px) 90vw, 960px" : "(max-width: 640px) 60vw, 300px"} />
        ))}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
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
          <div className="cs-phones">
            {HERO_PHONES.map((x) => (
              <Image key={x.src} src={x.src} alt={x.alt} width={x.w} height={x.h} sizes="(max-width: 900px) 32vw, 250px" priority />
            ))}
          </div>
          <ul className="cs-logos">
            {CLIENTS.map((c) => (
              <li key={c.name}>
                <a href={c.href} target="_blank" rel="noreferrer" className="tz-focus-ring" data-cta={`client-${c.name}`}>
                  <span className="cs-logo"><Image src={c.logo} alt={c.name} width={c.w} height={c.h} unoptimized style={{ blockSize: `${c.size}rem`, inlineSize: "auto" }} /></span>
                  <span>{c.role}</span>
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
          <Stage tone="#3a2456" shots={[
            { src: "/cases/kalidash-inicio.webp", alt: "Página inicial do site da Kalidash no computador", w: 2000, h: 1250 },
            { src: "/cases/kalidash-celular.webp", alt: "O mesmo site no celular", w: 780, h: 1688 },
          ]} />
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
          <Stage tone="#dcd6e6" caption="Painel com dados de exemplo e a página de um evento da Kalidash, já encerrado." shots={[
            { src: "/cases/kalidash-materiais.webp", alt: "Painel da Kalidash: editor de materiais, com capa, publicação e código de acesso", w: 1280, h: 552 },
            { src: "/cases/kalidash-evento-celular.webp", alt: "Página da imersão da Kalidash no celular", w: 500, h: 920 },
          ]} />
        </section>

        <section className="cs-case" aria-labelledby="case-oce">
          <div className="cs-head">
            <h2 id="case-oce">Powerhouse Brasil</h2>
            <p>Uma equipe de ciclismo com treinos, planos e produtos para vender. O site apresenta o time, e a loja organiza tudo por categoria, com busca e carrinho.</p>
          </div>
          <Stage tone="#f5c800" shots={[
            { src: "/cases/oce-loja.webp", alt: "Loja da Powerhouse Brasil com categorias, preços e botão de carrinho", w: 2000, h: 1250 },
            { src: "/cases/oce-loja-celular.webp", alt: "A mesma loja no celular", w: 780, h: 1688 },
          ]} />
          <Image className="cs-wide" src="/cases/oce-site.webp" alt="Página inicial da Powerhouse Brasil, com um atleta mostrando a medalha" width={2000} height={1250} sizes="(max-width: 900px) 100vw, 1264px" />
          <a className="cs-link tz-focus-ring" href="https://www.powerhousebrasil.com.br" target="_blank" rel="noreferrer" data-cta="case-oce">Abrir powerhousebrasil.com.br</a>
        </section>

        <section className="cs-case" aria-labelledby="case-novodash">
          <div className="cs-head">
            <h2 id="case-novodash">NovoDash</h2>
            <p>Marketing para academias de jiu-jitsu nos Estados Unidos. Trabalhamos no desenvolvimento da plataforma.</p>
          </div>
          <Stage tone="#2b2b2e" shots={[
            { src: "/cases/novodash-site.webp", alt: "Página inicial da NovoDash no computador", w: 2000, h: 1250 },
            { src: "/cases/novodash-celular.webp", alt: "O mesmo site no celular", w: 780, h: 1633 },
          ]} />
          <a className="cs-link tz-focus-ring" href="https://novodash.com" target="_blank" rel="noreferrer" data-cta="case-novodash">Abrir novodash.com</a>
        </section>

        <section className="cs-case" aria-labelledby="case-designer">
          <div className="cs-head">
            <h2 id="case-designer">Assinatura Marca Própria</h2>
            <p>Um diagnóstico que a pessoa responde pelo celular e uma ferramenta interna que transforma um briefing em apresentação pronta.</p>
          </div>
          <div className="cs-diag">
            <div>
              <Image src="/cases/logo-assinatura.png" alt="" width={240} height={244} unoptimized />
              <h3>Doze perguntas, uma por tela</h3>
              <p>A pessoa responde em menos de três minutos e vê quanto falta para terminar. Telas de setembro de 2026.</p>
            </div>
            <Image className="cs-phone" src="/cases/diagnostico-tela-1.webp" alt="Abertura do diagnóstico no celular" width={780} height={1387} sizes="(max-width: 640px) 45vw, 340px" />
            <Image className="cs-phone" src="/cases/diagnostico-pergunta-1.webp" alt="Uma pergunta do diagnóstico, com cinco respostas" width={460} height={818} sizes="(max-width: 640px) 45vw, 340px" />
          </div>
          <div className="cs-sub">
            <h3>A IA não muda o que foi aprovado</h3>
            <p>Cada palavra do slide é comparada com o texto aprovado antes de sair.</p>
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
            <p>Vídeos de produto feitos com IA, sem diária de gravação. Dê o play. São demonstrações nossas, não trabalhos de clientes.</p>
          </div>
          <div className="cs-clips">
            {CLIPS.map((label, i) => (
              <video key={label} src={`/reels/reel-0${i + 1}.mp4`} poster={`/cases/video-0${i + 1}.webp`} controls muted playsInline preload="none" aria-label={label} />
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
