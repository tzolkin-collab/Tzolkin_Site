import type { Segment } from "@/lib/lead";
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
  nav: { show: string; work: string; thesis: string; engage: string; cta: string; openMenu: string; closeMenu: string; primary: string; mobile: string };
  phone: { sponsored: string; learnMore: string };
  /** `audiences` are the four links under the lead; each opens the request on that path. */
  hero: { kicker: string; title: string; lead: string; audiencesLabel: string; audiences: Record<Segment, string>; cta: string; feed: string; title2: string; lead2: string };
  aria: { theatre: string; thesis: string; offers: string; tracks: string };
  /** One entry per reel in HERO_PHONE_REELS, same order. */
  reels: { title: string; description: string; caption: string }[];
  manifesto: string[];
  /** Who the studio works for. Each row opens the request form already on that path. */
  segments: { title: string; lead: string; go: string; rows: Record<Segment, { name: string; line: string }> };
  offersTitle: string;
  tracks: Record<EngagementTrackId, TrackCopy>;
  footer: { replay: string; start: string };
}

const en: HomeCopy = {
  meta: {
    title: "TZOLKIN — Synthetic Creative Studio",
    description: "Synthetic video and images made to order for online sellers, real estate, YouTube channels and physical businesses. Nothing to shoot.",
  },
  nav: { show: "Show", work: "Work", thesis: "Thesis", engage: "Engage", cta: "Start a request", openMenu: "Open menu", closeMenu: "Close menu", primary: "Primary navigation", mobile: "Mobile navigation" },
  phone: { sponsored: "Sponsored", learnMore: "Learn More" },
  hero: {
    kicker: "SYNTHETIC CREATIVE STUDIO",
    title: "VIDEO AND IMAGES THAT SELL.\nNOTHING TO SHOOT.",
    lead: "Synthetic creatives made to order, without a camera or a crew. Pick what you do:",
    audiencesLabel: "Who it is for",
    audiences: { online: "I sell online", realestate: "I sell real estate", youtube: "I make YouTube videos", local: "I run a physical business" },
    cta: "Start a request",
    feed: "Watch Creative Feed",
    title2: "NOBODY BUYS PRETTY AI VIDEO.",
    lead2: "They buy an ad that sells, a listing that gets visits, a channel that publishes every week, a store with people in it.",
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
    "Most ad accounts die from creative fatigue, not media buying.",
    "We engineer synthetic video built to hold the first three seconds—for skincare, consumer apps, performance agencies, and high-ticket VSLs.",
    "No shoots. No studio bottlenecks. Thirty variations ready to test in five days.",
    "Only the frame in focus earns the click.",
  ],
  segments: {
    title: "FOUR KINDS OF BUSINESS. ONE STUDIO.",
    lead: "Pick yours. The request starts with the questions that fit it.",
    go: "Start",
    rows: {
      online: { name: "You sell online", line: "Ad creatives for Meta, TikTok and your store, in enough volume to test." },
      realestate: { name: "You sell real estate", line: "Videos and images for new developments and ready homes, without a film crew." },
      youtube: { name: "You make YouTube videos", line: "Intros, scenes and thumbnails so the channel publishes more often." },
      local: { name: "You run a physical business", line: "Videos of the store, the factory and the products to advertise in your area." },
    },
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
  footer: { replay: "Replay Intro", start: "Start a request" },
};

const pt: HomeCopy = {
  meta: {
    title: "TZOLKIN — Estúdio de criativos sintéticos",
    description: "Vídeo e imagem sintéticos sob pedido para quem vende na internet, vende imóveis, publica no YouTube ou tem negócio físico. Sem gravação.",
  },
  nav: { show: "Início", work: "Trabalhos", thesis: "Tese", engage: "Ofertas", cta: "Fazer um pedido", openMenu: "Abrir menu", closeMenu: "Fechar menu", primary: "Navegação principal", mobile: "Navegação no celular" },
  phone: { sponsored: "Patrocinado", learnMore: "Saiba mais" },
  hero: {
    kicker: "ESTÚDIO DE CRIATIVOS SINTÉTICOS",
    title: "VÍDEO E IMAGEM PARA VENDER.\nSEM GRAVAR NADA.",
    lead: "Criativos sintéticos sob pedido, sem câmera e sem equipe. Escolha o que você faz:",
    audiencesLabel: "Para quem é",
    audiences: { online: "Vendo na internet", realestate: "Vendo imóveis", youtube: "Faço vídeo para o YouTube", local: "Tenho um negócio físico" },
    cta: "Fazer um pedido",
    feed: "Ver os criativos",
    title2: "NINGUÉM COMPRA VÍDEO BONITO DE IA.",
    lead2: "Compra anúncio que vende, imóvel que recebe visita, canal que publica toda semana, loja com movimento.",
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
    "A maioria das contas de anúncio morre de fadiga de criativo, não de compra de mídia.",
    "Fazemos vídeo sintético para segurar os três primeiros segundos: skincare, apps de consumo, agências de performance e VSLs de ticket alto.",
    "Sem gravação. Sem gargalo de estúdio. Trinta variações prontas para testar em cinco dias.",
    "Só o frame em foco ganha o clique.",
  ],
  segments: {
    title: "QUATRO TIPOS DE NEGÓCIO. UM ESTÚDIO.",
    lead: "Escolha o seu. O pedido começa pelas perguntas que servem para ele.",
    go: "Começar",
    rows: {
      online: { name: "Você vende na internet", line: "Criativos de anúncio para Meta, TikTok e loja online, em volume para testar." },
      realestate: { name: "Você vende imóveis", line: "Vídeos e imagens de lançamento e de imóvel pronto, sem equipe de filmagem." },
      youtube: { name: "Você faz vídeo para o YouTube", line: "Aberturas, cenas e thumbnails para o canal publicar mais." },
      local: { name: "Você tem um negócio físico", line: "Vídeos da loja, da fábrica e dos produtos para anunciar na sua região." },
    },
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
  footer: { replay: "Rever a intro", start: "Fazer um pedido" },
};

export const homeCopy: Record<Locale, HomeCopy> = { en, pt };
