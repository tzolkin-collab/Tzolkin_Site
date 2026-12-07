import type { Segment } from "@/lib/lead";
import type { Locale } from "./home";

interface QuestionCopy {
  title: string;
  hint: string;
  /** Label per option id (ids live in lib/lead.ts). */
  option: Record<string, string>;
}

/** Copy for /start. Ids sent to /api/lead stay canonical; only the words change. */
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
  segment: { title: string; hint: string; option: Record<Segment, { title: string; sub: string }> };
  /** Keyed by question id. */
  questions: Record<string, QuestionCopy>;
  brand: Record<Segment, { title: string; hint: string; brand: string; website: string; websitePlaceholder: string }>;
  contact: { title: string; hint: string; email: string; note: string; notePlaceholder: Record<Segment, string> };
  /** The store question of people who sell online: its address, what we found there and the plan that follows. */
  store: {
    yesSub: string;
    noSub: string;
    url: string;
    placeholder: string;
    analyze: string;
    analyzing: string;
    again: string;
    failed: string;
    platform: string;
    unknown: string;
    noCount: string;
    products: string;
    meta: string;
    google: string;
    tiktok: string;
    found: string;
    missing: string;
    recTitle: string;
    because: (reasons: string[]) => string;
    reasons: Record<"spend" | "nostore" | "nopixel" | "catalog", string>;
  };
  plan: { title: string; hint: string; recommended: string; perVideo: string; month: (videos: number, statics: number) => string; onDemand: string; enterprise: string; unsure: string; unsureSub: string };
  /** Keyed by field or question id. */
  wrong: Record<string, string>;
  /** The side panel that fills in as the visitor answers. `short` is keyed by question id. */
  summary: {
    title: string;
    answered: (done: number, total: number) => string;
    business: string;
    plan: string;
    name: string;
    email: string;
    short: Record<string, string>;
    edit: (label: string) => string;
    notes: string[];
    keys: string;
  };
  didYouMean: (email: string) => string;
  sent: { title: string; body: string; nextTitle: string; next: [string, string][]; booking: string; home: string };
  mail: { title: string; body: (address: string) => string; again: string; back: string };
}

