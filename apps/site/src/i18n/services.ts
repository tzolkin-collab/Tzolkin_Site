import { CLONE_SECONDS, CLONE_SETUP_BR, money } from "@/lib/plans";
import type { Locale } from "./home";

export const SERVICES = ["clone", "voice", "ai", "motion", "edit"] as const;
export type ServiceId = (typeof SERVICES)[number];

interface Service {
  name: string;
  /** What the client says when this is the right service. It is also the question for the sales meeting. */
  want: string;
  title: string;
  body: string;
  /** What the client sends, what we do, what arrives. */
  send: string;
  make: string;
  get: string;
}

export interface ServicesCopy {
  meta: { title: string; description: string };
  nav: string;
  title: string;
  lead: string;
  /** The heading of the same list on the home page. */
  homeTitle: string;
  homeLink: string;
  labels: { send: string; make: string; get: string };
  ask: string;
  /** What creating the clone costs, next to its button. */
  clonePrice: string;
  items: Record<ServiceId, Service>;
  onboarding: {
    step: (n: number, total: number) => string;
    aiNote: string;
    steps: { name: string; body: string; screen: string }[];
    photos: [string, string, string];
    photosTip: string;
    read: string;
    recording: string;
    consent: string;
    consentItems: string[];
    signed: string;
    approve: string;
    adjust: string;
    scripts: string[];
    approved: string;
    waiting: string;
  };
  voiceTracks: { name: string; time: string }[];
  timeline: { raw: string; cut: string; captions: string; captionWords: string[]; sound: string; alt: string };
  /** Before the service's name, in the note of the request. */
  noteLabel: string;
  play: string;
  pause: string;
  end: { title: string; body: string; plans: string };
}

/**
 * The five services Gustavo listed on 28 Dec 2026.
 * 🟡 The material we ask for cloning (photos, minutes of speech) is a proposal. Only the clone of a person has a price, and only in reais (src/lib/plans.ts); the voice alone and editing are quoted.
 */
