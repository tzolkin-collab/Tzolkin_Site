import { money, monthly } from "@/lib/plans";

/**
 * The January 2027 offers on /pt/cases.
 * Prices and deadlines of the two systems: approved by Gustavo for the preview on 25 Dec 2026.
 * After the first 3 clients, the WhatsApp agent goes to R$ 3.900 + R$ 690 a month.
 * The video price is his own and comes from lib/plans.ts.
 */
export interface Offer {
  id: "videos" | "whatsapp" | "crm";
  name: string;
  outcome: string;
  includes: string[];
  price: string;
  priceNote: string;
  deadline: string;
  cta: string;
  href: string;
}

export const OFFERS: Offer[] = [
  {
    id: "videos",
    name: "Vídeos e fotos para anúncio",
    outcome: "Oito vídeos e doze imagens por mês, para sempre ter anúncio novo rodando.",
    includes: ["Um exemplo grátis antes de assinar", "Alterações sem custo", "Volume maior baixa o preço por vídeo"],
    price: `${money(monthly("starter", "BR") ?? 0, "BR")} por mês`,
    priceNote: "plano Starter",
    deadline: "Entregas toda semana",
    cta: "Pedir exemplo grátis",
    href: "/pt/start",
  },
  {
    id: "whatsapp",
    name: "Atendente com IA no WhatsApp",
    outcome: "Responde na hora, faz as perguntas que separam curioso de comprador e marca a reunião na sua agenda.",
    includes: ["Um número e um roteiro de atendimento", "Passa a conversa para uma pessoa quando precisa", "Ajustes do roteiro no primeiro mês"],
    price: "R$ 2.900",
    priceNote: "mais R$ 590 por mês. As tarifas da Meta são à parte",
    deadline: "Entrega em 10 dias úteis",
    cta: "Quero o atendente",
    href: "/pt/start?for=system&need=whatsapp",
  },
  {
    id: "crm",
    name: "Site com CRM",
    outcome: "O contato preenche o formulário do site e já aparece no funil, com dono, tarefa e origem.",
    includes: ["Site de até cinco páginas", "Funil, contatos e tarefas", "Medição de campanha até a venda"],
    price: "A partir de R$ 7.900",
    priceNote: "mais R$ 590 por mês",
    deadline: "Entrega em 30 dias úteis",
    cta: "Quero o site com CRM",
    href: "/pt/start?for=system&need=crm",
  },
];
