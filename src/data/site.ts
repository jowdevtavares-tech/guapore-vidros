/**
 * Conteúdo e dados do site.
 * ------------------------------------------------------------------
 * TROQUE APENAS ESTE ARQUIVO PARA ATUALIZAR O CONTEÚDO DO SITE.
 * Os campos marcados com "ajuste" são placeholders de demonstração.
 */

export const contact = {
  // ajuste: número no formato internacional, só dígitos (55 + DDD + número)
  whatsapp: '5500000000000',
  whatsappLabel: 'WhatsApp',
  phone: '+55 (00) 0000-0000',
  email: 'contato@guaporevidros.com.br',
  addressLines: ['Rua das Indústrias, 330', 'Atendimento em toda a região'],
  hours: 'Seg a Sex — 8h às 18h',
};

export const waLink = (message?: string) =>
  `https://wa.me/${contact.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

export const brand = {
  name: 'Guaporé',
  suffix: 'Vidros',
  tagline: 'Vidro sob medida, feito do jeito certo.',
};

export const statusBar = [
  'Agenda aberta para 2026',
  'Distribuidora de Vidros em Rio Branco-AC',
  'Atendemos toda a região',
];

export const nav = [
  { label: 'Projetos', href: '#projetos' },
  { label: 'Como funciona', href: '#processo' },
  { label: 'Dúvidas', href: '#faq' },
];

export const hero = {
  words: ['Vidro', 'Fachada', 'Espelho', 'Box', 'Portas', 'Janelas'],
  // A marca "Blindex" é registrada (Saint-Gobain): use apenas se a Guaporé
  // realmente revende/trabalha com vidro Blindex original.
  line2Left: 'Blindex',
  line2Right: 'Original.',
  paragraph:
    'Uma equipe só para medir, fabricar, instalar e dar assistência — para quem quer a obra pronta no prazo, no orçamento e sem surpresa.',
  primaryCta: 'Pedir orçamento',
  secondaryCta: 'Ver projetos',
  promise: {
    value: '24',
    unit: 'h',
    caption: 'Resposta em até 24 horas úteis',
    note: 'Contados a partir do pedido de orçamento',
  },
  quickstart: {
    title: 'O que você precisa?',
    step: 'Etapa 1 / 4',
    cta: 'Continuar para o orçamento',
    options: [
      'Box e espelhos',
      'Vidro temperado',
      'Fachadas',
      'Divisórias',
      'Guarda-corpos',
      'Manutenção',
      'Outro',
    ],
  },
};

export const manifesto = {
  eyebrow: 'Desde 2009 — mais de 120 obras',
  title: ['Uma equipe.', 'Todas as etapas.'],
  cta: 'Pedir orçamento',
  cta2: 'Como funciona',
};

export const servicesIntro = {
  eyebrow: 'O que você faz?',
  index: '01',
  title: ['Seis serviços.', 'Um responsável só.'],
  note: 'Contrate um serviço ou todos. De qualquer forma você tem um contrato, um prazo e uma pessoa que atende o telefone.',
};

export type Service = {
  n: string;
  title: string;
  sub: string;
  desc: string;
  tags: string[];
  image: string;
  keyword: string;
  step: string;
};

export const services: Service[] = [
  {
    n: '01',
    title: 'Vidro temperado',
    sub: 'Corte, têmpera e furação sob medida.',
    desc: 'Corte, lapidação, furação e têmpera no mesmo galpão — um só responsável do primeiro desenho até a peça instalada.',
    tags: ['Corte sob medida', 'Têmpera', 'Lapidação', 'Furação'],
    image: '/img/photos/service-fachada.webp',
    keyword: 'FABRICAÇÃO',
    step: 'Cortar',
  },
  {
    n: '02',
    title: 'Boxes e espelhos',
    sub: 'Banheiro pronto, sem retrabalho.',
    desc: 'Box sob medida, espelhos com iluminação e prateleiras: medidos no local, fabricados com precisão e instalados no dia combinado.',
    tags: ['Box de canto', 'Box frontal', 'Espelho LED', 'Prateleira'],
    image: '/img/photos/service-box.webp',
    keyword: 'INTERIORES',
    step: 'Montar',
  },
  {
    n: '03',
    title: 'Fachadas e vitrines',
    sub: 'A vitrine valoriza o ponto.',
    desc: 'Pele de vidro, vitrines e portas automáticas com projeto executivo, cálculo de vento e instalação em altura com equipe habilitada.',
    tags: ['Pele de vidro', 'Vitrine', 'Porta automática', 'Brises'],
    image: '/img/photos/facade-dusk.webp',
    keyword: 'FACHADAS',
    step: 'Fechar',
  },
  {
    n: '04',
    title: 'Divisórias e esquadrias',
    sub: 'Ambiente separado sem obra pesada.',
    desc: 'Divisórias de vidro para escritórios e consultórios: luminosidade preservada, acústica melhor e montagem limpa, sem quebra-quebra.',
    tags: ['Divisória fixa', 'De correr', 'Porta de vidro', 'Caixilho'],
    image: '/img/photos/service-divisoria.webp',
    keyword: 'ESCRITÓRIOS',
    step: 'Separar',
  },
  {
    n: '05',
    title: 'Guarda-corpos e sacadas',
    sub: 'Segurança com linha fina.',
    desc: 'Guarda-corpo, corrimão e sacada de vidro laminado com fixação calculada e laudo — segurança normativa sem perder o visual.',
    tags: ['Sacada', 'Escada', 'Laminado', 'Fixação pontual'],
    image: '/img/photos/service-guarda-corpo.webp',
    keyword: 'ESTRUTURAS',
    step: 'Proteger',
  },
  {
    n: '06',
    title: 'Manutenção e trocas',
    sub: 'Vidro quebrado, resolvido no dia.',
    desc: 'Troca de vidro temperado, reajuste de ferragem e atendimento de emergência para lojas, condomínios e obras em andamento.',
    tags: ['Emergência', 'Troca de vidro', 'Ferragens', 'Reajuste'],
    image: '/img/photos/service-manutencao.webp',
    keyword: 'ASSISTÊNCIA',
    step: 'Cuidar',
  },
];

export const projectFilters = [
  'Todos',
  'Residencial',
  'Comercial',
  'Corporativo',
  'Hotelaria',
  'Saúde',
  'Industrial',
];

export type Project = {
  category: string;
  n: string;
  year: string;
  place: string;
  title: string;
  specs: { k: string; v: string }[];
  image: string;
};

export const projects: Project[] = [
  {
    category: 'Residencial',
    n: '01',
    year: '2024',
    place: 'Jardim das Acácias',
    title: 'Sacada Alto da Serra',
    specs: [
      { k: 'Área', v: '48 m²' },
      { k: 'Sistema', v: 'Guarda-corpo laminado' },
    ],
    image: '/img/photos/project-01.webp',
  },
  {
    category: 'Comercial',
    n: '02',
    year: '2023',
    place: 'Centro',
    title: 'Vitrine Rua Sete',
    specs: [
      { k: 'Área', v: '26 m²' },
      { k: 'Sistema', v: 'Vitrine e porta automática' },
    ],
    image: '/img/photos/project-02.webp',
  },
  {
    category: 'Corporativo',
    n: '03',
    year: '2024',
    place: 'Distrito Industrial',
    title: 'Edifício Vergara',
    specs: [
      { k: 'Área', v: '210 m²' },
      { k: 'Sistema', v: 'Guarda-corpo frameless' },
    ],
    image: '/img/photos/project-03.webp',
  },
  {
    category: 'Hotelaria',
    n: '04',
    year: '2023',
    place: 'Zona Norte',
    title: 'Pousada Serra Azul',
    specs: [
      { k: 'Área', v: '84 m²' },
      { k: 'Sistema', v: 'Boxes e espelhos' },
    ],
    image: '/img/photos/project-04.webp',
  },
  {
    category: 'Saúde',
    n: '05',
    year: '2024',
    place: 'Centro Clínico',
    title: 'Clínica São Lucas',
    specs: [
      { k: 'Área', v: '120 m²' },
      { k: 'Sistema', v: 'Esquadrias e divisórias' },
    ],
    image: '/img/photos/project-05.webp',
  },
  {
    category: 'Industrial',
    n: '06',
    year: '2022',
    place: 'Distrito Industrial',
    title: 'Galpão Fachada Modular',
    specs: [
      { k: 'Área', v: '640 m²' },
      { k: 'Sistema', v: 'Fachada em pele de vidro' },
    ],
    image: '/img/photos/project-06.webp',
  },
];

export const processIntro = {
  index: '02',
  eyebrow: 'Como funciona?',
  title: ['Três etapas.', 'Zero surpresa.'],
  note: 'Você sempre sabe o que acontece depois, quanto custa e quem faz cada parte. A Guaporé projeta e produz; a medição e a instalação ficam com o vidraceiro.',
};

export const processSteps = [
  {
    when: 'No local',
    n: '01',
    title: 'Medir',
    desc: 'A medição é do vidraceiro: vão, esquadro e nível conferidos no local, com o que precisa estar pronto antes de o vidro chegar. A medida chega para a gente e vira desenho antes do corte.',
    deliverable: 'Medida e desenho',
  },
  {
    when: 'Semana 1',
    n: '02',
    title: 'Projetar e produzir',
    desc: 'Projeto executivo, orçamento fechado por escrito e a peça produzida em nossa indústria: corte, lapidação, furação e têmpera. O prazo acertado não muda depois de aprovado.',
    deliverable: 'Projeto, prazo e peças prontas',
  },
  {
    when: 'Na entrega',
    n: '03',
    title: 'Instalar',
    desc: 'A instalação é do vidraceiro, com as peças entregues prontas, identificadas e na data combinada. Dúvida na obra, a gente atende direto com quem produziu.',
    deliverable: 'Peças entregues na data',
  },
];

export const faqIntro = {
  index: '03',
  eyebrow: 'Mais alguma coisa?',
  title: ['Respostas', 'diretas.'],
};

export const faqs = [
  {
    q: 'Qual o prazo para receber?',
    a: 'Box, espelhos e divisórias saem em 5 a 10 dias úteis depois da medição aprovada. Fachadas e obras grandes têm cronograma próprio, entregue junto com o orçamento.',
  },
  {
    q: 'Vidro temperado ou laminado: qual escolher?',
    a: 'Temperado para banheiro, porta, vitrine e onde a resistência mecânica manda. Laminado para sacada, guarda-corpo e coberturas, porque fica preso na moldura mesmo que quebre. A gente explica a diferença no local.',
  },
  {
    q: 'Vocês instalam em obra em andamento?',
    a: 'Sim, e é a maior parte do que fazemos. A instalação entra na frente do seu cronograma, com data acertada por escrito e coordenação direta com o mestre de obras.',
  },
  {
    q: 'Com quem eu falo depois de fechar?',
    a: 'Com a mesma pessoa que fez a medição. Ela acompanha fabricação, instalação e assistência, e atende no WhatsApp direto, sem passar por central.',
  },
  {
    q: 'E se o vidro quebrar depois?',
    a: 'Garantia registrada em contrato e troca prioritária. Para condomínios, lojas e clínicas existe o contrato de manutenção com prazo de resposta acertado.',
  },
];

export const footerLinks = {
  company: [
    { label: 'Projetos', href: '#projetos' },
    { label: 'Como funciona', href: '#processo' },
    { label: 'Dúvidas', href: '#faq' },
    { label: 'Pedir orçamento', href: '#orcamento' },
  ],
};