export const servicesCopy: Record<Locale, ServicesCopy> = {
  pt: {
    meta: { title: "Serviços — TZOLKIN", description: "Clone da pessoa, clone da voz, criativo feito com IA, motion design e edição de vídeo: o que você manda, o que a gente faz e o que você recebe." },
    nav: "Serviços",
    title: "Qual vídeo resolve o seu caso?",
    lead: "São cinco serviços, e dá para combinar mais de um. Comece pela frase que parece com a sua.",
    homeTitle: "Como você quer o seu vídeo?",
    homeLink: "Ver como cada um funciona",
    labels: { send: "Você manda", make: "A gente faz", get: "Você recebe" },
    ask: "Pedir este serviço",
    clonePrice: `A criação do clone custa ${money(CLONE_SETUP_BR, "BR")}, uma vez só. Depois, cada vídeo de até ${CLONE_SECONDS} segundos conta como um vídeo do seu plano.`,
    items: {
      clone: {
        name: "Clone da pessoa",
        want: "Quero aparecer sem gravar toda semana",
        title: "Você grava uma vez. Depois, só aprova o roteiro.",
        body: "Criamos uma versão sua em vídeo, com o seu rosto, o seu jeito e a sua voz. O cenário e a roupa podem mudar de um vídeo para o outro. Serve para quem é o rosto do negócio: corretor, médico, dono de loja, consultor.",
        send: "Fotos, um vídeo seu falando e a sua autorização.",
        make: "O clone, os roteiros e cada vídeo, com edição e legenda.",
        get: "Vídeos verticais com você falando, prontos para postar.",
      },
      voice: {
        name: "Clone da voz",
        want: "Quero só a minha voz no vídeo",
        title: "A sua voz em todo anúncio, sem estúdio.",
        body: "Você grava uma vez e a gente usa a sua voz para narrar vídeos de produto, de imóvel ou animações. Mudou o preço ou a data? A narração muda sem você gravar de novo.",
        send: "Um áudio seu, falando em um lugar silencioso, e a sua autorização.",
        make: "A voz clonada e a narração de cada roteiro que você aprovar.",
        get: "O vídeo narrado com a sua voz.",
      },
      ai: {
        name: "Criativo feito com IA",
        want: "Quero o anúncio pronto, sem gravar nada",
        title: "O vídeo inteiro criado com IA.",
        body: "Pessoa, cenário, produto e movimento são criados do zero. É o caminho para imóvel que ainda está na planta, para produto e para loja que precisa de volume.",
        send: "Fotos do produto ou do imóvel e o link do seu site ou perfil.",
        make: "O roteiro, as cenas com IA, a narração e a edição.",
        get: "O anúncio pronto, sem câmera e sem ator.",
      },
      motion: {
        name: "Motion design",
        want: "Quero explicar a minha oferta em segundos",
        title: "Letras, desenhos e formas que explicam por você.",
        body: "Funciona quando a ideia vale mais que o rosto: uma oferta, um número, um serviço difícil de mostrar. Seguimos as cores e a letra da sua marca.",
        send: "A mensagem, o seu logo e as suas cores.",
        make: "O texto, o desenho de cada cena, a animação e o som.",
        get: "Uma animação curta que dá para entender sem som.",
      },
      edit: {
        name: "Edição de vídeo",
        want: "Já gravei, falta editar",
        title: "Você gravou. A gente transforma em anúncio.",
        body: "Tiramos o que sobra, juntamos os melhores trechos e colocamos legenda, trilha e ritmo. A IA acelera o trabalho e uma pessoa confere cada vídeo antes da entrega. Se quiser mudar algo, a alteração é grátis.",
        send: "As gravações como estão, sem cortar nada.",
        make: "A escolha dos trechos, os cortes, a legenda, a cor e o som.",
        get: "Vídeos curtos, cada um com uma ideia só.",
      },
    },
    onboarding: {
      step: (n, total) => `Passo ${n} de ${total}`,
      aiNote: "Tela de exemplo. A pessoa foi criada com IA.",
      steps: [
        { name: "Mande três fotos", body: "De frente, de perto e no lugar onde você trabalha.", screen: "Três fotos suas" },
        { name: "Grave dois minutos falando", body: "No celular, com o seu jeito normal. Mandamos o texto para você ler.", screen: "Agora, a sua voz" },
        { name: "Autorize o uso", body: "O clone é seu. Só usamos a sua imagem e a sua voz no que você aprovar.", screen: "A sua autorização" },
        { name: "Aprove o teste", body: "Você vê o clone antes de qualquer vídeo ir ao ar. Se algo não parece com você, a gente ajusta.", screen: "Ficou parecido com você?" },
        { name: "Daí em diante, só os roteiros", body: "Você lê, aprova e recebe o vídeo pronto.", screen: "Roteiros para aprovar" },
      ],
      photos: ["De frente", "De perto", "No trabalho"],
      photosTip: "Luz no rosto, sem óculos escuros e sem filtro.",
      read: "“Oi, eu sou o Rafael, e hoje eu vou te mostrar como a gente trabalha aqui na loja.”",
      recording: "Gravando",
      consent: "Autorizo a Tzolkin a criar o meu clone.",
      consentItems: ["Só nos vídeos que eu aprovar", "Só para o meu negócio", "Posso pedir para apagar"],
      signed: "Assinar",
      approve: "Aprovar",
      adjust: "Pedir ajuste",
      scripts: ["Por que o cliente volta", "Três erros na hora de comprar", "O que chegou esta semana"],
      approved: "Aprovado",
      waiting: "Ler e aprovar",
    },
    voiceTracks: [
      { name: "Oferta de sábado", time: "0:12" },
      { name: "Lançamento do mês", time: "0:18" },
      { name: "Recado para quem já é cliente", time: "0:09" },
    ],
    timeline: { raw: "O que você gravou", cut: "O que vai ao ar", captions: "Legenda", captionWords: ["Olha esse", "detalhe:", "ele vai", "com", "tudo"], sound: "Trilha", alt: "Quadros de uma gravação, com os trechos cortados apagados e os escolhidos juntos embaixo" },
    noteLabel: "Serviço", play: "Reproduzir", pause: "Pausar",
    end: { title: "Ainda em dúvida?", body: "Conte o que você vende e a gente indica o serviço. O preço chega por e-mail, antes de começar. A edição e o clone só da voz têm orçamento próprio, porque dependem do material.", plans: "Ver os planos de vídeo" },
  },
  en: {
    meta: { title: "Services — TZOLKIN", description: "A clone of you, a clone of your voice, AI-made creatives, motion design and video editing: what you send, what we do and what you get." },
    nav: "Services",
    title: "Which video fits your case?",
    lead: "There are five services, and you can combine them. Start with the sentence that sounds like you.",
    homeTitle: "How do you want your video?",
    homeLink: "See how each one works",
    labels: { send: "You send", make: "We make", get: "You get" },
    ask: "Ask for this service",
    clonePrice: `Creating the clone is a one-time fee, quoted before we start. After that, each video of up to ${CLONE_SECONDS} seconds counts as one video of your plan.`,
    items: {
      clone: {
        name: "A clone of you",
        want: "I want to appear without filming every week",
        title: "You record once. After that, you only approve the script.",
        body: "We create a version of you on video, with your face, your manner and your voice. The setting and the outfit can change from one video to the next. It is for people who are the face of the business: agents, doctors, shop owners, consultants.",
        send: "Photos, a video of you talking and your permission.",
        make: "The clone, the scripts and every video, edited and captioned.",
        get: "Vertical videos of you talking, ready to post.",
      },
      voice: {
        name: "A clone of your voice",
        want: "I want only my voice in the video",
        title: "Your voice in every ad, with no studio.",
        body: "You record once and we use your voice to narrate product videos, property videos or animations. New price or date? The narration changes without a new recording.",
        send: "A recording of you talking somewhere quiet, and your permission.",
        make: "The cloned voice and the narration of each script you approve.",
        get: "The video, narrated in your voice.",
      },
      ai: {
        name: "AI-made creative",
        want: "I want a finished ad without filming anything",
        title: "The whole video, created with AI.",
        body: "People, places, product and movement are created from scratch. It suits property that isn't built yet, products, and stores that need volume.",
        send: "Photos of the product or property and the link to your site or profile.",
        make: "The script, the AI scenes, the narration and the edit.",
        get: "The finished ad, with no camera and no actor.",
      },
      motion: {
        name: "Motion design",
        want: "I want to explain my offer in seconds",
        title: "Type, drawings and shapes that explain it for you.",
        body: "It works when the idea matters more than a face: an offer, a number, a service that is hard to show. We follow your brand's colors and type.",
        send: "The message, your logo and your colors.",
        make: "The text, the design of each scene, the animation and the sound.",
        get: "A short animation that makes sense with the sound off.",
      },
      edit: {
        name: "Video editing",
        want: "I already filmed it, it just needs editing",
        title: "You filmed it. We turn it into an ad.",
        body: "We take out what is extra, join the best parts and add captions, music and pace. AI speeds up the work and a person checks every video before delivery. If you want something changed, the change is free.",
        send: "The recordings as they are, uncut.",
        make: "Choosing the parts, the cuts, the captions, the color and the sound.",
        get: "Short videos, each with a single idea.",
      },
    },
    onboarding: {
      step: (n, total) => `Step ${n} of ${total}`,
      aiNote: "Example screen. The person was created with AI.",
      steps: [
        { name: "Send three photos", body: "From the front, up close and in the place where you work.", screen: "Three photos of you" },
        { name: "Record two minutes of you talking", body: "On your phone, the way you normally talk. We send you the text to read.", screen: "Now, your voice" },
        { name: "Give permission", body: "The clone is yours. We only use your image and voice in what you approve.", screen: "Your permission" },
        { name: "Approve the test", body: "You see the clone before any video goes live. If something doesn't look like you, we adjust it.", screen: "Does it look like you?" },
        { name: "From then on, just the scripts", body: "You read, approve and get the finished video.", screen: "Scripts to approve" },
      ],
      photos: ["Front", "Close up", "At work"],
      photosTip: "Light on your face, no sunglasses, no filter.",
      read: "“Hi, I'm Rafael, and today I'll show you how we work here at the store.”",
      recording: "Recording",
      consent: "I allow Tzolkin to create my clone.",
      consentItems: ["Only in videos I approve", "Only for my business", "I can ask to delete it"],
      signed: "Sign",
      approve: "Approve",
      adjust: "Ask for a change",
      scripts: ["Why customers come back", "Three mistakes when buying", "What arrived this week"],
      approved: "Approved",
      waiting: "Read and approve",
    },
    voiceTracks: [
      { name: "Saturday offer", time: "0:12" },
      { name: "Launch of the month", time: "0:18" },
      { name: "A note to existing customers", time: "0:09" },
    ],
    timeline: { raw: "What you filmed", cut: "What goes live", captions: "Captions", captionWords: ["Look at", "this ring:", "it goes", "with", "anything"], sound: "Music", alt: "Frames of a recording, with the parts cut faded out and the chosen ones joined below" },
    noteLabel: "Service", play: "Play", pause: "Pause",
    end: { title: "Still not sure?", body: "Tell us what you sell and we'll point to the right service. The price comes by e-mail before we start. Editing and cloning only your voice are quoted on their own, because they depend on your material.", plans: "See the video plans" },
  },
};
