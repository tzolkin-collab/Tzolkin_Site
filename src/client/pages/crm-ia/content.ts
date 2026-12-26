export const CTA_HREF = "/forms?aplicacao=crm-ia&suite=site-crm";
export const CTA_LABEL = "Quero o Site com CRM";
export const PRICE_LINE =
  "Site com CRM: a partir de R$ 7.900 + R$ 590 por mês, em 30 dias úteis. Serviços externos aparecem separados na proposta.";

export const forWho = [
  "Você vende serviço e fecha por orçamento, visita ou reunião.",
  "Mais de uma pessoa atende, e ninguém sabe ao certo quem ficou de responder.",
  "Você tem loja e muitas vendas começam em uma conversa.",
];

export const notForWho = [
  "Você ainda recebe poucos contatos. Primeiro vale trabalhar a divulgação.",
  "Sua planilha ou seu CRM já funciona e a equipe usa.",
  "Você quer só uma assinatura pronta para começar hoje.",
];

export const flowSteps = [
  { title: "O contato chega", text: "Pelo formulário do site" },
  { title: "Os dados são guardados", text: "Nome, pedido e origem" },
  { title: "Alguém assume", text: "Cada contato tem um responsável" },
  { title: "A conversa avança", text: "Orçamento, reunião ou visita" },
  { title: "Nada fica solto", text: "O próximo passo está anotado" },
];

export const months = [
  {
    label: "Etapa 1",
    title: "Combinar e montar",
    items: [
      {
        deliverable: "Lista de onde vêm os contatos e de quem atende cada um",
        accept: "Você confere e aprova a lista",
      },
      {
        deliverable: "Site com formulário",
        accept: "Você aprova textos e telas no computador e no celular",
      },
      {
        deliverable: "CRM com as etapas da sua venda",
        accept: "Cada pessoa entra com o próprio acesso",
      },
    ],
  },
  {
    label: "Etapa 2",
    title: "Testar e começar a usar",
    items: [
      {
        deliverable: "Formulário ligado ao CRM",
        accept: "Um contato de teste chega sem ninguém digitar de novo",
      },
      {
        deliverable: "Aviso para quem vai atender",
        accept: "O responsável recebe o aviso no teste",
      },
      {
        deliverable: "Passagem para a equipe",
        accept: "Sua equipe registra e acompanha um contato do começo ao fim",
      },
    ],
  },
];

export const notIncluded = [
  "Atendente com IA, loja online, estoque e nota fiscal. Podem entrar em proposta separada.",
  "Integrações fora do escopo acordado na proposta.",
  "Custos de terceiros: mensagens do WhatsApp, domínio e outros serviços externos, discriminados na proposta.",
  "Migração de bases históricas extensas, salvo se constar na proposta.",
];

export const howWeBuild = [
  {
    title: "Cada pessoa vê o que precisa",
    text: "Você decide quem pode ver e alterar cada informação.",
  },
  {
    title: "Seus dados separados",
    text: "Seu CRM não divide banco de dados com outros clientes.",
  },
  {
    title: "Custos separados",
    text: "A proposta mostra o que você paga à TZOLKIN e aos outros fornecedores.",
  },
  {
    title: "Documentação",
    text: "Você recebe as instruções de uso e de funcionamento do sistema.",
  },
];

export type FaqItem = { q: string; a: string };

export const faq: FaqItem[] = [
  {
    q: "Quanto custa?",
    a: "A partir de R$ 7.900, mais R$ 590 por mês. O valor final depende do tamanho do site e do que será ligado ao CRM. Serviços externos aparecem separados na proposta.",
  },
  {
    q: "Em quanto tempo fica pronto?",
    a: "Em 30 dias úteis. Para cumprir o prazo, precisamos receber seus acessos e conteúdos e ter as etapas aprovadas.",
  },
  {
    q: "Serve para loja?",
    a: "Serve para organizar clientes e conversas. Loja online com catálogo e pagamento tem proposta própria.",
  },
  {
    q: "O Atendente com IA está incluído?",
    a: "Não. Ele custa R$ 2.900 + R$ 590 por mês para os 3 primeiros clientes e fica pronto em 10 dias úteis. Se quiser os dois, montamos uma proposta única.",
  },
  {
    q: "A IA pode responder errado?",
    a: "Pode. Por isso você aprova as informações e testamos com perguntas reais antes de ligar o Atendente. Uma pessoa da equipe pode assumir a conversa.",
  },
  {
    q: "Já tenho um CRM. Preciso trocar?",
    a: "Se ele funciona e a equipe usa, talvez não. Na conversa avaliamos se dá para aproveitar.",
  },
  {
    q: "E os dados e a LGPD?",
    // TODO(PO): validar com jurídico o texto de LGPD (operador/controlador, contrato de tratamento, localização dos dados, provedor de IA).
    a: "Os dados ficam em infraestrutura dedicada ao seu projeto e o acesso é por perfil. A forma de tratamento, o papel de cada parte e os provedores usados são descritos na proposta.",
  },
  {
    q: "Posso ver funcionando antes de contratar?",
    // TODO(PO): demo real; ajustar esta resposta quando existir.
    a: "Ainda não temos demonstração pública. Podemos mostrar o fluxo em uma conversa, usando o seu caso como exemplo.",
  },
];
