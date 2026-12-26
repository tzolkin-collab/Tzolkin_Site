import type { Entry } from "@/lib/lead";
import type { Feature, Mode, PlanId } from "@/lib/plans";
import type { EngagementTrackId } from "@/data/tzolkin-experience";

export type Locale = "en" | "pt";
/** Where each language lives: English at the root, Portuguese under /pt. */
export const base: Record<Locale, string> = { en: "", pt: "/pt" };
export const htmlLang: Record<Locale, string> = { en: "en", pt: "pt-BR" };

interface TrackCopy {
  cadence: string;
  description: string;
  deliverableTitle: string;
  deliverableMetric: string;
  deliverableSub: string;
  matrixLayers: string[];
  specs: { label: string; value: string }[];
  ctaLabel: string;
}

export interface HomeCopy {
  meta: { title: string; description: string };
  nav: { show: string; work: string; thesis: string; engage: string; plans: string; cta: string; openMenu: string; closeMenu: string; primary: string; mobile: string };
  phone: { sponsored: string; learnMore: string };
  hero: { kicker: string; title: string; lead: string; cta: string; feed: string; title2: string; lead2: string };
  aria: { theatre: string; thesis: string; offers: string; tracks: string };
  /** One entry per reel in HERO_PHONE_REELS, same order. */
  reels: { title: string; description: string; caption: string }[];
  manifesto: string[];
  /** Captions of the three stills under the first sentence. */
  proofLabels: string[];
  /** The text beside the phone: one promise per reel in HERO_PHONE_REELS, same order. */
  perks: { slides: { title: string; body: string }[] };
  /** Who the studio works for. Each row opens the request form already on that path. */
  segments: { title: string; lead: string; go: string; rows: Record<Entry, { name: string; line: string }> };
  plans: {
    /** Per audience: the switch label, the heading and the two volume rows of its table. */
    mode: Record<Mode, { name: string; title: string; lead: string; videos: string; statics: string }>;
    modeLabel: string;
    included: string;
    notIncluded: string;
    perVideo: string;
    perMonth: (total: string) => string;
    minimum: (months: number) => string;
    noMinimum: string;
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
  offersTitle: string;
  tracks: Record<EngagementTrackId, TrackCopy>;
  footer: { replay: string; start: string; site: string; audiences: string; contact: string; talk: string };
}

const en: HomeCopy = {
  meta: {
    title: "TZOLKIN — The best way to create in 2027",
    description: "An AI agency for digital marketing and content: a video of your property, a creative for your store, a video for your YouTube channel.",
  },
  nav: { show: "Show", work: "How it works", thesis: "What we do", engage: "Who it is for", plans: "Plans", cta: "Start a request", openMenu: "Open menu", closeMenu: "Close menu", primary: "Primary navigation", mobile: "Mobile navigation" },
  phone: { sponsored: "Sponsored", learnMore: "Learn More" },
  hero: {
    kicker: "The best way to create in 2027",
    title: "Sell, win an audience,\nbuild your movement!",
    lead: "An artificial intelligence agency specialised in digital marketing and content creation.",
    cta: "Start a request",
    feed: "See the work",
    title2: "Your property, your store, your YouTube channel.",
    lead2: "We make the content. You look after the business.",
  },
  aria: { theatre: "Synthetic creative theatre", thesis: "TZOLKIN thesis", offers: "Engagement formats", tracks: "Engagement tracks" },
  reels: [
    { title: "MACRO PRODUCT DEMO", description: "Hyper-detailed synthetic liquid and texture visuals engineered to stop the scroll in skincare and wellness feeds at sub-$15 CPA.", caption: "Macro serum studio frame · Engineered for sub-$15 CPA." },
    { title: "KINETIC FOOTWEAR DROP", description: "High-contrast synthetic product photography and dynamic liquid freeze frames built for high-retention cold traffic without studio shoots.", caption: "Kinetic footwear drop · Zero-shoot paid social visual." },
    { title: "HIGH-SPEED ACTION HOOK", description: "Zero-shoot kinetic pacing engineered to trigger instant pattern interruption in the first 3 seconds of the feed.", caption: "Kinetic rhythm hook · Built to hold the first 3s." },
    { title: "ARCHITECTURAL BROKER TAKES", description: "Tactile real-estate studio scenes and presenter angles built to qualify high-intent buyers without production bottlenecks.", caption: "Broker creative takes · Zero-shoot conversion velocity." },
    { title: "INDUSTRIAL DESIGN HERO", description: "Precision optical lighting and impossible camera moves crafted to sustain budget scale without creative fatigue.", caption: "Synthetic hero cut · Precision lighting for paid social." },
    { title: "AI VISUAL SEQUENCE", description: "Synthetic visual storytelling that demonstrates product allure beyond what live-action studio cameras can capture.", caption: "AI visual sequence · Engineered for thumbstop scale." },
    { title: "SENSORY POUR VISUAL", description: "Tactile beverage and texture imagery scaled across dozens of winning hooks—ready to test in five business days.", caption: "Sensory pour studio frame · High-retention ad creative." },
  ],
  manifesto: [
    "We make a video of your property, a creative for your store, or a video for your YouTube channel.",
    "A specialised team of editors takes care of your content.",
    "AI speeds up the process, so you can scale without worrying.",
  ],
  proofLabels: ["Property", "Store", "YouTube"],
  perks: {
    slides: [
      { title: "Try it without paying anything", body: "Fill in the form, talk to our team and place your first request. If you don't like it, you don't pay." },
      { title: "As many changes as you want", body: "On any plan, if we get something wrong, you tell us what to do, at no extra cost." },
      { title: "See the result inside your app", body: "You also get a personalised app to connect your accounts and have a 360 dashboard." },
      { title: "Only when you need it", body: "You can choose an on-demand service, with the price going down only by volume. Great if you need a lot, but only now and then." },
      { title: "Plans that fit your budget", body: "The more videos a month, the less each one costs. Social media and paid traffic management are hired separately, if you want them." },
      { title: "Make it fit your case", body: "You can also swap benefits of your plan for benefits of bigger plans, based on what you need." },
      { title: "If you need more", body: "We have fully personalised suites at enterprise scale." },
    ],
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
      system: { name: "You need a system", line: "AI agents, CRM, apps and infrastructure, explained on our technology site." },
    },
  },
  plans: {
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
    perVideo: "per video",
    perMonth: (total) => `${total} a month`,
    minimum: (months) => `${months}-month minimum`,
    noMinimum: "No minimum term",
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
      app: "App with metrics tracking (Instagram, Meta, Google and others)",
      page: "Simple conversion page on your own domain",
      automation: "Simple automations",
      site: "Full website",
      seo: "Full SEO",
      tagging: "Funnel tagging",
      checkout: "Checkout or form",
      notify: "New-customer alerts in the app",
      weekend: "Weekend deliveries",
      sla: "Changes back within 24 business hours",
      shorts: "Cuts and Shorts from your long videos",
      intros: "Intros and scenes",
      clone: "Expert cloning: videos with your avatar and voice",
      autopost: "Automatic posting",
      spy: "Spy-content: what is working on channels in your niche",
    },
    enterprise: { title: "Enterprise", body: "Need more volume or a team of your own? We build the plan and the quote with you.", cta: "Talk about Enterprise" },
  },
  offersTitle: "FIXED SCOPE. FIVE-DAY TURNAROUND.",
  tracks: {
    "test-batch": {
      cadence: "5 BUSINESS DAYS",
      description: "Ten complete creatives across three hook variations—thirty launch-ready 9:16 and 4:5 masters built to test against your current control.",
      deliverableTitle: "SPRINT MATRIX",
      deliverableMetric: "30 MASTERS",
      deliverableSub: "10 CONCEPTS × 3 HOOKS · 9:16 + 4:5",
      matrixLayers: ["HOOK VARIATION A", "HOOK VARIATION B", "HOOK VARIATION C"],
      specs: [
        { label: "Output", value: "30 ad assets (10 concepts × 3 hooks)" },
        { label: "Formats", value: "9:16 vertical & 4:5 feed masters" },
        { label: "Commitment", value: "Single fixed sprint, zero retainer" },
      ],
      ctaLabel: "Book Test Batch",
    },
    "scale-engine": {
      cadence: "WEEKLY SPRINTS",
      description: "Forty to sixty synthetic assets every month, iterated weekly around what actually holds thumbstop and lowers CPA in your ad account.",
      deliverableTitle: "WEEKLY CADENCE",
      deliverableMetric: "40–60 / MO",
      deliverableSub: "4 WEEKLY SPRINTS · VISUAL LOCK",
      matrixLayers: ["WEEK 01", "WEEK 02", "WEEK 03", "WEEK 04"],
      specs: [
        { label: "Volume", value: "40–60 new assets per month" },
        { label: "Cadence", value: "Weekly iteration off live account winners" },
        { label: "Continuity", value: "Dedicated product render & visual lock" },
      ],
      ctaLabel: "Apply for Scale Engine",
    },
  },
  footer: { replay: "Replay the intro", start: "Start a request", site: "The site", audiences: "Who it is for", contact: "Contact", talk: "Talk to us" },
};

