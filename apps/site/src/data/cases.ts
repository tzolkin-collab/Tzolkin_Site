import type { PhoneShot } from "@/components/cases/Devices";

/** Who we have worked with. `case` jumps to that client's slide; the others open the client's own site. */
export interface Brand {
  name: string;
  line: string;
  logo: string;
  /** Width ÷ height of the logo file, so every logo gets the same visual weight in its circle. */
  aspect: number;
  /** The file is white: print it black. */
  white?: boolean;
  case?: CaseId;
  href?: string;
}

export type CaseId = "kalidash" | "powerhouse" | "novodash" | "assinatura";

export const BRANDS: Brand[] = [
  { name: "Kalidash", line: "Consultoria de IA", logo: "/cases/logo-kalidash.svg", aspect: 174 / 27, white: true, case: "kalidash" },
  { name: "Powerhouse Brasil", line: "Equipe de ciclismo", logo: "/cases/marca-powerhouse.webp", aspect: 480 / 278, case: "powerhouse" },
  { name: "NovoDash", line: "Marketing para academias", logo: "/cases/marca-novodash.svg", aspect: 2124 / 348, case: "novodash" },
  { name: "Assinatura", line: "Marca própria", logo: "/cases/marca-assinatura.webp", aspect: 240 / 244, case: "assinatura" },
  { name: "Kid Stok", line: "Franquia de moda infantil", logo: "/cases/marca-kidstok.webp", aspect: 480 / 385, href: "https://kidstok.com.br/" },
  { name: "Instituto Cultural Vale", line: "Parceria", logo: "/cases/marca-instituto-vale.webp", aspect: 480 / 167 },
  { name: "Mr. Fit", line: "Parceria", logo: "/cases/marca-mr-fit.webp", aspect: 452 / 480, href: "https://www.mrfit.com.br/" },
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
