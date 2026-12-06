import { PLATFORMS, type Lead, type TrackId } from "@/lib/lead";
import type { Locale } from "./home";

type Platform = (typeof PLATFORMS)[number];

/** Copy for /start. Platform values sent to /api/lead stay canonical; only their labels change. */
export interface StartCopy {
  meta: { title: string; description: string };
  back: string;
  progress: (step: number, total: number) => string;
  previous: string;
  next: string;
  send: string;
  sending: string;
  optional: string;
  privacy: string;
  steps: {
    offer: { title: string; hint: string; option: Record<TrackId, string> };
    spend: { title: string; hint: string };
    platforms: { title: string; hint: string; label: Record<Platform, string> };
    brand: { title: string; hint: string; brand: string; website: string; websitePlaceholder: string };
    contact: { title: string; hint: string; email: string; note: string; notePlaceholder: string };
  };
  wrong: Partial<Record<keyof Lead, string>>;
  sent: { title: string; body: (offer: string) => string; nextTitle: string; next: [string, string][]; booking: string; home: string };
  mail: { title: string; body: (address: string) => string; again: string; back: string };
}

const same = <T extends string>(list: readonly T[]) => Object.fromEntries(list.map((v) => [v, v])) as unknown as Record<T, string>;

const en: StartCopy = {
  meta: { title: "Request a Test Batch — TZOLKIN", description: "Five short questions. We reply with the scope and the price." },
  back: "Back to offers",
  progress: (step, total) => `${step} of ${total}`,
  previous: "Back",
  next: "Continue",
  send: "Send request",
  sending: "Sending",
  optional: "optional",
  privacy: "No payment now. We use these answers only to reply to you about this request.",
  steps: {
    offer: {
      title: "What do you want to start with?",
      hint: "You can change this later, when we send the scope.",
      option: { "test-batch": "30 ads in five business days. One fixed sprint, no retainer.", "scale-engine": "40 to 60 new ads a month, in weekly sprints." },
    },
    spend: { title: "How much do you spend on ads per month?", hint: "A range is enough. It tells us how many variations make sense for your account." },
    platforms: { title: "Where do the ads run?", hint: "Pick all that apply.", label: same(PLATFORMS) },
    brand: { title: "Which brand is this for?", hint: "The link helps us see the product before we reply.", brand: "Brand or company", website: "Website or product link", websitePlaceholder: "yourbrand.com" },
    contact: { title: "Where do we send the scope and the price?", hint: "We reply by e-mail. No call needed to get the number.", email: "Work e-mail", note: "Anything we should know", notePlaceholder: "The product, the control ad you want to beat, a deadline." },
  },
  wrong: {
    email: "Enter a work e-mail we can reply to.",
    brand: "Tell us the brand or company.",
    spend: "Pick the range closest to your monthly ad spend.",
    platforms: "Pick at least one platform.",
  },
  sent: {
    title: "Request received.",
    body: (offer) => `We reply by e-mail with the scope and the price for your ${offer}.`,
    nextTitle: "What happens next",
    next: [
      ["We reply with scope and price", "For your brand and your platforms. You approve before anything is charged."],
      ["Production starts when you approve", "A Test Batch is delivered in five business days. Scale Engine runs in weekly sprints."],
    ],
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
  meta: { title: "Pedir um Test Batch — TZOLKIN", description: "Cinco perguntas curtas. Respondemos com o escopo e o preço." },
  back: "Voltar às ofertas",
  progress: (step, total) => `${step} de ${total}`,
  previous: "Voltar",
  next: "Continuar",
  send: "Enviar pedido",
  sending: "Enviando",
  optional: "opcional",
  privacy: "Sem pagamento agora. Usamos estas respostas só para responder a este pedido.",
  steps: {
    offer: {
      title: "Por onde você quer começar?",
      hint: "Dá para mudar depois, quando enviarmos o escopo.",
      option: { "test-batch": "30 anúncios em cinco dias úteis. Um sprint fechado, sem mensalidade.", "scale-engine": "De 40 a 60 anúncios novos por mês, em sprints semanais." },
    },
    spend: { title: "Quanto você investe em anúncios por mês?", hint: "Uma faixa basta. Ela indica quantas variações fazem sentido para a sua conta." },
    platforms: { title: "Onde os anúncios rodam?", hint: "Marque todas que usar.", label: { Meta: "Meta", TikTok: "TikTok", "Google / YouTube": "Google / YouTube", Other: "Outra" } },
    brand: { title: "Para qual marca é o pedido?", hint: "O link ajuda a ver o produto antes de responder.", brand: "Marca ou empresa", website: "Site ou link do produto", websitePlaceholder: "suamarca.com" },
    contact: { title: "Para onde enviamos o escopo e o preço?", hint: "Respondemos por e-mail. Não precisa de reunião para saber o valor.", email: "E-mail de trabalho", note: "Algo que devemos saber", notePlaceholder: "O produto, o anúncio de controle que você quer bater, um prazo." },
  },
  wrong: {
    email: "Informe um e-mail de trabalho para a resposta.",
    brand: "Informe a marca ou a empresa.",
    spend: "Escolha a faixa mais próxima do seu investimento mensal.",
    platforms: "Escolha pelo menos uma plataforma.",
  },
  sent: {
    title: "Pedido recebido.",
    body: (offer) => `Respondemos por e-mail com o escopo e o preço do seu ${offer}.`,
    nextTitle: "O que acontece agora",
    next: [
      ["Respondemos com escopo e preço", "Para a sua marca e as suas plataformas. Você aprova antes de qualquer cobrança."],
      ["A produção começa quando você aprova", "O Test Batch é entregue em cinco dias úteis. O Scale Engine roda em sprints semanais."],
    ],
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
