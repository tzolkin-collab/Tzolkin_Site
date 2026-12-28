import type { Entry } from "@/lib/lead";
import type { Feature, Mode, PlanId } from "@/lib/plans";
import type { ServiceId } from "./services";

export type Locale = "en" | "pt";
/** Where each language lives: English at the root, Portuguese under /pt. */
export const base: Record<Locale, string> = { en: "", pt: "/pt" };
export const htmlLang: Record<Locale, string> = { en: "en", pt: "pt-BR" };

export interface HomeCopy {
  meta: { title: string; description: string };
  nav: { show: string; work: string; thesis: string; engage: string; plans: string; faq: string; cta: string; openMenu: string; closeMenu: string; primary: string; mobile: string };
  phone: { sponsored: string; learnMore: string };
  hero: { kicker: string; title: string; lead: string; cta: string; feed: string; title2: string; lead2: string };
  aria: { theatre: string; thesis: string };
  /** One entry per reel in HERO_PHONE_REELS, same order. */
  reels: { caption: string; src?: string; poster?: string }[];
  manifesto: string[];
  /** Captions of the three stills under the first sentence. */
  proofLabels: string[];
  /** The text beside the phone: one promise per reel in HERO_PHONE_REELS, same order. */
  perks: { slides: { title: string; body: string }[] };
  /** The videos by type. `id` is the file in public/cases (criativo-<id>). */
  pieces: { title: string; lead: string; items: { id: string; name: string; who: string }[]; all: string; play: string; pause: string };
  /** What the client stops doing, and what happens instead. Only what plans and /faq already promise. */
  relief: { title: string; items: { before: string; now: string; link?: { service: ServiceId; label: string } }[] };
  steps: { title: string; items: { name: string; body: string }[]; faq: string };
  /** Who the studio works for. Each row opens the request form already on that path. */
  segments: { title: string; lead: string; go: string; rows: Record<Entry, { name: string; line: string }> };
  plans: {
    meta: { title: string; description: string };
    /** Per audience: the switch label, the heading and the two volume rows of its table. */
    mode: Record<Mode, { name: string; title: string; lead: string; videos: string; statics: string }>;
    modeLabel: string;
    included: string;
    notIncluded: string; factory: string;
    perVideo: string;
    perMonth: (total: string) => string;
    minimum: (months: number) => string;
    noMinimum: string;
    cancel: string;
    onDemand: string;
    extra: string;
    extraNote: (step: string) => string;
    /** Business table: band, percent and limit for the paid plans, step for Free. */
    extraNoteBusiness: (band: number, percent: number, max: number, step: string) => string;
    extraDown: (floor: string) => string;
    onDemandCell: string;
    choose: (name: string) => string;
    show: string;
    tagline: Record<PlanId | "freeCreator", string>;
    feature: Record<Feature, string>;
    enterprise: { title: string; body: string; cta: string };
  };
  footer: { replay: string; start: string; site: string; audiences: string; contact: string; talk: string };
}