const en: StartCopy = {
  meta: { title: "Request creatives — TZOLKIN", description: "A few short questions about your business. We reply with the scope and the price." },
  back: "Back to the site",
  progress: (step, total) => `${step} of ${total}`,
  previous: "Back",
  next: "Continue",
  send: "Send request",
  sending: "Sending",
  optional: "optional",
  privacy: "No payment now. We use these answers only to reply to you about this request.",
  segment: {
    title: "What do you do?",
    hint: "The next questions change with your answer.",
    option: {
      online: { title: "I sell online", sub: "Ads and creatives for a store or an offer" },
      realestate: { title: "I sell real estate", sub: "Developments, homes and rentals" },
      youtube: { title: "I make YouTube videos", sub: "A channel that needs to publish more" },
      local: { title: "I run a physical business", sub: "A store, a factory, a restaurant" },
    },
  },
  questions: {
    store: {
      title: "Do you already have an online store?",
      hint: "If you do, we look at it right now and suggest a plan.",
      option: { yes: "I already have a store", no: "Not yet" },
    },
    storeUrl: {
      title: "What is your store's address?",
      hint: "Optional. Paste it and we look at your store right now, then suggest a plan.",
      option: {},
    },
    spend: {
      title: "How much do you spend on ads per month?",
      hint: "A range is enough. It tells us how many variations make sense for your account.",
      option: { s1: "Under $10k", s2: "$10k–$50k", s3: "$50k–$200k", s4: "Over $200k" },
    },
    platforms: { title: "Where do the ads run?", hint: "Pick all that apply.", option: { meta: "Meta", tiktok: "TikTok", google: "Google / YouTube", other: "Other" } },
    sells: { title: "What do you sell?", hint: "Pick all that apply.", option: { launches: "New developments", ready: "Ready homes", rentals: "Rentals" } },
    listings: {
      title: "How many properties do you advertise per month?",
      hint: "A range is enough. It sets how many videos and images we plan.",
      option: { l1: "1 to 5", l2: "6 to 20", l3: "More than 20" },
    },
    needs: {
      title: "What does the channel need?",
      hint: "Pick all that apply.",
      option: { thumbnails: "Thumbnails", intros: "Intros and stings", broll: "Scenes and B-roll", shorts: "Shorts" },
    },
    cadence: { title: "How many videos do you publish per month?", hint: "Count long videos only. A range is enough.", option: { c1: "1 to 4", c2: "5 to 12", c3: "13 or more" } },
    kind: {
      title: "What kind of business is it?",
      hint: "Pick the closest one.",
      option: { store: "Store", factory: "Factory", food: "Restaurant or food", service: "Local service" },
    },
    promote: {
      title: "What do you want to show?",
      hint: "Pick all that apply.",
      option: { products: "The products", place: "The place", offers: "Offers and sales", brand: "The brand" },
    },
  },
  brand: {
    online: { title: "Which brand is this for?", hint: "The link helps us see the product before we reply.", brand: "Brand or company", website: "Store or product link", websitePlaceholder: "yourbrand.com" },
    realestate: { title: "Which company is this for?", hint: "The link helps us see the properties before we reply.", brand: "Agency, developer or your name", website: "Site or listings link", websitePlaceholder: "youragency.com" },
    youtube: { title: "Which channel is this for?", hint: "The link lets us watch a few videos before we reply.", brand: "Channel name", website: "Channel link", websitePlaceholder: "youtube.com/@yourchannel" },
    local: { title: "Which business is this for?", hint: "A site or a social profile helps us see the place before we reply.", brand: "Business name", website: "Site or Instagram", websitePlaceholder: "instagram.com/yourbusiness" },
  },
  contact: {
    title: "Where do we send the scope and the price?",
    hint: "We reply by e-mail. No call needed to get the number.",
    email: "E-mail",
    note: "Anything we should know",
    notePlaceholder: {
      online: "The product, the control ad you want to beat, a deadline.",
      realestate: "The development, the city, a launch date.",
      youtube: "The subject of the channel, a reference you like, a deadline.",
      local: "What you sell, the city, a date you are working towards.",
    },
  },
  store: {
    yesSub: "Next we ask for the address, if you want us to take a look",
    noSub: "We build it: the website with checkout comes with the plan",
    url: "Store address",
    placeholder: "yourstore.com",
    analyze: "Look at my store",
    analyzing: "Looking at your store…",
    again: "Look again",
    failed: "We could not open that address. Check the link, or continue without it.",
    platform: "Platform",
    unknown: "Not identified",
    noCount: "Not public",
    products: "Products in the catalog",
    meta: "Meta Pixel",
    google: "Google (Analytics or Tag Manager)",
    tiktok: "TikTok Pixel",
    found: "Installed",
    missing: "Not found",
    recTitle: "Suggested plan",
    because: (reasons) => (reasons.length ? `${reasons.join("; ")}. You choose in the next step.` : "You choose in the next step."),
    reasons: {
      spend: "Based on what you spend on ads",
      nostore: "it includes the website with checkout",
      nopixel: "funnel tagging covers the pixel that is missing",
      catalog: "your catalog is large enough for more videos",
    },
  },
  plan: {
    recommended: "Suggested for you",
    title: "Which plan fits best?",
    hint: "You can change it later. Not sure? We help you choose when we reply.",
    perVideo: "per video",
    month: (videos, statics) => `${videos} videos + ${statics} statics a month`,
    onDemand: "On demand",
    enterprise: "More volume, custom quote",
    unsure: "Not sure yet",
    unsureSub: "We suggest one from your answers",
  },
  wrong: {
    plan: "Pick a plan, or Not sure yet.",
    store: "Tell us whether you already have a store.",
    segment: "Pick the option closest to what you do.",
    email: "Enter an e-mail we can reply to.",
    brand: "Tell us the name.",
    spend: "Pick the range closest to your monthly ad spend.",
    platforms: "Pick at least one platform.",
    sells: "Pick at least one option.",
    listings: "Pick the closest range.",
    needs: "Pick at least one option.",
    cadence: "Pick the closest range.",
    kind: "Pick the closest option.",
    promote: "Pick at least one option.",
  },
  summary: {
    title: "Your request",
    answered: (done, total) => `${done} of ${total} answered`,
    business: "Business",
    plan: "Plan",
    name: "Name",
    email: "Reply to",
    short: { store: "Store", storeUrl: "Address", spend: "Ad spend", platforms: "Platforms", sells: "Sells", listings: "Properties a month", needs: "Needs", cadence: "Videos a month", kind: "Type", promote: "Shows" },
    edit: (label) => `Change: ${label}`,
    notes: ["No payment now.", "We reply by e-mail with the scope and the price.", "You approve before anything starts."],
    keys: "Number keys choose an answer. Enter continues.",
  },
  didYouMean: (email) => `Did you mean ${email}?`,
  sent: {
    title: "Request received.",
    body: "We reply by e-mail with the scope and the price.",
    nextTitle: "What happens next",
    next: [
      ["We reply with scope and price", "Written for your business and what you told us. You approve before anything is charged."],
      ["Production starts when you approve", "The delivery date is agreed before we start."],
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
  meta: { title: "Pedir criativos — TZOLKIN", description: "Algumas perguntas curtas sobre o seu negócio. Respondemos com o escopo e o preço." },
  back: "Voltar ao site",
  progress: (step, total) => `${step} de ${total}`,
  previous: "Voltar",
  next: "Continuar",
  send: "Enviar pedido",
  sending: "Enviando",
  optional: "opcional",
  privacy: "Sem pagamento agora. Usamos estas respostas só para responder a este pedido.",
  segment: {
    title: "Você faz o quê?",
    hint: "As próximas perguntas mudam conforme a sua resposta.",
    option: {
      online: { title: "Vendo na internet", sub: "Anúncios e criativos para loja ou oferta" },
      realestate: { title: "Vendo imóveis", sub: "Lançamentos, imóveis prontos e locação" },
      youtube: { title: "Faço vídeo para o YouTube", sub: "Um canal que precisa publicar mais" },
      local: { title: "Tenho um negócio físico", sub: "Loja, fábrica, restaurante" },
    },
  },
  questions: {
    store: {
      title: "Você já tem loja online?",
      hint: "Se tiver, a gente olha a sua loja agora e já te indica um plano.",
      option: { yes: "Já tenho loja", no: "Ainda não tenho" },
    },
    storeUrl: {
      title: "Qual o endereço da sua loja?",
      hint: "É opcional. Se você colar, a gente olha a sua loja agora e já te indica um plano.",
      option: {},
    },
    spend: {
      title: "Quanto você investe em anúncios por mês?",
      hint: "Uma faixa basta. Ela indica quantas variações fazem sentido para a sua conta.",
      option: { s1: "Até R$ 10 mil", s2: "R$ 10–50 mil", s3: "R$ 50–200 mil", s4: "Acima de R$ 200 mil" },
    },
    platforms: { title: "Onde os anúncios rodam?", hint: "Marque todas que usar.", option: { meta: "Meta", tiktok: "TikTok", google: "Google / YouTube", other: "Outra" } },
    sells: { title: "O que você vende?", hint: "Marque todos que valerem.", option: { launches: "Lançamentos", ready: "Imóveis prontos", rentals: "Locação" } },
    listings: {
      title: "Quantos imóveis você anuncia por mês?",
      hint: "Uma faixa basta. Ela define quantos vídeos e imagens planejamos.",
      option: { l1: "De 1 a 5", l2: "De 6 a 20", l3: "Mais de 20" },
    },
    needs: {
      title: "Do que o canal precisa?",
      hint: "Marque todos que valerem.",
      option: { thumbnails: "Thumbnails", intros: "Aberturas e vinhetas", broll: "Cenas e B-roll", shorts: "Shorts" },
    },
    cadence: { title: "Quantos vídeos você publica por mês?", hint: "Conte só os vídeos longos. Uma faixa basta.", option: { c1: "De 1 a 4", c2: "De 5 a 12", c3: "13 ou mais" } },
    kind: {
      title: "Que tipo de negócio é?",
      hint: "Escolha o mais próximo.",
      option: { store: "Loja", factory: "Fábrica", food: "Restaurante ou alimentação", service: "Serviço local" },
    },
    promote: {
      title: "O que você quer mostrar?",
      hint: "Marque todos que valerem.",
      option: { products: "Os produtos", place: "O espaço", offers: "Ofertas e promoções", brand: "A marca" },
    },
  },
  brand: {
    online: { title: "Para qual marca é o pedido?", hint: "O link ajuda a ver o produto antes de responder.", brand: "Marca ou empresa", website: "Link da loja ou do produto", websitePlaceholder: "suamarca.com.br" },
    realestate: { title: "Para qual empresa é o pedido?", hint: "O link ajuda a ver os imóveis antes de responder.", brand: "Imobiliária, incorporadora ou seu nome", website: "Site ou link dos imóveis", websitePlaceholder: "suaimobiliaria.com.br" },
    youtube: { title: "Para qual canal é o pedido?", hint: "Com o link, assistimos a alguns vídeos antes de responder.", brand: "Nome do canal", website: "Link do canal", websitePlaceholder: "youtube.com/@seucanal" },
    local: { title: "Para qual negócio é o pedido?", hint: "Um site ou perfil ajuda a ver o lugar antes de responder.", brand: "Nome do negócio", website: "Site ou Instagram", websitePlaceholder: "instagram.com/seunegocio" },
  },
  contact: {
    title: "Para onde enviamos o escopo e o preço?",
    hint: "Respondemos por e-mail. Não precisa de reunião para saber o valor.",
    email: "E-mail",
    note: "Algo que devemos saber",
    notePlaceholder: {
      online: "O produto, o anúncio de controle que você quer bater, um prazo.",
      realestate: "O empreendimento, a cidade, a data do lançamento.",
      youtube: "O assunto do canal, uma referência de que você gosta, um prazo.",
      local: "O que você vende, a cidade, uma data importante.",
    },
  },
  store: {
    yesSub: "No próximo passo você cola o endereço, se quiser que a gente olhe",
    noSub: "A gente monta: o site com checkout já vem no plano",
    url: "Endereço da loja",
    placeholder: "sualoja.com.br",
    analyze: "Analisar minha loja",
    analyzing: "Olhando a sua loja…",
    again: "Analisar de novo",
    failed: "Não conseguimos abrir esse endereço. Confira o link, ou continue sem a análise.",
    platform: "Plataforma",
    unknown: "Não identificada",
    noCount: "Não divulgado",
    products: "Produtos no catálogo",
    meta: "Pixel da Meta",
    google: "Google (Analytics ou Tag Manager)",
    tiktok: "Pixel do TikTok",
    found: "Instalado",
    missing: "Não encontrado",
    recTitle: "Plano indicado",
    because: (reasons) => (reasons.length ? `${reasons.join("; ")}. No próximo passo você escolhe.` : "No próximo passo você escolhe."),
    reasons: {
      spend: "Pelo quanto você investe em anúncio",
      nostore: "já inclui o site com checkout",
      nopixel: "o tagueamento do funil resolve o pixel que falta",
      catalog: "seu catálogo é grande o bastante para mais vídeos",
    },
  },
  plan: {
    recommended: "Indicado para você",
    title: "Qual plano faz mais sentido?",
    hint: "Dá para trocar depois. Se não souber, a gente te ajuda a escolher na resposta.",
    perVideo: "por vídeo",
    month: (videos, statics) => `${videos} vídeos + ${statics} estáticos por mês`,
    onDemand: "Sob demanda",
    enterprise: "Mais volume, sob orçamento",
    unsure: "Ainda não sei",
    unsureSub: "A gente sugere um pelas suas respostas",
  },
  wrong: {
    plan: "Escolha um plano, ou Ainda não sei.",
    store: "Conte se você já tem loja.",
    segment: "Escolha a opção mais próxima do que você faz.",
    email: "Informe um e-mail para a resposta.",
    brand: "Informe o nome.",
    spend: "Escolha a faixa mais próxima do seu investimento mensal.",
    platforms: "Escolha pelo menos uma plataforma.",
    sells: "Escolha pelo menos uma opção.",
    listings: "Escolha a faixa mais próxima.",
    needs: "Escolha pelo menos uma opção.",
    cadence: "Escolha a faixa mais próxima.",
    kind: "Escolha a opção mais próxima.",
    promote: "Escolha pelo menos uma opção.",
  },
  summary: {
    title: "Seu pedido",
    answered: (done, total) => `${done} de ${total} respondidas`,
    business: "Negócio",
    plan: "Plano",
    name: "Nome",
    email: "Resposta para",
    short: { store: "Loja", storeUrl: "Endereço", spend: "Investimento", platforms: "Plataformas", sells: "Vende", listings: "Imóveis por mês", needs: "Precisa de", cadence: "Vídeos por mês", kind: "Tipo", promote: "Mostra" },
    edit: (label) => `Alterar: ${label}`,
    notes: ["Sem pagamento agora.", "Respondemos por e-mail com o escopo e o preço.", "Você aprova antes de qualquer coisa começar."],
    keys: "As teclas de número escolhem a resposta. Enter continua.",
  },
  didYouMean: (email) => `Você quis dizer ${email}?`,
  sent: {
    title: "Pedido recebido.",
    body: "Respondemos por e-mail com o escopo e o preço.",
    nextTitle: "O que acontece agora",
    next: [
      ["Respondemos com escopo e preço", "Escritos para o seu negócio e para o que você contou. Você aprova antes de qualquer cobrança."],
      ["A produção começa quando você aprova", "A data de entrega é combinada antes de começar."],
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