const pt: HomeCopy = {
  meta: {
    title: "TZOLKIN — A melhor forma de criar em 2027",
    description: "Agência de inteligência artificial para marketing digital e conteúdo: vídeo do seu imóvel, criativo para a sua loja, vídeo para o seu canal no YouTube.",
  },
  nav: { show: "Início", work: "Como funciona", thesis: "O que fazemos", engage: "Para quem é", plans: "Planos", cta: "Fazer um pedido", openMenu: "Abrir menu", closeMenu: "Fechar menu", primary: "Navegação principal", mobile: "Navegação no celular" },
  phone: { sponsored: "Patrocinado", learnMore: "Saiba mais" },
  hero: {
    kicker: "A melhor forma de criar em 2027",
    title: "Venda, conquiste público,\nmonte o seu movimento!",
    lead: "Agência de inteligência artificial especializada em marketing digital e criação de conteúdo.",
    cta: "Fazer um pedido",
    feed: "Ver os trabalhos",
    title2: "O seu imóvel, a sua loja, o seu canal no YouTube.",
    lead2: "A gente cria o conteúdo. Você cuida do negócio.",
  },
  aria: { theatre: "Vitrine de criativos sintéticos", thesis: "Tese da TZOLKIN", offers: "Formatos de contratação", tracks: "Ofertas" },
  reels: [
    { title: "DEMO MACRO DE PRODUTO", description: "Líquidos e texturas sintéticos em hiperdetalhe, feitos para parar o scroll em feeds de skincare e bem-estar.", caption: "Frame macro de sérum em estúdio · Feito para baixar o CPA." },
    { title: "DROP CINÉTICO DE TÊNIS", description: "Fotografia sintética de produto em alto contraste e líquidos congelados no ar, para reter tráfego frio sem diária de estúdio.", caption: "Drop cinético de tênis · Visual de mídia paga sem gravação." },
    { title: "GANCHO DE AÇÃO EM ALTA VELOCIDADE", description: "Ritmo cinético sem gravação, feito para quebrar o padrão do feed nos 3 primeiros segundos.", caption: "Gancho de ritmo cinético · Feito para segurar os 3 primeiros segundos." },
    { title: "TAKES DE CORRETOR DE IMÓVEIS", description: "Cenas de estúdio imobiliário e ângulos de apresentador para qualificar comprador de alta intenção, sem gargalo de produção.", caption: "Takes de corretor · Conversão rápida sem gravação." },
    { title: "DESIGN INDUSTRIAL EM DESTAQUE", description: "Iluminação óptica de precisão e movimentos de câmera impossíveis, para escalar orçamento sem fadiga de criativo.", caption: "Corte sintético de produto · Luz de precisão para mídia paga." },
    { title: "SEQUÊNCIA VISUAL DE IA", description: "Narrativa visual sintética que mostra o apelo do produto além do que uma câmera de estúdio consegue captar.", caption: "Sequência visual de IA · Feita para parar o polegar em escala." },
    { title: "VISUAL SENSORIAL DE BEBIDA", description: "Imagens táteis de bebida e textura, escaladas em dezenas de ganchos vencedores e prontas para testar em cinco dias úteis.", caption: "Frame de bebida em estúdio · Criativo de alta retenção." },
  ],
  manifesto: [
    "Fazemos um vídeo do seu imóvel, um criativo para a sua loja ou um vídeo para o seu canal no YouTube.",
    "Temos uma equipe especializada de editores que fica por conta dos seus conteúdos.",
    "A IA acelera o processo e permite que você escale sem preocupações.",
  ],
  proofLabels: ["Imóvel", "Loja", "YouTube"],
  perks: {
    slides: [
      { title: "Teste sem pagar nada", body: "Preencha o formulário, converse com a nossa equipe e faça o seu primeiro pedido. Se não gostar, não precisa pagar." },
      { title: "Você tem quantas alterações quiser", body: "Em qualquer plano, se errarmos algo, você diz o que fazer, sem custo adicional." },
      { title: "Visualize o resultado dentro do seu app", body: "Você também recebe um aplicativo personalizado para conectar as suas contas e ter uma dashboard 360." },
      { title: "Só quando precisar", body: "Você pode optar por um serviço sob demanda, com redução de valor apenas por volume. Ótimo para quem precisa de muito, mas só de vez em quando." },
      { title: "Planos que cabem no bolso", body: "Quanto mais vídeos no mês, menos custa cada um. A gestão de redes sociais e de tráfego pago é contratada à parte, se você quiser." },
      { title: "Personalize para o seu cenário", body: "Você também pode trocar benefícios do seu plano por benefícios de planos maiores, com base nas suas necessidades." },
      { title: "Se precisar de mais", body: "Temos suítes 100% personalizadas, de escala empresarial." },
    ],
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
      system: { name: "Você precisa de um sistema", line: "Implantação de IA, CRM, aplicativos e infraestrutura, explicados no nosso site de tecnologia." },
    },
  },
  plans: {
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
    perVideo: "por vídeo",
    perMonth: (total) => `${total} por mês`,
    minimum: (months) => `Mínimo de ${months} meses`,
    noMinimum: "Sem tempo mínimo",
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
      app: "App com marcação das métricas (Instagram, Meta, Google e outras)",
      page: "Página de conversão simples com domínio próprio",
      automation: "Automações simples",
      site: "Site completo",
      seo: "SEO completo",
      tagging: "Tagueamento do funil",
      checkout: "Checkout ou formulário",
      notify: "Aviso de novos clientes no app",
      weekend: "Entregas no fim de semana",
      sla: "Alterações em até 24 horas úteis",
      shorts: "Cortes e Shorts dos seus vídeos longos",
      intros: "Aberturas e cenas",
      clone: "Clonagem de expert: vídeos com o seu avatar e a sua voz",
      autopost: "Postagens automáticas",
      spy: "Spy-content: o que está funcionando nos canais do seu nicho",
    },
    enterprise: { title: "Enterprise", body: "Precisa de mais volume ou de uma equipe só sua? A gente monta o plano e o orçamento com você.", cta: "Falar sobre o Enterprise" },
  },
  offersTitle: "ESCOPO FECHADO. ENTREGA EM CINCO DIAS.",
  tracks: {
    "test-batch": {
      cadence: "5 DIAS ÚTEIS",
      description: "Dez criativos completos em três variações de gancho: trinta masters em 9:16 e 4:5, prontos para subir e testar contra o seu controle atual.",
      deliverableTitle: "MATRIZ DO SPRINT",
      deliverableMetric: "30 MASTERS",
      deliverableSub: "10 CONCEITOS × 3 GANCHOS · 9:16 + 4:5",
      matrixLayers: ["VARIAÇÃO DE GANCHO A", "VARIAÇÃO DE GANCHO B", "VARIAÇÃO DE GANCHO C"],
      specs: [
        { label: "Entrega", value: "30 criativos (10 conceitos × 3 ganchos)" },
        { label: "Formatos", value: "Masters 9:16 vertical e 4:5 feed" },
        { label: "Compromisso", value: "Um sprint fechado, sem mensalidade" },
      ],
      ctaLabel: "Pedir Test Batch",
    },
    "scale-engine": {
      cadence: "SPRINTS SEMANAIS",
      description: "De quarenta a sessenta criativos sintéticos por mês, iterados toda semana em cima do que de fato segura o polegar e baixa o CPA na sua conta.",
      deliverableTitle: "CADÊNCIA SEMANAL",
      deliverableMetric: "40–60 / MÊS",
      deliverableSub: "4 SPRINTS SEMANAIS · VISUAL TRAVADO",
      matrixLayers: ["SEMANA 01", "SEMANA 02", "SEMANA 03", "SEMANA 04"],
      specs: [
        { label: "Volume", value: "40–60 criativos novos por mês" },
        { label: "Cadência", value: "Iteração semanal a partir dos vencedores da conta" },
        { label: "Continuidade", value: "Render de produto dedicado e visual travado" },
      ],
      ctaLabel: "Aplicar para o Scale Engine",
    },
  },
  footer: { replay: "Rever a intro", start: "Fazer um pedido", site: "O site", audiences: "Para quem é", contact: "Contato", talk: "Falar com a gente" },
};

export const homeCopy: Record<Locale, HomeCopy> = { en, pt };