const en: HomeCopy = {
  meta: {
    title: "TZOLKIN — The best way to create in 2027",
    description: "An AI agency for digital marketing and content: a video of your property, a creative for your store, a campaign for your restaurant.", // YOUTUBE: a video for your YouTube channel
  },
  nav: { show: "Show", work: "How it works", thesis: "What we do", engage: "Who it is for", plans: "Plans", faq: "Questions", cta: "Start a request", openMenu: "Open menu", closeMenu: "Close menu", primary: "Primary navigation", mobile: "Mobile navigation" },
  phone: { sponsored: "Sponsored", learnMore: "Learn More" },
  hero: {
    kicker: "The best way to create in 2027",
    title: "Sell, win an audience,\nbuild your movement!",
    lead: "An artificial intelligence agency for digital marketing and content.",
    cta: "Start a request",
    feed: "See the work",
    title2: "Your property, your store, your restaurant.", // YOUTUBE: your YouTube channel
    lead2: "We make the content. You look after the business.",
  },
  aria: { theatre: "Examples of our work", thesis: "How we work" },
  reels: [
    { caption: "The building goes up floor by floor." },
    { caption: "The salesperson shows the rings up close." },
    { caption: "Why a brand needs a content strategy.", src: "/cases/criativo-marca.mp4", poster: "/cases/criativo-marca.webp" }, // the burger video has Portuguese text
    { caption: "An agent presents a new development." },
    { caption: "Toothpaste, in the morning routine." },
    { caption: "A cartoon made with AI." },
    { caption: "A character created with AI tells the story." },
  ],
  manifesto: [
    "We make a video of your property, a creative for your store, or a campaign for your restaurant.", // YOUTUBE: a video for your YouTube channel
    "A team of editors takes care of your content.",
    "AI speeds up the process, so you can scale without worrying.",
  ],
  proofLabels: ["Property", "Store", "Restaurant" /* YOUTUBE: "YouTube" */],
  perks: {
    slides: [
      { title: "Try it without paying anything", body: "Fill in the form, talk to our team and place your first request. If you don't like it, you don't pay." },
      { title: "As many changes as you want", body: "On any plan, you tell us what to change in the video and we adjust it at no extra cost." },
      { title: "See the result inside your app", body: "You also get an app that connects your accounts and shows your numbers in one place." },
      { title: "Only when you need it", body: "Order without a monthly plan and pay per piece. The more you order, the less each one costs." },
      { title: "Plans that fit your budget", body: "The more videos a month, the less each one costs. Social media and paid traffic management are hired separately, if you want them." },
      { title: "Make it fit your case", body: "You can also swap benefits of your plan for benefits of bigger plans, based on what you need." },
      { title: "If you need more", body: "We build a plan around your volume, with a team of your own." },
    ],
  },

  pieces: {
    title: "Videos we have made",
    lead: "All vertical, ready for Reels, Stories and TikTok.",
    items: [
      { id: "predio", name: "The building goes up floor by floor", who: "Property launch" },
      { id: "joias", name: "The salesperson shows the rings up close", who: "Jewelry store" },
      { id: "creme-dental", name: "Toothpaste, in the morning routine", who: "Personal care brand" },
      { id: "bateria", name: "A drawing explains the car battery", who: "Content that teaches" },
      { id: "marca", name: "Why a brand needs a content strategy", who: "Marketing" },
    ],
    all: "", play: "Play", pause: "Pause",
  },
  relief: {
    title: "What stops being your job",
    items: [
      { before: "Filming", now: "We create professional clones, with different settings and outfits.", link: { service: "clone", label: "See how the clone works" } },
      { before: "Keeping new ads coming", now: "We produce in volume for stores and offers that need paid traffic." },
      { before: "Editing", now: "Sped up by AI and checked by a person. Changes are free.", link: { service: "edit", label: "See how editing works" } },
      { before: "Opening one dashboard per network", now: "Meta, Instagram and Google are in a single app. TikTok, alerts and connections to AI agents and other apps are on the way." },
    ],
  },
  steps: {
    title: "First the sample, then the subscription",
    items: [
      { name: "Tell us what you sell", body: "Send the link to your store, site or profile and answer a few quick questions." },
      { name: "Get a free sample", body: "We agree on the video with you and make a sample for your business. You don't pay for it." },
      { name: "Subscribe if you like it", body: "New videos arrive every week, ready to post. On Starter, you can cancel whenever you want." },
    ],
    faq: "Questions about delivery",
  },
  segments: {
    title: "What do you do?",
    lead: "Pick yours and the request already starts with the right questions.",
    go: "Start",
    rows: {
      online: { name: "You sell online", line: "Ad creatives for Meta, TikTok and your store, in enough volume to test." },
      realestate: { name: "You sell real estate", line: "Videos and images for new developments and ready homes, without a film crew." },
      youtube: { name: "You make YouTube videos", line: "Intros, scenes and thumbnails so the channel publishes more often." },
      local: { name: "You run a physical business", line: "Videos of the store, the factory and the products to advertise in your area." },
      system: { name: "You need a system", line: "AI agents, CRM, apps and infrastructure, built by our software factory." },
    },
  },
  plans: {
    meta: { title: "Plans — TZOLKIN", description: "What each video plan includes and costs, with a free sample before you subscribe." },
    mode: {
      business: {
        name: "Business",
        title: "Plans",
        lead: "The more videos a month, the less each one costs. On any plan you can ask us to change anything you want. You get a free sample before you subscribe.",
        videos: "Videos a month",
        statics: "Static images a month",
      },
      creator: {
        name: "Creator",
        title: "Plan for creators",
        lead: "For people who run a channel: we make the videos, cut the Shorts and post for you, so you publish more without recording more.",
        videos: "YouTube videos a month",
        statics: "Thumbnails a month",
      },
    },
    modeLabel: "Who the plans are for",
    included: "Included",
    notIncluded: "Not included",
    factory: "Built by our software factory (site in Portuguese)",
    perVideo: "per video",
    perMonth: (total) => `${total} a month`,
    minimum: (months) => `${months}-month minimum`,
    noMinimum: "No minimum term",
    cancel: "Cancel whenever you want",
    onDemand: "No monthly fee",
    extra: "Extra video",
    extraNote: (step) => `Beyond the plan. ${step} less per video for every 2 you order`,
    extraNoteBusiness: (band, percent, max, step) => `Beyond the plan. The first ${band} at the plan's price, then each next ${band} cost ${percent}% less, up to ${max}%. On Free, ${step} less for every 2`,
    extraDown: (floor) => `down to ${floor}`,
    onDemandCell: "On demand",
    choose: (name) => `Choose ${name}`,
    show: "See plan",
    tagline: {
      free: "Order one video at a time.",
      starter: "For the first steady month of ads.",
      pro: "For posting and testing every week.",
      master: "For running ads at full volume.",
      creator: "For a channel that posts every week.",
      freeCreator: "Order one video at a time.",
    },
    feature: {
      changes: "Change anything you want",
      app: "App with your metrics (Instagram, Meta, Google and others)",
      page: "Simple conversion page on your own domain",
      automation: "Simple automations",
      site: "Full website",
      seo: "Full SEO",
      tagging: "Tracking of where each sale comes from",
      checkout: "Checkout or form",
      notify: "New-customer alerts in the app",
      weekend: "Weekend deliveries",
      sla: "Changes back within 25 business hours",
      shorts: "Cuts and Shorts from your long videos",
      intros: "Intros and scenes",
      clone: "Videos with your avatar and voice",
      autopost: "Automatic posting",
      spy: "Research on what is working on channels in your niche",
    },
    enterprise: { title: "Enterprise", body: "Need more volume or a team of your own? We build the plan and the quote with you.", cta: "Talk about Enterprise" },
  },
  footer: { replay: "Replay the intro", start: "Start a request", site: "The site", audiences: "Who it is for", contact: "Contact", talk: "Talk to us" },
};

