import type { Metadata } from "next";
import Link from "next/link";
import "../cases/cases.css";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { TzolkinLogo, TzolkinName } from "@/components/ui/TzolkinLogo";
import { EMAIL_CONTACT, SOCIAL, TECH_INFO, whatsappLink } from "@/data/contact";

/** The link for every bio: tzolkin.cloud/pt/links?de=instagram. The origin follows the visit into the request. */
export const metadata: Metadata = {
  title: "TZOLKIN — Links",
  description: "Veja os cases, peça um exemplo grátis ou fale com a Tzolkin.",
  alternates: { canonical: "/pt/links" },
};

const ITEMS = [
  { href: "/pt/start", id: "sample", title: "Pedir um exemplo grátis", line: "Um vídeo ou uma foto feitos para o seu negócio" },
  { href: TECH_INFO, id: "tech", title: "IA, CRM e tecnologia", line: "Atendente no WhatsApp, sistemas e aplicativos" },
  { href: "/pt/cases", id: "cases", title: "Ver os cases", line: "O que a gente já construiu" },
];

export default function LinksPage() {
  const whatsapp = whatsappLink("Oi! Vim pelas redes da Tzolkin.");
  return (
    <main className="cs cs-links">
      <div className="cs-links-top">
        <span className="tz-wordmark cs-brand">
          <TzolkinLogo className="h-4 w-auto shrink-0" />
          <span><TzolkinName /></span>
        </span>
        <ThemeToggle locale="pt" />
      </div>
      <h1>Criativos, atendimento e sistemas com IA para quem vende.</h1>
      <ul className="cs-links-list">
        {ITEMS.map((i) => (
          <li key={i.id}>
            <Link href={i.href} className="tz-focus-ring" data-cta={`links-${i.id}`}>
              <span><strong>{i.title}</strong><span>{i.line}</span></span>
              <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" /></svg>
            </Link>
          </li>
        ))}
      </ul>
      <div className="cs-links-foot">
        {whatsapp && <a className="cs-link tz-focus-ring" href={whatsapp} target="_blank" rel="noreferrer" data-cta="links-chat">WhatsApp</a>}
        <a className="cs-link tz-focus-ring" href={`mailto:${EMAIL_CONTACT}`}>{EMAIL_CONTACT}</a>
        {SOCIAL.map((n) => <a key={n.id} className="cs-link tz-focus-ring" href={n.url} target="_blank" rel="noreferrer">{n.name}</a>)}
      </div>
    </main>
  );
}
