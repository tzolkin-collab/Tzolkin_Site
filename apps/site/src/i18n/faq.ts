import { TECH_INFO, TECH_URL } from "@/data/contact";
import { CLONE_SECONDS, CLONE_SETUP_BR, money, EXTRA_BAND, EXTRA_PERCENT, EXTRA_PERCENT_MAX, MIN_MONTHS } from "@/lib/plans";
import type { Locale } from "./home";

interface Question {
  q: string;
  a: string;
  link?: { href: string; label: string };
}

export interface FaqCopy {
  meta: { title: string; description: string };
  title: string;
  groups: { id: string; name: string; items: Question[] }[];
  more: string;
}

/**
 * YOUTUBE: the Creator plan and YouTube channels left these answers on 28 Dec 2026; see MODES in src/lib/plans.ts.
 * Only what is already decided (plans table, request form, Gustavo's decisions of Dec 2026).
 * 🟡 The delivery times per item and the number of revision rounds in "Catálogo e planos" are still proposals, so they are not promised here.
 */
export const faqCopy: Record<Locale, FaqCopy> = {
  pt: {
    meta: { title: "Dúvidas — TZOLKIN", description: "Como funcionam as entregas, os planos e os serviços da Tzolkin." },
    title: "Dúvidas sobre entregas e serviços",
    groups: [
      {
        id: "entrega",
        name: "Entrega",
        items: [
          { q: "Quando recebo os meus vídeos?", a: "Nos planos mensais, as entregas saem toda semana. No Pro e no Master, também no fim de semana. No pedido avulso, a data é combinada antes de começar." },
          { q: "Em quanto tempo uma alteração fica pronta?", a: "No Master, em até 25 horas úteis. Os outros planos também têm alterações, mas sem esse prazo garantido." },
          { q: "As alterações são grátis mesmo?", a: "Sim, em qualquer plano e sem limite de vezes, no vídeo que você já aprovou no roteiro. Se a ideia mudar e o roteiro for outro, conta como um vídeo novo." },
          { q: "O que preciso enviar para começar?", a: "O link da sua loja, do seu site ou do seu perfil e algumas respostas curtas no formulário. Respondemos por e-mail com o escopo e o preço, e a produção começa quando você aprova." },
          { q: "Preciso gravar alguma coisa?", a: "Só se você quiser aparecer no vídeo ou usar a sua voz. Aí você grava uma vez, no celular, e a gente cria o seu clone. Nos outros vídeos, você não grava nada.", link: { href: "/pt/services#clone", label: "Ver como funciona a clonagem" } },
        ],
      },
      {
        id: "planos",
        name: "Planos",
        items: [
          { q: "Posso testar antes de assinar?", a: "Sim. Você recebe um exemplo grátis feito para o seu negócio e só depois decide.", link: { href: "/pt/start", label: "Pedir um exemplo grátis" } },
          { q: "Existe tempo mínimo?", a: `O Starter pode ser cancelado quando você quiser. Pro e Master têm mínimo de ${MIN_MONTHS.pro} meses. O Free não tem mensalidade.` },
          { q: "E se eu precisar de mais vídeos no mês?", a: `No Starter, no Pro e no Master, os ${EXTRA_BAND} primeiros vídeos extras custam o mesmo que os do plano. Depois, cada ${EXTRA_BAND} seguintes saem com mais ${EXTRA_PERCENT}% de desconto, até ${EXTRA_PERCENT_MAX}%.`, link: { href: "/pt/plans", label: "Ver os planos" } },
          { q: "Quanto custa criar o meu clone?", a: `${money(CLONE_SETUP_BR, "BR")}, uma vez só, com a sua imagem e a sua voz. Depois, cada vídeo de até ${CLONE_SECONDS} segundos conta como um vídeo do seu plano.`, link: { href: "/pt/services#clone", label: "Ver o passo a passo" } },
          { q: "Gestão de redes sociais e de anúncios está incluída?", a: "Não. As duas são contratadas à parte, se você quiser." },
        ],
      },
      {
        id: "servicos",
        name: "Serviços",
        items: [
          { q: "Vocês fazem só marketing?", a: `Neste site, você contrata o marketing: vídeos, fotos e animações para anúncio. Sites, CRM, aplicativos e IA são feitos pela nossa própria fábrica de software${TECH_URL ? ", que tem um site só dela" : ""}.`, link: { href: TECH_INFO, label: TECH_URL ? "Abrir o site de tecnologia" : "Ver projetos de tecnologia" } },
          { q: "O que da fábrica já vem no meu plano?", a: "A partir do Pro, automações simples. No Master, também um site completo. A página de conversão simples, com o seu domínio, vem desde o Starter." },
          { q: "CRM e atendente com IA entram no plano?", a: TECH_URL ? "Não. São projetos separados, explicados e pedidos no site de tecnologia." : "Não. São projetos separados do plano.", link: { href: TECH_INFO, label: "Ver CRM e IA" } },
          { q: "Para que tipo de negócio vocês trabalham?", a: "Lojas online, imobiliárias e corretores e negócios físicos, como lojas, fábricas e restaurantes.", link: { href: "/pt/cases", label: "Ver os cases" } },
        ],
      },
    ],
    more: "Não achou a sua dúvida?",
  },
  en: {
    meta: { title: "Questions — TZOLKIN", description: "How deliveries, plans and services work at Tzolkin." },
    title: "Questions about delivery and services",
    groups: [
      {
        id: "delivery",
        name: "Delivery",
        items: [
          { q: "When do I get my videos?", a: "On monthly plans, deliveries go out every week. On Pro and Master, on weekends too. For single orders, we agree on the date before we start." },
          { q: "How long does a change take?", a: "On Master, up to 25 business hours. The other plans include changes too, without that guaranteed time." },
          { q: "Are changes really free?", a: "Yes, on any plan and as many times as you need, for a video whose script you approved. If the idea changes and it needs another script, it counts as a new video." },
          { q: "What do I need to send to start?", a: "The link to your store, site or profile and a few short answers in the form. We reply by e-mail with the scope and the price, and production starts when you approve." },
          { q: "Do I need to film anything?", a: "Only if you want to appear in the video or use your voice. You record once, on your phone, and we create your clone. For every other video, you film nothing.", link: { href: "/services#clone", label: "See how cloning works" } },
        ],
      },
      {
        id: "plans",
        name: "Plans",
        items: [
          { q: "Can I try it before I subscribe?", a: "Yes. You get a free sample made for your business and decide after that.", link: { href: "/start", label: "Ask for a free sample" } },
          { q: "Is there a minimum term?", a: `You can cancel Starter whenever you want. Pro and Master have a ${MIN_MONTHS.pro}-month minimum. Free has no monthly fee.` },
          { q: "What if I need more videos in a month?", a: `On Starter, Pro and Master, the first ${EXTRA_BAND} extra videos cost the same as the ones in the plan. After that, each next ${EXTRA_BAND} cost ${EXTRA_PERCENT}% less, up to ${EXTRA_PERCENT_MAX}%.`, link: { href: "/plans", label: "See the plans" } },
          { q: "What does creating my clone cost?", a: `It is a one-time fee, quoted before we start, and it covers your image and your voice. After that, each video of up to ${CLONE_SECONDS} seconds counts as one video of your plan.`, link: { href: "/services#clone", label: "See the steps" } },
          { q: "Is social media or ad management included?", a: "No. Both are hired separately, if you want them." },
        ],
      },
      {
        id: "services",
        name: "Services",
        items: [
          { q: "Do you only do marketing?", a: `On this site you hire the marketing: videos, photos and animations for ads. Websites, CRM, apps and AI are built by our own software factory${TECH_URL ? ", which has its own site, in Portuguese" : ""}.`, link: { href: TECH_INFO, label: TECH_URL ? "Open the technology site" : "See technology projects (in Portuguese)" } },
          { q: "What does my plan include from the software factory?", a: "From Pro up, simple automations. On Master, a full website too. The simple conversion page, on your own domain, comes with every plan from Starter up." },
          { q: "Are CRM and AI agents part of a plan?", a: TECH_URL ? "No. They are separate projects, explained and requested on the technology site." : "No. They are separate projects, outside the plans.", link: { href: TECH_INFO, label: "See CRM and AI" } },
          { q: "What kinds of business do you work with?", a: "Online stores, real estate agencies and agents, and physical businesses such as stores, factories and restaurants." },
        ],
      },
    ],
    more: "Didn't find your question?",
  },
};
