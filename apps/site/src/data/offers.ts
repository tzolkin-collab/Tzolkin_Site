import { TECH_URL } from "@/data/contact";
import { MIN_MONTHS, money, monthly } from "@/lib/plans";

/**
 * The January 2027 offers on /pt/cases.
 * AI, CRM and technology are explained and sold on TECH_URL, so they carry no price here (Gustavo, 25 Dec 2026).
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
    priceNote: `plano Starter, mínimo de ${MIN_MONTHS} meses`,
    deadline: "Entregas toda semana",
    cta: "Pedir exemplo grátis",
    href: "/pt/start",
  },
  {
    id: "tech",
    name: "Implantação de IA, CRM e tecnologia",
    outcome: "Atendente com IA no WhatsApp, CRM, aplicativos e a infraestrutura por trás deles.",
    includes: ["Cada solução explicada em detalhe", "Demonstrações das telas", "Pedido feito por lá"],
    cta: "Abrir o site de tecnologia",
    href: TECH_URL,
  },
];
