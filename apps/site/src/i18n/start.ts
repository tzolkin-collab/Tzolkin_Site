import { PLATFORMS, SPEND, type Lead } from "@/lib/lead";
import type { Locale } from "./home";

type Spend = (typeof SPEND)[number];
type Platform = (typeof PLATFORMS)[number];

/** Copy for /start. The values sent to /api/lead stay canonical (English); only labels change. */
export interface StartCopy {
  meta: { title: string; description: string };
  back: string;
  kicker: string;
  title: string;
  lead: string;
  nextTitle: string;
  next: [string, string][];
  preferMail: string;
  form: {
    want: string;
    email: string;
    brand: string;
    website: string;
    optional: string;
    websitePlaceholder: string;
    spend: string;
    spendLabel: Record<Spend, string>;
    platforms: string;
    platformLabel: Record<Platform, string>;
    note: string;
    notePlaceholder: string;
    request: (offer: string) => string;
    sending: string;
    privacy: string;
    wrong: Partial<Record<keyof Lead, string>>;
  };
  sent: { title: string; body: (offer: string) => string; booking: string; home: string };
  mail: { title: string; body: (address: string) => string; again: string; back: string };
}

const same = <T extends string>(list: readonly T[]) => Object.fromEntries(list.map((v) => [v, v])) as unknown as Record<T, string>;

const en: StartCopy = {
  meta: { title: "Request a Test Batch — TZOLKIN", description: "Tell us the brand, the ad spend and where the ads run. We reply with the scope and the price." },
  back: "Back to offers",
  kicker: "Start",
  title: "Tell us what you sell and where you run it.",
  lead: "We reply with a fixed scope and a price. No call needed to get the number.",
  nextTitle: "What happens next",
  next: [
    ["You send this request", "Five answers. It takes about a minute."],
    ["We reply with scope and price", "By e-mail, for your brand and your platforms. You approve before anything is charged."],
    ["Production starts when you approve", "A Test Batch is delivered in five business days. Scale Engine runs in weekly sprints."],
  ],
  preferMail: "Prefer e-mail?",
  form: {
    want: "What you want",
    email: "Work e-mail",
    brand: "Brand or company",
    website: "Website or product link",
    optional: "optional",
    websitePlaceholder: "yourbrand.com",
    spend: "Monthly ad spend",
    spendLabel: same(SPEND),
    platforms: "Where the ads run",
    platformLabel: same(PLATFORMS),
    note: "Anything we should know",
    notePlaceholder: "The product, the control ad you want to beat, a deadline.",
    request: (offer) => `Request ${offer}`,
    sending: "Sending",
    privacy: "No payment now. We use these answers only to reply to you about this request.",
    wrong: {
      email: "Enter a work e-mail we can reply to.",
      brand: "Tell us the brand or company.",
      spend: "Pick the range closest to your monthly ad spend.",
      platforms: "Pick at least one platform.",
    },
  },
  sent: {
    title: "Request received.",
    body: (offer) => `We reply by e-mail with the scope and the price for your ${offer}. Nothing is charged until you approve it.`,
    booking: "Pick a time to talk",
    home: "Back to the site",
  },
  mail: {
    title: "One more step: send the e-mail.",
    body: (address) => `We could not save your request here, so your answers were placed in a new e-mail to ${address}. Press send in your e-mail app to finish.`,
    again: "Open the e-mail again",
    back: "Back to the form",
  },
};

const pt: StartCopy = {
  meta: { title: "Pedir um Test Batch — TZOLKIN", description: "Conte a marca, o investimento em anúncios e onde eles rodam. Respondemos com o escopo e o preço." },
  back: "Voltar às ofertas",
  kicker: "Começar",
  title: "Conte o que você vende e onde anuncia.",
  lead: "Respondemos com escopo fechado e preço. Não precisa de reunião para saber o valor.",
  nextTitle: "O que acontece depois",
  next: [
    ["Você envia este pedido", "Cinco respostas. Leva cerca de um minuto."],
    ["Respondemos com escopo e preço", "Por e-mail, para a sua marca e as suas plataformas. Você aprova antes de qualquer cobrança."],
    ["A produção começa quando você aprova", "O Test Batch é entregue em cinco dias úteis. O Scale Engine roda em sprints semanais."],
  ],
  preferMail: "Prefere e-mail?",
  form: {
    want: "O que você quer",
    email: "E-mail de trabalho",
    brand: "Marca ou empresa",
    website: "Site ou link do produto",
    optional: "opcional",
    websitePlaceholder: "suamarca.com",
    spend: "Investimento mensal em anúncios",
    spendLabel: { "Under $10k": "Até US$ 10 mil", "$10k–$50k": "US$ 10–50 mil", "$50k–$200k": "US$ 50–200 mil", "Over $200k": "Acima de US$ 200 mil" },
    platforms: "Onde os anúncios rodam",
    platformLabel: { Meta: "Meta", TikTok: "TikTok", "Google / YouTube": "Google / YouTube", Other: "Outra" },
    note: "Algo que devemos saber",
    notePlaceholder: "O produto, o anúncio de controle que você quer bater, um prazo.",
    request: (offer) => `Pedir ${offer}`,
    sending: "Enviando",
    privacy: "Sem pagamento agora. Usamos estas respostas só para responder a este pedido.",
    wrong: {
      email: "Informe um e-mail de trabalho para a resposta.",
      brand: "Informe a marca ou a empresa.",
      spend: "Escolha a faixa mais próxima do seu investimento mensal.",
      platforms: "Escolha pelo menos uma plataforma.",
    },
  },
  sent: {
    title: "Pedido recebido.",
    body: (offer) => `Respondemos por e-mail com o escopo e o preço do seu ${offer}. Nada é cobrado antes da sua aprovação.`,
    booking: "Escolher um horário para conversar",
    home: "Voltar ao site",
  },
  mail: {
    title: "Falta um passo: enviar o e-mail.",
    body: (address) => `Não conseguimos salvar o pedido aqui, então suas respostas foram colocadas em um novo e-mail para ${address}. Aperte enviar no seu aplicativo de e-mail para concluir.`,
    again: "Abrir o e-mail de novo",
    back: "Voltar ao formulário",
  },
};

export const startCopy: Record<Locale, StartCopy> = { en, pt };
