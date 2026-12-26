import type { PhoneApp } from "@/components/cases/AppPhone";
import type { Locale } from "@/i18n/home";

/** Who we have worked with, for the logo row. `case` is that client's slide on /pt/cases. */
export interface Brand {
  name: string;
  /** What the company is, as its own logo or site says. */
  line: Record<Locale, string>;
  logo: string;
  /** Width ÷ height of the logo file, so every logo gets the same visual weight in its circle. */
  aspect: number;
  /** A white logo: "print" turns it black, "dark" gives it a dark circle and keeps its colors. */
  white?: "print" | "dark";
  case?: CaseId;
  href?: string;
}

export type CaseId = "kalidash" | "powerhouse" | "novodash" | "assinatura" | "haylander";

export const BRANDS: Brand[] = [
  { name: "Kalidash", line: { pt: "Consultoria de IA", en: "AI consultancy" }, logo: "/cases/logo-kalidash.svg", aspect: 174 / 27, white: "print", case: "kalidash", href: "https://www.kalidash.com" },
  { name: "Powerhouse Brasil", line: { pt: "Equipe de ciclismo", en: "Cycling team" }, logo: "/cases/marca-powerhouse.webp", aspect: 480 / 278, case: "powerhouse", href: "https://www.powerhousebrasil.com.br" },
  { name: "Embale+", line: { pt: "Embalagens", en: "Packaging" }, logo: "/cases/marca-embale.webp", aspect: 480 / 132 },
  { name: "NovoDash", line: { pt: "Marketing para academias", en: "Marketing for gyms" }, logo: "/cases/marca-novodash.svg", aspect: 2124 / 348, case: "novodash", href: "https://novodash.com" },
  { name: "Kid Stok", line: { pt: "Moda infantil", en: "Children's fashion" }, logo: "/cases/marca-kidstok.webp", aspect: 480 / 385, href: "https://kidstok.com.br/" },
  { name: "Hotel Metrópole", line: { pt: "Hotel", en: "Hotel" }, logo: "/cases/marca-hotel-metropole.webp", aspect: 480 / 275, white: "dark" },
  { name: "Assinatura", line: { pt: "Marca própria", en: "Private label" }, logo: "/cases/marca-assinatura.webp", aspect: 240 / 244, case: "assinatura", href: "https://assinaturamarcapropria.com.br" },
  { name: "Instituto Cultural Vale", line: { pt: "Cultura", en: "Culture" }, logo: "/cases/marca-instituto-vale.webp", aspect: 480 / 167 },
  { name: "Mr. Fit", line: { pt: "Fast-food saudável", en: "Healthy fast food" }, logo: "/cases/marca-mr-fit.webp", aspect: 452 / 480 },
  { name: "Haylander Martins", line: { pt: "Contabilidade", en: "Accounting" }, logo: "/cases/marca-haylander-martins.webp", aspect: 480 / 179, white: "dark", case: "haylander", href: "https://haylandermartinscontabilidade.com" },
  { name: "Rei da Fruta", line: { pt: "Frutas", en: "Fruit" }, logo: "/cases/marca-rei-da-fruta.webp", aspect: 480 / 324 },
  { name: "Queen", line: { pt: "Motel", en: "Motel" }, logo: "/cases/marca-motel-queen.webp", aspect: 480 / 342 },
  { name: "Mega Concursos", line: { pt: "Concursos", en: "Exam prep" }, logo: "/cases/marca-mega-concursos.webp", aspect: 480 / 215 },
  { name: "Zander", line: { pt: "Etiquetas", en: "Labels" }, logo: "/cases/marca-zander.webp", aspect: 480 / 430 },
  { name: "Butikim da Kelly", line: { pt: "Bar", en: "Bar" }, logo: "/cases/marca-butikim-da-kelly.webp", aspect: 480 / 404 },
];

export interface Case {
  id: CaseId;
  name: string;
  about: string;
  delivered: string[];
  /** The panel's color and the ink that reads on it. */
  tone: string;
  ink: string;
  href?: string;
  address?: string;
  mac?: { src: string; alt: string; /** What the address bar says when the screen is not the public site. */ address?: string };
  /** What opens on the phone, in order. Up to three. */
  apps: PhoneApp[];
}

