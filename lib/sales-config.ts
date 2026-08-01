export const salesConfig = {
  product: {
    name: "Emprego Rápido",
    format: "Método digital em PDF",
    pages: 40,
    promise:
      "Um passo a passo prático para organizar sua busca, melhorar seu currículo e se apresentar com mais confiança nos processos seletivos.",
    checkoutUrl: "https://pay.cakto.com.br/xzi9krb_1005370",
    price: 19.9,
    priceLabel: "R$ 19,90",
    originalPriceLabel: "R$ 47,00",
    installments: "Pagamento único, sem mensalidade",
    paymentMethods: ["PIX", "Cartão"],
    access: "Acesso liberado após a confirmação do pagamento",
    devices: "Celular, computador ou tablet",
  },
  campaignEndAt: null as string | null,
  customersCount: null as number | null,
  contents: [
    "Defina seu objetivo profissional",
    "O currículo que o recrutador realmente lê",
    "Como aparecer no radar dos recrutadores",
    "Como mostrar seu valor no currículo",
    "Como escolher as empresas certas",
    "Onde buscar emprego com estratégia",
    "Como se preparar para entrevistas",
    "Como continuar crescendo após a recolocação",
  ],
  practicalResources: [
    {
      title: "Currículo estratégico e ATS",
      description:
        "Orientações para organizar o currículo, destacar resultados e usar palavras-chave com mais critério.",
    },
    {
      title: "LinkedIn e plataformas de vagas",
      description:
        "Como fortalecer sua presença profissional e buscar oportunidades com mais foco.",
    },
    {
      title: "Candidaturas e entrevistas",
      description:
        "Estratégias para escolher vagas e apresentar suas experiências com clareza e confiança.",
    },
    {
      title: "Exercícios práticos",
      description:
        "Atividades para aplicar o conteúdo e organizar cada etapa da sua busca profissional.",
    },
  ],
  bonuses: [] as Array<{
    name: string;
    description: string;
    image: string;
    perceivedValue?: string;
  }>,
  testimonials: [] as Array<{
    quote: string;
    name: string;
    detail?: string;
    rating?: number;
    avatar?: string;
  }>,
  guarantee: {
    days: 7,
    title: "Você pode conhecer o material com tranquilidade",
    description:
      "Você tem 7 dias para conhecer o conteúdo. Caso o material não corresponda ao que foi apresentado, poderá solicitar o reembolso dentro do prazo informado na política da oferta.",
  },
  creator: {
    name: "Carolina Moura",
    photo: "/hero.jpg",
    role: "Psicóloga Organizacional",
    credentials: ["Especialista em Recolocação Profissional", "CRP 04/69578"],
    bio:
      "Depois de se formar em Recursos Humanos e Psicologia, Carolina passou a atuar em processos seletivos e recrutamento para diferentes empresas. A partir da própria trajetória e da experiência dos dois lados da seleção, criou o Emprego Rápido.",
    quote:
      "Conseguir um emprego não é apenas uma questão de sorte. É questão de estratégia, posicionamento e método.",
  },
  faq: [
    {
      question: "Como recebo o material?",
      answer:
        "O acesso é liberado após a confirmação do pagamento. Você recebe um guia digital em PDF para consultar no seu ritmo.",
    },
    {
      question: "O produto é físico ou digital?",
      answer:
        "É um produto 100% digital. Nenhum material físico será enviado.",
    },
    {
      question: "Serve para quem está desempregado ou busca o primeiro emprego?",
      answer:
        "Sim. O conteúdo ajuda a organizar competências, cursos, experiências acadêmicas e potencial profissional, mesmo para quem ainda não tem experiência formal.",
    },
    {
      question: "Serve para quem já tem experiência?",
      answer:
        "Sim. O material mostra como transformar tarefas em resultados e melhorar o posicionamento profissional.",
    },
    {
      question: "Posso acessar pelo celular?",
      answer:
        "Sim. O PDF pode ser acessado pelo celular, computador ou tablet, sem instalar um programa específico.",
    },
    {
      question: "O material garante que vou conseguir um emprego?",
      answer:
        "Não. O material não garante contratação. Ele oferece ferramentas e orientações para tornar sua busca mais organizada, estratégica e profissional.",
    },
    {
      question: "Como funciona a garantia?",
      answer:
        "Você tem 7 dias para solicitar o reembolso, conforme as condições informadas no momento da compra.",
    },
    {
      question: "Quais são as formas de pagamento?",
      answer: "A oferta aceita PIX e cartão, conforme as opções exibidas no checkout.",
    },
  ],
  legal: {
    termsUrl: null as string | null,
    privacyUrl: null as string | null,
    refundUrl: null as string | null,
    support: null as string | null,
    businessInfo: null as string | null,
  },
} as const;

export const trackedQueryParams = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
] as const;
