import type { PhoneShot } from "@/components/cases/Devices";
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

export type CaseId = "kalidash" | "powerhouse" | "novodash" | "assinatura";

export const BRANDS: Brand[] = [
  { name: "Kalidash", line: { pt: "Consultoria de IA", en: "AI consultancy" }, logo: "/cases/logo-kalidash.svg", aspect: 174 / 27, white: "print", case: "kalidash", href: "https://www.kalidash.com" },
  { name: "Powerhouse Brasil", line: { pt: "Equipe de ciclismo", en: "Cycling team" }, logo: "/cases/marca-powerhouse.webp", aspect: 480 / 278, case: "powerhouse", href: "https://www.powerhousebrasil.com.br" },
  { name: "Embale+", line: { pt: "Embalagens", en: "Packaging" }, logo: "/cases/marca-embale.webp", aspect: 480 / 132 },
  { name: "NovoDash", line: { pt: "Marketing para academias", en: "Marketing for gyms" }, logo: "/cases/marca-novodash.svg", aspect: 2124 / 348, case: "novodash", href: "https://novodash.com" },
  { name: "Kid Stok", line: { pt: "Moda infantil", en: "Children's fashion" }, logo: "/cases/marca-kidstok.webp", aspect: 480 / 385, href: "https://kidstok.com.br/" },
  { name: "Hotel Metrópole", line: { pt: "Hotel", en: "Hotel" }, logo: "/cases/marca-hotel-metropole.webp", aspect: 480 / 275, white: "dark" },
  { name: "Assinatura", line: { pt: "Marca própria", en: "Private label" }, logo: "/cases/marca-assinatura.webp", aspect: 240 / 244, case: "assinatura", href: "https://assinaturamarcapropria.com.br" },
  { name: "Instituto Cultural Vale", line: { pt: "Cultura", en: "Culture" }, logo: "/cases/marca-instituto-vale.webp", aspect: 480 / 167 },
  { name: "Mr. Fit", line: { pt: "Fast-food saudável", en: "Healthy fast food" }, logo: "/cases/marca-mr-fit.webp", aspect: 452 / 480, href: "https://www.mrfit.com.br/" },
  { name: "Haylander Martins", line: { pt: "Contabilidade", en: "Accounting" }, logo: "/cases/marca-haylander-martins.webp", aspect: 480 / 179, white: "dark" },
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
  mac?: { src: string; alt: string };
  phones: PhoneShot[];
}

export const CASES: Case[] = [
  {
    id: "kalidash", name: "Kalidash", tone: "#3a2456", ink: "#ffffff",
    about: "Precisava de um site que vendesse e de um lugar para cuidar de cada contato que ele trouxesse.",
    delivered: ["Site novo", "CRM ligado ao site", "Painel com acesso por função", "Vídeos que ensinam a equipe a usar"],
    href: "https://www.kalidash.com", address: "kalidash.com",
    mac: { src: "/cases/kalidash-inicio.webp", alt: "Página inicial do site da Kalidash no computador" },
    phones: [{ src: "/cases/kalidash-celular.webp", alt: "O site da Kalidash no celular", bar: "#ffffff" }],
  },
  {
    id: "powerhouse", name: "Powerhouse Brasil", tone: "#f5c800", ink: "#141414",
    about: "Uma equipe de ciclismo com treinos, planos e produtos para vender.",
    delivered: ["Site que apresenta o time", "Loja por categoria", "Busca e carrinho"],
    href: "https://www.powerhousebrasil.com.br", address: "powerhousebrasil.com.br",
    mac: { src: "/cases/oce-site.webp", alt: "Página inicial da Powerhouse Brasil, com um atleta mostrando a medalha" },
    phones: [{ src: "/cases/oce-loja-celular.webp", alt: "A loja da Powerhouse Brasil no celular", bar: "#fafafa" }],
  },
  {
    id: "novodash", name: "NovoDash", tone: "#2b2b2e", ink: "#ffffff",
    about: "Marketing para academias de jiu-jitsu nos Estados Unidos. Trabalhamos no desenvolvimento da plataforma.",
    delivered: [],
    href: "https://novodash.com", address: "novodash.com",
    mac: { src: "/cases/novodash-site.webp", alt: "Página inicial da NovoDash no computador" },
    phones: [{ src: "/cases/novodash-celular.webp", alt: "O site da NovoDash no celular", bar: "#ffffff" }],
  },
  {
    id: "assinatura", name: "Assinatura Marca Própria", tone: "#6b0f27", ink: "#ffffff",
    about: "Um diagnóstico que a pessoa responde pelo celular e uma ferramenta interna que transforma o briefing em apresentação.",
    delivered: ["Doze perguntas, uma por tela", "Menos de três minutos para responder", "Cada slide conferido com o texto aprovado"],
    phones: [
      { src: "/cases/diagnostico-tela-1.webp", alt: "Abertura do diagnóstico no celular", bar: "#faf8e9", whole: true },
      { src: "/cases/diagnostico-pergunta-1.webp", alt: "Uma pergunta do diagnóstico, com cinco respostas", bar: "#faf8e9", whole: true },
    ],
  },
];