export const CASES: Case[] = [
  {
    id: "kalidash", name: "Kalidash", tone: "#3a2456", ink: "#ffffff",
    about: "Consultoria de IA. Quem chega pelo site cai direto no CRM, e a equipe acompanha até fechar.",
    delivered: ["Site da empresa", "Site do evento", "CRM ligado ao site", "Parceria confirmada para projetos de IA em 2027"],
    href: "https://www.kalidash.com", address: "kalidash.com",
    mac: { src: "/cases/kalidash-crm.webp", alt: "O funil do CRM da Kalidash no computador, com dados de exemplo", address: "CRM Kalidash" },
    apps: [
      { name: "CRM", icon: "/cases/icone-crm.webp", shot: { src: "/cases/app-crm.webp", alt: "O funil do CRM da Kalidash no celular", bar: "#ffffff" }, notice: { title: "Novo contato pelo site", text: "Já está no CRM, em Qualificação." } },
      { name: "Evento", icon: "/cases/icone-kalidash.webp", shot: { src: "/cases/kalidash-evento-celular.webp", alt: "O site do evento da Kalidash no celular", bar: "#0c0814" }, notice: { title: "Nova inscrição", text: "Uma vaga garantida no evento." } },
      { name: "Site", icon: "/cases/icone-kalidash.webp", shot: { src: "/cases/kalidash-celular.webp", alt: "O site da Kalidash no celular", bar: "#ffffff" }, notice: { title: "Formulário enviado", text: "O CRM criou a oportunidade." } },
    ],
  },
  {
    id: "assinatura", name: "Assinatura Marca Própria", tone: "#6b0f27", ink: "#ffffff",
    about: "Quatro projetos com a mesma empresa, do atendimento interno ao palco.",
    delivered: ["Secretária com IA: resume e-mails, cuida das tarefas e escreve a ata", "Designer: cria apresentações e posts com a identidade de cada marca", "Formulário de diagnóstico: doze perguntas, uma por tela", "Palestra sobre TikTok Shop na Farmácia Indiana"],
    href: "https://assinaturamarcapropria.com.br", address: "o site da Assinatura",
    mac: { src: "/cases/designer-computador.webp", alt: "A lista de projetos do Designer no computador, com marcas de exemplo", address: "Designer" },
    apps: [
      { name: "Secretária", icon: "/cases/icone-secretaria.webp", shot: { src: "/cases/app-secretaria.webp", alt: "Conversa de exemplo com a secretária com IA, que resume e-mails e cria tarefas", bar: "#1f2c33" }, notice: { title: "Ata da reunião pronta", text: "Posso salvar no seu Drive?" } },
      { name: "Designer", icon: "/cases/icone-designer.webp", shot: { src: "/cases/app-designer.webp", alt: "A lista de projetos do Designer no celular, com marcas de exemplo", bar: "#ffffff" }, notice: { title: "Apresentação pronta", text: "A IA terminou. Falta a sua revisão." } },
      { name: "Diagnóstico", icon: "/cases/icone-assinatura.webp", shot: { src: "/cases/diagnostico-pergunta-1.webp", alt: "Uma pergunta do diagnóstico, com cinco respostas", bar: "#faf8e9", whole: true }, notice: { title: "Diagnóstico respondido", text: "As doze respostas já chegaram." } },
    ],
  },
  {
    id: "novodash", name: "NovoDash", tone: "#2b2b2e", ink: "#ffffff",
    about: "Marketing para academias de jiu-jitsu nos Estados Unidos. A gente trabalha na infraestrutura de IA da plataforma.",
    delivered: ["Infraestrutura de IA"],
    href: "https://novodash.com", address: "novodash.com",
    mac: { src: "/cases/novodash-site.webp", alt: "Página inicial da NovoDash no computador" },
    apps: [{ name: "NovoDash", icon: "/cases/icone-novodash.webp", shot: { src: "/cases/novodash-celular.webp", alt: "O site da NovoDash no celular", bar: "#ffffff" }, notice: { title: "Infraestrutura de IA", text: "Tudo funcionando na plataforma." } }],
  },
  {
    id: "haylander", name: "Haylander Martins", tone: "#0b3a9e", ink: "#ffffff",
    about: "Contabilidade americana para brasileiros que abrem empresa nos Estados Unidos.",
    delivered: ["Site novo", "Contato direto pelo WhatsApp", "Painel com contatos, conversas e reuniões", "Consultas ao Serpro no mesmo painel"],
    href: "https://haylandermartinscontabilidade.com", address: "haylandermartinscontabilidade.com",
    mac: { src: "/cases/haylander-painel.webp", alt: "O painel da Haylander Martins no computador, com o menu aberto e dados de exemplo", address: "Painel Haylander" },
    apps: [{ name: "Haylander", icon: "/cases/icone-haylander.webp", shot: { src: "/cases/haylander-celular.webp", alt: "O site da Haylander Martins no celular", bar: "#ffffff" }, notice: { title: "Mensagem no WhatsApp", text: "Quero abrir uma LLC. Por onde começo?" } }],
  },
  {
    id: "powerhouse", name: "Powerhouse Brasil", tone: "#f5c800", ink: "#141414",
    about: "Uma equipe de ciclismo com treinos, planos e produtos para vender.",
    delivered: ["Site que apresenta o time", "Loja por categoria", "Busca e carrinho"],
    href: "https://www.powerhousebrasil.com.br", address: "powerhousebrasil.com.br",
    mac: { src: "/cases/oce-site.webp", alt: "Página inicial da Powerhouse Brasil, com um atleta mostrando a medalha" },
    apps: [{ name: "Powerhouse", icon: "/cases/icone-powerhouse.webp", shot: { src: "/cases/oce-loja-celular.webp", alt: "A loja da Powerhouse Brasil no celular", bar: "#fafafa" }, notice: { title: "Novo pedido na loja", text: "Pagamento aprovado." } }],
  },
];