const pt: HomeCopy = {
  meta: {
    title: "TZOLKIN — A melhor forma de criar em 2027",
    description: "Agência de inteligência artificial para marketing digital e conteúdo: vídeo do seu imóvel, criativo para a sua loja, campanha para o seu restaurante.", // YOUTUBE: vídeo para o seu canal no YouTube
  },
  nav: { show: "Início", work: "Como funciona", thesis: "O que fazemos", engage: "Para quem é", plans: "Planos", faq: "Dúvidas", cta: "Fazer um pedido", openMenu: "Abrir menu", closeMenu: "Fechar menu", primary: "Navegação principal", mobile: "Navegação no celular" },
  phone: { sponsored: "Patrocinado", learnMore: "Saiba mais" },
  hero: {
    kicker: "A melhor forma de criar em 2027",
    title: "Venda, conquiste público,\nmonte o seu movimento!",
    lead: "Agência de inteligência artificial para marketing digital e conteúdo.",
    cta: "Fazer um pedido",
    feed: "Ver os trabalhos",
    title2: "O seu imóvel, a sua loja, o seu restaurante.", // YOUTUBE: o seu canal no YouTube
    lead2: "A gente cria o conteúdo. Você cuida do negócio.",
  },
  aria: { theatre: "Exemplos do que a gente faz", thesis: "Como a gente trabalha" },
  reels: [
    { caption: "O prédio sobe andar por andar." },
    { caption: "A vendedora mostra os anéis de perto." },
    { caption: "Hambúrguer do bairro que ninguém conhece ainda." },
    { caption: "Corretora apresenta um lançamento." },
    { caption: "O creme dental entra na rotina." },
    { caption: "Desenho animado feito com IA." },
    { caption: "Personagem criado com IA conta a história." },
  ],
  manifesto: [
    "Fazemos um vídeo do seu imóvel, um criativo para a sua loja ou uma campanha para o seu restaurante.", // YOUTUBE: um vídeo para o seu canal no YouTube
    "Uma equipe de editores cuida dos seus conteúdos.",
    "A IA acelera o processo e permite que você escale sem preocupações.",
  ],
  proofLabels: ["Imóvel", "Loja", "Restaurante" /* YOUTUBE: "YouTube" */],
  perks: {
    slides: [
      { title: "Teste sem pagar nada", body: "Preencha o formulário, converse com a nossa equipe e faça o seu primeiro pedido. Se não gostar, não precisa pagar." },
      { title: "Você tem quantas alterações quiser", body: "Em qualquer plano, você diz o que mudar no vídeo e a gente ajusta sem custo adicional." },
      { title: "Veja o resultado no seu app", body: "Você também recebe um aplicativo que conecta as suas contas e mostra os números em um lugar só." },
      { title: "Só quando precisar", body: "Peça sem mensalidade e pague por peça. Quanto mais você pede, menos custa cada uma." },
      { title: "Planos que cabem no bolso", body: "Quanto mais vídeos no mês, menos custa cada um. A gestão de redes sociais e de tráfego pago é contratada à parte, se você quiser." },
      { title: "Personalize para o seu cenário", body: "Você também pode trocar benefícios do seu plano por benefícios de planos maiores, com base nas suas necessidades." },
      { title: "Se precisar de mais", body: "A gente monta um plano para o seu volume, com uma equipe só sua." },
    ],
  },

  pieces: {
    title: "Vídeos que a gente já fez",
    lead: "Todos na vertical, prontos para Reels, Stories e TikTok.",
    items: [
      { id: "predio", name: "O prédio sobe andar por andar", who: "Lançamento de imóvel" },
      { id: "joias", name: "A vendedora mostra os anéis de perto", who: "Joalheria" },
      { id: "creme-dental", name: "O creme dental entra na rotina", who: "Marca de higiene" },
      { id: "bateria", name: "Um desenho explica a bateria do carro", who: "Conteúdo que ensina" },
      { id: "lota-sabado", name: "A chapa que esfria na terça", who: "Hamburgueria" },
    ],
    all: "Ver todos os vídeos", play: "Reproduzir", pause: "Pausar",
  },
  relief: {
    title: "O que deixa de ser trabalho seu",
    items: [
      { before: "Gravação", now: "Criamos clones profissionais, com diferentes cenários e roupas.", link: { service: "clone", label: "Ver como funciona o clone" } },
      { before: "Criar esteira de criativos", now: "Produzimos em volume para lojas e ofertas que precisam de tráfego pago." },
      { before: "Edição", now: "Acelerada por IA e verificada por uma pessoa. As alterações são grátis.", link: { service: "edit", label: "Ver como funciona a edição" } },
      { before: "Abrir um painel para cada rede", now: "Meta, Instagram e Google ficam em um app só. TikTok, avisos e integração com agentes de IA e outros aplicativos estão a caminho." },
    ],
  },
  steps: {
    title: "Primeiro o exemplo, depois a assinatura",
    items: [
      { name: "Conte o que você vende", body: "Mande o link da sua loja, do site ou do perfil e responda a algumas perguntas rápidas." },
      { name: "Receba um exemplo grátis", body: "A gente combina o vídeo com você e faz um exemplo para o seu negócio. Você não paga por ele." },
      { name: "Assine se gostar", body: "Os vídeos novos chegam toda semana, prontos para postar. No Starter, você cancela quando quiser." },
    ],
    faq: "Dúvidas sobre a entrega",
  },
  segments: {
    title: "Você faz o quê?",
    lead: "Escolha o seu caso e o pedido já começa pelas perguntas certas.",
    go: "Começar",
    rows: {
      online: { name: "Você vende na internet", line: "Criativos de anúncio para Meta, TikTok e loja online, em volume para testar." },
      realestate: { name: "Você vende imóveis", line: "Vídeos e imagens de lançamento e de imóvel pronto, sem equipe de filmagem." },
      youtube: { name: "Você faz vídeo para o YouTube", line: "Aberturas, cenas e thumbnails para o canal publicar mais." },
      local: { name: "Você tem um negócio físico", line: "Vídeos da loja, da fábrica e dos produtos para anunciar na sua região." },
      system: { name: "Você precisa de um sistema", line: "Implantação de IA, CRM, aplicativos e infraestrutura, feitos pela nossa fábrica de software." },
    },
  },
  plans: {
    meta: { title: "Planos — TZOLKIN", description: "O que cada plano de vídeos inclui e quanto custa, com um exemplo grátis antes de assinar." },
    mode: {
      business: {
        name: "Business",
        title: "Planos",
        lead: "Quanto mais vídeos no mês, menos custa cada um. E em qualquer plano você pode pedir para alterar o que quiser. Antes de assinar, você recebe um exemplo grátis.",
        videos: "Vídeos por mês",
        statics: "Imagens estáticas por mês",
      },
      creator: {
        name: "Creator",
        title: "Plano para creators",
        lead: "Para quem tem canal: a gente faz os vídeos, tira os cortes e posta para você. Você publica mais sem gravar mais.",
        videos: "Vídeos para o YouTube por mês",
        statics: "Thumbnails por mês",
      },
    },
    modeLabel: "Para quem são os planos",
    included: "Incluído",
    notIncluded: "Não incluído",
    factory: "Quem faz é a nossa fábrica de software",
    perVideo: "por vídeo",
    perMonth: (total) => `${total} por mês`,
    minimum: (months) => `Mínimo de ${months} meses`,
    noMinimum: "Sem tempo mínimo",
    cancel: "Cancele quando quiser",
    onDemand: "Sem mensalidade",
    extra: "Vídeo adicional",
    extraNote: (step) => `Fora do plano. ${step} a menos por vídeo a cada 2 que você pedir`,
    extraNoteBusiness: (band, percent, max, step) => `Fora do plano. Os ${band} primeiros pelo preço do plano; depois, cada ${band} seguintes com mais ${percent}% de desconto, até ${max}%. No Free, ${step} a menos a cada 2`,
    extraDown: (floor) => `cai até ${floor}`,
    onDemandCell: "Sob demanda",
    choose: (name) => `Quero o ${name}`,
    show: "Ver plano",
    tagline: {
      free: "Peça um vídeo de cada vez.",
      starter: "Para o primeiro mês de anúncio constante.",
      pro: "Para postar e testar toda semana.",
      master: "Para anunciar no volume máximo.",
      creator: "Para o canal que posta toda semana.",
      freeCreator: "Peça um vídeo de cada vez.",
    },
    feature: {
      changes: "Alterar o que quiser",
      app: "App com as suas métricas (Instagram, Meta, Google e outras)",
      page: "Página de conversão simples com domínio próprio",
      automation: "Automações simples",
      site: "Site completo",
      seo: "SEO completo",
      tagging: "Rastreamento de onde vem cada venda",
      checkout: "Checkout ou formulário",
      notify: "Aviso de novos clientes no app",
      weekend: "Entregas no fim de semana",
      sla: "Alterações em até 25 horas úteis",
      shorts: "Cortes e Shorts dos seus vídeos longos",
      intros: "Aberturas e cenas",
      clone: "Vídeos com o seu avatar e a sua voz",
      autopost: "Postagens automáticas",
      spy: "Pesquisa do que está funcionando nos canais do seu nicho",
    },
    enterprise: { title: "Enterprise", body: "Precisa de mais volume ou de uma equipe só sua? A gente monta o plano e o orçamento com você.", cta: "Falar sobre o Enterprise" },
  },
  footer: { replay: "Rever a intro", start: "Fazer um pedido", site: "O site", audiences: "Para quem é", contact: "Contato", talk: "Falar com a gente" },
};

export const homeCopy: Record<Locale, HomeCopy> = { en, pt };
