/**
 * Conteúdo da home, voltada a quem vende serviço e a quem vende produto.
 * Mantido separado de servicesData/pricingData, que alimentam /servicos e os formulários.
 */

export interface ApplicationItem {
  slug: string;
  title: string;
  audience: string;
  /** Frase curta de para-quem usada nos cartoes do bento. */
  forWho: string;
  delivers: string;
  chips: string[];
  ctaText: string;
  href: string;
}

// Os hrefs dependem de /crm-com-ia e de /forms (parâmetro `aplicacao`).
export const applications: ApplicationItem[] = [
  {
    slug: 'crm-com-ia',
    forWho: 'Para quem perde orçamento de vista.',
    title: 'Site com CRM',
    audience:
      'Prestadores de serviço e lojas que hoje dividem os contatos entre conversa, planilha e caderno.',
    delivers:
      'O contato entra pelo site e fica registrado com responsável, etapa e próximo passo.',
    chips: ['Site com formulário', 'Clientes e negociações', 'Próximo passo'],
    ctaText: 'Conhecer o Site com CRM',
    href: '/crm-com-ia',
  },
  {
    slug: 'agentes-ia',
    forWho: 'Para serviços e lojas que respondem as mesmas perguntas todo dia.',
    title: 'Atendente com IA no WhatsApp',
    audience:
      'Prestadores de serviço e lojas que recebem contatos pelo WhatsApp.',
    delivers:
      'Responde com as informações que você aprovou, entende o pedido e chama uma pessoa quando precisa.',
    chips: ['WhatsApp', 'Entende o pedido', 'Chama uma pessoa'],
    ctaText: 'Quero o Atendente',
    href: '/forms?aplicacao=agentes-ia&suite=atendente',
  },
  {
    slug: 'ecommerce-marketplace',
    forWho: 'Para quem vende pelo WhatsApp ou Instagram e quer vender também pelo próprio site.',
    title: 'Loja online',
    audience:
      'Lojas que já vendem conversando e querem um endereço próprio para vender.',
    delivers:
      'Catálogo, carrinho e pagamento. Ligações com outros canais são avaliadas na proposta.',
    chips: ['Catálogo', 'Carrinho', 'Pagamento'],
    ctaText: 'Quero uma loja online',
    href: '/forms?aplicacao=ecommerce-marketplace&vende=produto',
  },
  {
    slug: 'fiscal',
    forWho: 'Para operações que emitem nota fiscal na mão.',
    title: 'Automação fiscal',
    audience: 'Operações que emitem nota fiscal manualmente ou a partir de várias fontes de pedido.',
    delivers:
      'Emissão automática de nota fiscal a partir do pedido, com registro de cada emissão e tratamento das que falham.',
    chips: ['Emissão automática', 'Registro de cada emissão', 'Tratamento de falhas'],
    ctaText: 'Conversar sobre nota fiscal',
    href: '/forms?aplicacao=fiscal',
  },
  {
    slug: 'piloto',
    forWho: 'Para quem já tem um protótipo ou MVP e precisa da próxima versão.',
    title: 'Evoluir um piloto existente',
    audience:
      'Quem já tem um protótipo, um MVP ou um sistema funcionando em parte, inclusive criado com ferramentas de IA.',
    delivers:
      'Revisão do que existe, correção dos pontos críticos e uma próxima versão com repositório, documentação e testes.',
    chips: ['Revisão do que existe', 'Repositório e documentação', 'Testes'],
    ctaText: 'Conversar sobre meu piloto',
    href: '/forms?aplicacao=piloto',
  },
];

export interface CommitmentItem {
  title: string;
  summary: string;
  deliverables: string[];
}

// Descreve o que é entregue. Sem promessa de certificação.
export const buildCommitments: CommitmentItem[] = [
  {
    title: 'Cibersegurança aplicada',
    summary: 'Segurança definida no desenho do produto: quem acessa quais dados e quais ações.',
    deliverables: [
      'Perfis e permissões documentados por tipo de usuário',
      'Segredos e credenciais fora do código, em variáveis de ambiente ou cofre',
      'Trilha de acesso para ações sensíveis',
    ],
  },
  {
    title: 'Infraestrutura dedicada',
    summary: 'Um ambiente próprio para o seu projeto, com o que é de quem deixado explícito.',
    deliverables: [
      'Lista dos recursos usados (hospedagem, banco, filas, domínio)',
      'Custos de infraestrutura e de serviços externos discriminados na proposta',
      'Responsabilidades de operação separadas entre a TZOLKIN e o cliente',
    ],
  },
  {
    title: 'Código limpo',
    summary: 'Você recebe o produto de um jeito que outra equipe consegue manter.',
    deliverables: [
      'Repositório em nome do cliente',
      'Documentação de instalação, arquitetura e operação',
      'Testes nos fluxos críticos',
      'Handoff ao final do ciclo',
    ],
  },
];

export interface ContractSuite {
  slug: 'atendente' | 'site-crm' | 'sob-medida';
  name: string;
  summary: string;
  price: string;
  /** Mensalidade e prazo, na linha abaixo do preço. */
  terms: string;
  items: string[];
  ctaText: string;
  href: string;
  highlight?: boolean;
}

// Preços e prazos aprovados pelo dono em 25/12/2026. A condição do Atendente vale para os 3 primeiros clientes:
// quando as vagas acabarem, trocar para R$ 3.900 + R$ 690 por mês aqui, em FounderSection e em crm-ia/content.
export const contractSuites: ContractSuite[] = [
  {
    slug: 'atendente',
    name: 'Atendente',
    summary: 'Responde no WhatsApp e passa a conversa para a sua equipe.',
    price: 'R$ 2.900',
    terms: '+ R$ 590 por mês · 10 dias úteis',
    items: [
      'Respostas montadas com as informações que você aprovar',
      'Perguntas para entender o que a pessoa procura',
      'Condição para os 3 primeiros clientes. Depois, R$ 3.900 + R$ 690 por mês',
    ],
    ctaText: 'Quero o Atendente',
    href: '/forms?aplicacao=agentes-ia&suite=atendente',
    highlight: true,
  },
  {
    slug: 'site-crm',
    name: 'Site com CRM',
    summary: 'Seu site traz o contato e o CRM mostra o que fazer com ele.',
    price: 'A partir de R$ 7.900',
    terms: '+ R$ 590 por mês · 30 dias úteis',
    items: [
      'Site com formulário ligado ao CRM',
      'Clientes, negociações e próximos passos no mesmo lugar',
      'Acesso separado para cada pessoa da equipe',
    ],
    ctaText: 'Quero o Site com CRM',
    href: '/forms?aplicacao=crm-ia&suite=site-crm',
  },
  {
    slug: 'sob-medida',
    name: 'Sob medida',
    summary: 'Para loja online, integrações ou um sistema que você já tem.',
    price: 'Valor na proposta',
    terms: 'Prazo combinado antes de começar',
    items: [
      'Loja online com catálogo e pagamento',
      'Ligação com os sistemas que você usa, depois de avaliarmos cada um',
      'Melhoria de um sistema ou piloto que já existe',
    ],
    ctaText: 'Quero uma proposta',
    href: '/forms?suite=sob-medida',
  },
];
