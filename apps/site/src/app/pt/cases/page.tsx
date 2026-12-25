import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./cases.css";
import { TzolkinLogo } from "@/components/ui/TzolkinLogo";
import { EMAIL_CONTACT, SOCIAL, whatsappLink } from "@/data/contact";
import { OFFERS } from "@/data/offers";

export const metadata: Metadata = {
  title: "Cases — TZOLKIN",
  description: "Sites, CRMs, sistemas com IA e criativos que a Tzolkin construiu, com o que foi entregue em cada um e quanto custa fazer o seu.",
  alternates: { canonical: "/pt/cases" },
};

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
          <h1>O que a gente construiu e está em uso.</h1>
          <p>Veja o que foi entregue para cada cliente. No fim da página estão o preço e o prazo para fazer o seu.</p>
        </section>

        <section id="trabalhos" className="cs-case" aria-labelledby="case-kalidash">
          <div className="cs-head">
            <h2 id="case-kalidash">Kalidash</h2>
            <p>A consultoria de IA precisava de um site que vendesse e de um lugar para cuidar de cada contato que ele trouxesse. Fizemos os dois, ligados um no outro.</p>
          </div>
          <div className="cs-stage">
            <Image className="cs-site" src="/cases/kalidash-site.webp" alt="Página inicial do site da Kalidash" width={1920} height={1013} sizes="(max-width: 900px) 100vw, 1240px" priority />
            <figure className="cs-crm">
              <Image src="/cases/kalidash-crm.webp" alt="Funil do CRM da Kalidash, com oportunidades em qualificação, proposta e negociação" width={816} height={300} sizes="(max-width: 900px) 100vw, 816px" />
              <figcaption>O funil que recebe os contatos do site. Dados de exemplo.</figcaption>
            </figure>
          </div>
          <dl className="cs-facts">
            <div><dt>Site</dt><dd>Páginas de serviço, blog e formulários que a própria equipe edita.</dd></div>
            <div><dt>CRM</dt><dd>Funil, tarefas, pessoas e empresas, com permissão para administração, gerência e vendas.</dd></div>
            <div><dt>Treinamento</dt><dd>Séries em vídeo que ensinam a equipe a usar cada parte do painel.</dd></div>
          </dl>
          <a className="cs-link tz-focus-ring" href="https://www.kalidash.com" target="_blank" rel="noreferrer" data-cta="case-kalidash">Abrir kalidash.com</a>
        </section>

        <section className="cs-case cs-split" aria-labelledby="case-designer">
          <div className="cs-head">
            <h2 id="case-designer">Assinatura Marca Própria</h2>
            <p>Uma ferramenta interna que transforma um briefing em apresentação pronta, com a cara de cada marca. O difícil não era gerar slides. Era impedir a IA de inventar.</p>
          </div>
          <div>
            <h3 className="cs-rules-title">O que a IA é obrigada a respeitar</h3>
            <ol className="cs-rules">
              <li><strong>O texto aprovado</strong><span>É conferido palavra por palavra depois da geração.</span></li>
              <li><strong>A foto real</strong><span>Entra como arquivo. Nenhum rosto passa pela IA.</span></li>
              <li><strong>Logo, cores e fontes</strong><span>Vêm da ficha da marca, e de nenhum outro lugar.</span></li>
              <li><strong>A revisão</strong><span>Com pendência aberta, a peça não publica nem exporta.</span></li>
            </ol>
          </div>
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
            <p>Escopo fechado, com preço e prazo antes de começar. Se o seu caso for outro, conte no pedido e a gente responde com o valor.</p>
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
                  <p className="tz-tabular">{o.price}</p>
                  <p>{o.priceNote}</p>
                  <p>{o.deadline}</p>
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
