import { TECH_ASK, TECH_URL } from "@/data/contact";
import { money, monthly } from "@/lib/plans";

/**
 * The January 2027 offers on /pt/cases.
 * AI, CRM and technology are explained and sold apart, on TECH_URL, so they carry no price here (Gustavo, 25 Dec 2026).
 * The video price is his own and comes from lib/plans.ts.
 */
export interface Offer {
  id: "videos" | "tech";
  name: string;
  outcome: string;
  includes: string[];
  price?: string;
  priceNote?: string;
  deadline?: string;
  cta: string;
  href: string;
}

export const OFFERS: Offer[] = [
  {
    id: "videos",
    name: "Vídeos e fotos para anúncio",
    outcome: "Dez vídeos e doze imagens por mês, para sempre ter anúncio novo rodando.",
    includes: ["Um exemplo grátis antes de assinar", "Alterações sem custo", "Volume maior baixa o preço por vídeo"],
    price: `${money(monthly("starter", "BR") ?? 0, "BR")} por mês`,
    priceNote: "plano Starter, cancele quando quiser",
    deadline: "Entregas toda semana",
    cta: "Pedir exemplo grátis",
    href: "/pt/start",
  },
  {
    id: "tech",
    name: "Implantação de IA, CRM e tecnologia",
    outcome: "Atendente com IA no WhatsApp, CRM, aplicativos e a infraestrutura por trás deles.",
    includes: TECH_URL ? ["Cada solução explicada em detalhe", "Demonstrações das telas", "Pedido feito por lá"] : ["Feito pela nossa própria fábrica de software", "Projeto separado do plano de marketing"],
    cta: TECH_URL ? "Abrir o site de tecnologia" : "Pedir por e-mail",
    href: TECH_ASK,
  },
];
