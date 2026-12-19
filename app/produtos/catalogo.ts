export type CatalogProduct = {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  brand: string;
  modelCode: string;
  amperage: string;
  technology: string;
  price: number;
  warrantyMonths: number;
  applications: string[];
  applicationSummary: string;
  image: string;
  imageNeedsCustomPhoto?: boolean;
  brandPageHref?: string;
  brandPageLabel?: string;
  description: string;
  highlights: string[];
  googleProductCategory: string;
};

export const STORE_CODE = 'MBS-SSA-01';

export const catalogProducts: CatalogProduct[] = [
  {
    id: 'MOURA-M60GD',
    slug: 'bateria-moura-60ah-m60gd',
    title: 'Bateria Moura 60Ah Convencional (M60GD)',
    shortTitle: 'Moura 60Ah M60GD',
    brand: 'Moura',
    modelCode: 'M60GD',
    amperage: '60Ah',
    technology: 'Convencional 12V (Livre de Manutenção)',
    price: 519.9,
    warrantyMonths: 24,
    applications: ['Gol', 'Onix', 'HB20', 'Polo', 'Argo', 'Corolla', 'Civic', 'Sandero', 'Ka'],
    applicationSummary: 'Gol, Onix, HB20, Polo, Argo, Corolla, Civic, Sandero e Ka',
    image: '/images/produtos/moura-convencional.jpg',
    brandPageHref: '/bateria-moura-salvador/',
    brandPageLabel: 'Ver linha completa Moura',
    description:
      'Bateria Moura 60Ah Convencional (M60GD) original de fábrica com 24 meses de garantia. Entrega rápida e instalação gratuita em domicílio em Salvador, com teste prévio do sistema elétrico. Valor à base de troca (entrega da bateria usada/casco).',
    highlights: [
      '24 meses de garantia nacional de fábrica Moura',
      'Peça original das principais montadoras no Brasil',
      'Entrega e instalação grátis em Salvador saindo do STIEP',
      'Teste gratuito de bateria e alternador antes da troca',
    ],
    googleProductCategory: 'Vehicles & Parts > Vehicle Parts & Accessories > Motor Vehicle Parts > Motor Vehicle Electrical > Motor Vehicle Batteries',
  },
  {
    id: 'MOURA-M50ED',
    slug: 'bateria-moura-50ah-m50ed',
    title: 'Bateria Moura 50Ah Convencional (M50ED)',
    shortTitle: 'Moura 50Ah M50ED',
    brand: 'Moura',
    modelCode: 'M50ED',
    amperage: '50Ah',
    technology: 'Convencional 12V (Livre de Manutenção)',
    price: 499.9,
    warrantyMonths: 24,
    applications: ['Onix (entrada)', 'HB20 1.0', 'Kwid', 'Mobi', 'Uno', 'Palio', 'Celta', 'Corsa'],
    applicationSummary: 'Onix (modelos de entrada), HB20 1.0, Kwid, Mobi, Uno, Palio, Celta e Corsa',
    image: '/images/produtos/moura-convencional.jpg',
    brandPageHref: '/bateria-moura-salvador/',
    brandPageLabel: 'Ver linha completa Moura',
    description:
      'Bateria Moura 50Ah Convencional (M50ED) com 24 meses de garantia oficial. Ideal para carros compactos e 1.0 em Salvador, com entrega e instalação gratuitas no local. Valor à base de troca (entrega da bateria usada/casco).',
    highlights: [
      '24 meses de garantia oficial Moura',
      'Ideal para veículos compactos e motores 1.0',
      'Entrega e instalação grátis em Salvador sem taxa extra',
      'Diagnóstico do alternador incluso no atendimento',
    ],
    googleProductCategory: 'Vehicles & Parts > Vehicle Parts & Accessories > Motor Vehicle Parts > Motor Vehicle Electrical > Motor Vehicle Batteries',
  },
  {
    id: 'ZETTA-Z60D',
    slug: 'bateria-zetta-60ah-z60d',
    title: 'Bateria Zetta 60Ah (Z60D — 2ª Linha Moura)',
    shortTitle: 'Zetta 60Ah Z60D',
    brand: 'Zetta',
    modelCode: 'Z60D',
    amperage: '60Ah',
    technology: 'Convencional 12V (Fabricada pelo Grupo Moura)',
    price: 409.9,
    warrantyMonths: 18,
    applications: ['Gol', 'Onix', 'HB20', 'Palio', 'Fox', 'Voyage', 'Sandero', 'Prisma'],
    applicationSummary: 'Gol, Onix, HB20, Palio, Fox, Voyage, Sandero e Prisma',
    image: '/images/produtos/zetta-60ah-v2.jpg',
    brandPageHref: '/bateria-zetta-salvador/',
    brandPageLabel: 'Ver linha completa Zetta',
    description:
      'Bateria Zetta 60Ah (Z60D), 2ª linha produzida pelo Grupo Moura, com 18 meses de garantia e excelente custo-benefício. Entrega rápida e instalação gratuita em Salvador. Valor à base de troca (entrega da bateria usada/casco).',
    highlights: [
      '18 meses de garantia com padrão de qualidade do Grupo Moura',
      'Excelente custo-benefício para carros de passeio 60Ah',
      'Entrega e instalação grátis em domicílio em Salvador',
      'Teste elétrico completo incluso na instalação',
    ],
    googleProductCategory: 'Vehicles & Parts > Vehicle Parts & Accessories > Motor Vehicle Parts > Motor Vehicle Electrical > Motor Vehicle Batteries',
  },
  {
    id: 'MOURA-MF60AD',
    slug: 'bateria-moura-60ah-efb-start-stop-mf60ad',
    title: 'Bateria Moura 60Ah EFB Start-Stop (MF60AD)',
    shortTitle: 'Moura 60Ah EFB Start-Stop',
    brand: 'Moura',
    modelCode: 'MF60AD',
    amperage: '60Ah',
    technology: 'EFB Start-Stop 12V',
    price: 839.9,
    warrantyMonths: 24,
    applications: ['Jeep Renegade', 'Jeep Compass', 'Fiat Toro', 'Fiat Pulse', 'Fiat Fastback', 'Onix Turbo', 'Tracker', 'T-Cross'],
    applicationSummary: 'Jeep Renegade, Compass, Fiat Toro, Pulse, Fastback, Onix Turbo, Tracker e T-Cross (Start-Stop)',
    image: '/images/produtos/moura-efb.jpg',
    brandPageHref: '/bateria-start-stop-salvador/',
    brandPageLabel: 'Ver baterias Start-Stop',
    description:
      'Bateria Moura 60Ah EFB Start-Stop (MF60AD) projetada para veículos com sistema Start-Stop, com 24 meses de garantia de fábrica. Instalação técnica segura em Salvador mantendo a eletrônica embarcada preservada. Valor à base de troca (casco).',
    highlights: [
      'Tecnologia EFB original para veículos com sistema Start-Stop',
      '24 meses de garantia oficial Moura',
      'Instalação segura preservando memória e módulos eletrônicos',
      'Entrega e instalação grátis em Salvador saindo do STIEP',
    ],
    googleProductCategory: 'Vehicles & Parts > Vehicle Parts & Accessories > Motor Vehicle Parts > Motor Vehicle Electrical > Motor Vehicle Batteries',
  },
  {
    id: 'MOURA-MF72LD',
    slug: 'bateria-moura-72ah-efb-start-stop-mf72ld',
    title: 'Bateria Moura 72Ah EFB Start-Stop (MF72LD)',
    shortTitle: 'Moura 72Ah EFB Start-Stop',
    brand: 'Moura',
    modelCode: 'MF72LD',
    amperage: '72Ah',
    technology: 'EFB Start-Stop 12V',
    price: 939.9,
    warrantyMonths: 24,
    applications: ['Jeep Compass Diesel/Flex Start-Stop', 'Fiat Toro', 'SUVs médios Start-Stop', 'Picapes com Start-Stop'],
    applicationSummary: 'Jeep Compass Diesel/Flex Start-Stop, Toro, SUVs médios e picapes com Start-Stop',
    image: '/images/produtos/moura-efb.jpg',
    brandPageHref: '/bateria-start-stop-salvador/',
    brandPageLabel: 'Ver baterias Start-Stop',
    description:
      'Bateria Moura 72Ah EFB Start-Stop (MF72LD) de alta capacidade para SUVs médios e picapes com Start-Stop, com 24 meses de garantia de fábrica. Entrega e instalação gratuita em Salvador. Valor à base de troca (entrega da bateria usada/casco).',
    highlights: [
      '72Ah com tecnologia EFB para alta demanda elétrica e Start-Stop',
      '24 meses de garantia nacional Moura',
      'Ideal para Jeep Compass, Toro, SUVs médios e picapes',
      'Entrega, instalação e teste do alternador grátis em Salvador',
    ],
    googleProductCategory: 'Vehicles & Parts > Vehicle Parts & Accessories > Motor Vehicle Parts > Motor Vehicle Electrical > Motor Vehicle Batteries',
  },
  {
    id: 'HELIAR-HG60HD',
    slug: 'bateria-heliar-60ah-free-hg60hd',
    title: 'Bateria Heliar 60Ah Free (HG60HD)',
    shortTitle: 'Heliar 60Ah Free HG60HD',
    brand: 'Heliar',
    modelCode: 'HG60HD',
    amperage: '60Ah',
    technology: 'Convencional 12V PowerFrame (Clarios)',
    price: 539.9,
    warrantyMonths: 24,
    applications: ['Gol', 'Onix', 'HB20', 'Polo', 'Corolla', 'Civic', 'Argo', 'Sandero'],
    applicationSummary: 'Gol, Onix, HB20, Polo, Corolla, Civic, Argo e Sandero',
    image: '/images/produtos/heliar-60ah-v2.jpg',
    brandPageHref: '/bateria-heliar-salvador/',
    brandPageLabel: 'Ver linha completa Heliar',
    description:
      'Bateria Heliar 60Ah Free (HG60HD) com tecnologia PowerFrame e 24 meses de garantia oficial de fábrica. Entrega ágil e instalação gratuita em domicílio em Salvador. Valor à base de troca (entrega da bateria usada/casco).',
    highlights: [
      '24 meses de garantia de fábrica Heliar (Clarios)',
      'Grades PowerFrame com alta durabilidade e partida segura',
      'Entrega e instalação grátis em Salvador sem taxa de deslocamento',
      'Teste elétrico prévio do veículo incluso',
    ],
    googleProductCategory: 'Vehicles & Parts > Vehicle Parts & Accessories > Motor Vehicle Parts > Motor Vehicle Electrical > Motor Vehicle Batteries',
  },
  {
    id: 'ZETTA-Z50D',
    slug: 'bateria-zetta-50ah-z50d',
    title: 'Bateria Zetta 50Ah (Z50D — 2ª Linha Moura)',
    shortTitle: 'Zetta 50Ah Z50D',
    brand: 'Zetta',
    modelCode: 'Z50D',
    amperage: '50Ah',
    technology: 'Convencional 12V (Fabricada pelo Grupo Moura)',
    price: 399.9,
    warrantyMonths: 18,
    applications: ['Celta', 'Corsa', 'Uno', 'Mobi', 'Kwid', 'Palio', 'Classic', 'Ka'],
    applicationSummary: 'Celta, Corsa, Uno, Mobi, Kwid, Palio, Classic e Ka',
    image: '/images/produtos/zetta-60ah-v2.jpg',
    brandPageHref: '/bateria-zetta-salvador/',
    brandPageLabel: 'Ver linha completa Zetta',
    description:
      'Bateria Zetta 50Ah (Z50D), 2ª linha produzida pelo Grupo Moura, com 18 meses de garantia. Ótimo custo-benefício para carros compactos em Salvador, com entrega e instalação gratuitas. Valor à base de troca (entrega da bateria usada/casco).',
    highlights: [
      '18 meses de garantia oficial do Grupo Moura',
      'Excelente opção econômica confiável para carros 1.0 e compactos',
      'Entrega e instalação grátis em toda Salvador',
      'Teste do alternador e da bateria usada no local',
    ],
    googleProductCategory: 'Vehicles & Parts > Vehicle Parts & Accessories > Motor Vehicle Parts > Motor Vehicle Electrical > Motor Vehicle Batteries',
  },
  {
    id: 'ONBAT-60AH',
    slug: 'bateria-onbat-60ah',
    title: 'Bateria Onbat 60Ah Automotiva',
    shortTitle: 'Onbat 60Ah',
    brand: 'Onbat',
    modelCode: 'ONBAT-60AH',
    amperage: '60Ah',
    technology: 'Convencional 12V',
    price: 350.0,
    warrantyMonths: 12,
    applications: ['Gol', 'Palio', 'Uno', 'Corsa', 'Celta', 'Fox', 'Sandero'],
    applicationSummary: 'Gol, Palio, Uno, Corsa, Celta, Fox e Sandero (opção econômica)',
    image: '/images/produtos/onbat-60ah.jpg',
    description:
      'Bateria Onbat 60Ah Automotiva com 12 meses de garantia — opção econômica para veículos populares de passeio. Entrega rápida e instalação gratuita em Salvador. Valor à base de troca (entrega da bateria usada/casco).',
    highlights: [
      '12 meses de garantia de fábrica',
      'Opção econômica de 60Ah para carros de passeio',
      'Entrega e instalação grátis em domicílio em Salvador',
      'Teste elétrico prévio do sistema de carga incluso',
    ],
    googleProductCategory: 'Vehicles & Parts > Vehicle Parts & Accessories > Motor Vehicle Parts > Motor Vehicle Electrical > Motor Vehicle Batteries',
  },
  {
    id: 'KONDOR-60AH',
    slug: 'bateria-kondor-60ah',
    title: 'Bateria Kondor 60Ah Automotiva',
    shortTitle: 'Kondor 60Ah',
    brand: 'Kondor',
    modelCode: 'KONDOR-60AH',
    amperage: '60Ah',
    technology: 'Convencional 12V',
    price: 350.0,
    warrantyMonths: 12,
    applications: ['Gol', 'Palio', 'Uno', 'Corsa', 'Celta', 'Fox', 'Sandero'],
    applicationSummary: 'Gol, Palio, Uno, Corsa, Celta, Fox e Sandero (opção econômica)',
    image: '/images/produtos/kondor-60ah.jpg',
    description:
      'Bateria Kondor 60Ah Automotiva com 12 meses de garantia — opção econômica com entrega rápida e instalação gratuita em Salvador. Valor à base de troca (entrega da bateria usada/casco).',
    highlights: [
      '12 meses de garantia de fábrica',
      'Opção econômica de 60Ah para uso urbano diário',
      'Entrega e instalação grátis em Salvador saindo do STIEP',
      'Conferência da aplicação e teste do alternador inclusos',
    ],
    googleProductCategory: 'Vehicles & Parts > Vehicle Parts & Accessories > Motor Vehicle Parts > Motor Vehicle Electrical > Motor Vehicle Batteries',
  },
  {
    id: 'MOURA-M75LD',
    slug: 'bateria-moura-75ah-m75ld-m75ad',
    title: 'Bateria Moura 75Ah (M75LD / M75AD)',
    shortTitle: 'Moura 75Ah M75LD / M75AD',
    brand: 'Moura',
    modelCode: 'M75LD / M75AD',
    amperage: '75Ah',
    technology: 'Convencional 12V Alta Capacidade',
    price: 749.9,
    warrantyMonths: 24,
    applications: ['Toyota Hilux', 'Chevrolet S10', 'Ford Ranger', 'Mitsubishi L200', 'Toyota SW4', 'SUVs e utilitários'],
    applicationSummary: 'Hilux, S10, Ranger, L200, SW4, SUVs e utilitários',
    image: '/images/produtos/moura-convencional.jpg',
    brandPageHref: '/bateria-moura-salvador/',
    brandPageLabel: 'Ver linha completa Moura',
    description:
      'Bateria Moura 75Ah (M75LD / M75AD) de alta potência para picapes, SUVs e utilitários, com 24 meses de garantia oficial Moura. Entrega rápida e instalação gratuita em Salvador. Valor à base de troca (entrega da bateria usada/casco).',
    highlights: [
      '24 meses de garantia nacional Moura',
      'Alta corrente de partida para picapes diesel/flex e SUVs',
      'Conferência de polaridade (M75LD ou M75AD) pelo modelo do veículo',
      'Entrega e instalação grátis em Salvador saindo do STIEP',
    ],
    googleProductCategory: 'Vehicles & Parts > Vehicle Parts & Accessories > Motor Vehicle Parts > Motor Vehicle Electrical > Motor Vehicle Batteries',
  },
  {
    id: 'MOURA-12MB105',
    slug: 'bateria-moura-boat-105ah-12mb105',
    title: 'Bateria Náutica Moura Boat 105Ah (12MB105)',
    shortTitle: 'Moura Boat 105Ah (12MB105)',
    brand: 'Moura',
    modelCode: '12MB105',
    amperage: '105Ah',
    technology: 'Náutica 12V Dual Purpose (Livre de Manutenção)',
    price: 1350.0,
    warrantyMonths: 12,
    applications: ['Lanchas pequenas e médias', 'Barcos de passeio', 'Barcos de pesca', 'Equipamentos náuticos 12V'],
    applicationSummary: 'Lanchas pequenas e médias, barcos de passeio, pesca esportiva e equipamentos de bordo',
    image: '/images/produtos/moura-nautica.jpg',
    brandPageHref: '/bateria-nautica-salvador/',
    brandPageLabel: 'Ver linha completa Moura Náutica',
    description:
      'Bateria Náutica Moura Boat 105Ah (12MB105) de dupla função (partida e serviço) com 12 meses de garantia oficial Moura. Resistente à vibração e maresia, com entrega rápida em Salvador e retirada no STIEP. Valor à base de troca (casco).',
    highlights: [
      '12 meses de garantia oficial de fábrica Moura',
      'Dupla função (partida do motor e alimentação de eletrônicos de bordo)',
      'Estrutura reforçada contra vibrações e maresia',
      'Entrega rápida em Salvador (marinas e residências) ou retirada no STIEP',
    ],
    googleProductCategory: 'Vehicles & Parts > Vehicle Parts & Accessories > Watercraft Parts & Accessories',
  },
  {
    id: 'MOURA-12MB150',
    slug: 'bateria-moura-boat-150ah-12mb150',
    title: 'Bateria Náutica Moura Boat 150Ah (12MB150)',
    shortTitle: 'Moura Boat 150Ah (12MB150)',
    brand: 'Moura',
    modelCode: '12MB150',
    amperage: '150Ah',
    technology: 'Náutica 12V Dual Purpose (Livre de Manutenção)',
    price: 1790.0,
    warrantyMonths: 12,
    applications: ['Lanchas cabinadas', 'Veleiros', 'Bancos de serviço náutico', 'GPS, sonar, som e bombas de porão'],
    applicationSummary: 'Lanchas cabinadas, veleiros, bancos de serviço com som náutico, GPS e bombas de porão',
    image: '/images/produtos/moura-nautica-150ah.jpg',
    brandPageHref: '/bateria-nautica-salvador/',
    brandPageLabel: 'Ver linha completa Moura Náutica',
    description:
      'Bateria Náutica Moura Boat 150Ah (12MB150) projetada para lanchas cabinadas, veleiros e bancos de serviço, com 12 meses de garantia oficial Moura. Alta durabilidade no ambiente marinho em Salvador. Valor à base de troca (casco).',
    highlights: [
      '12 meses de garantia oficial de fábrica Moura',
      '150Ah para maior autonomia de som, GPS, iluminação e bombas de porão',
      'Livre de manutenção com tampa selada e proteção contra maresia',
      'Entrega ágil em Salvador saindo da nossa loja no STIEP',
    ],
    googleProductCategory: 'Vehicles & Parts > Vehicle Parts & Accessories > Watercraft Parts & Accessories',
  },
  {
    id: 'MOURA-12MB220',
    slug: 'bateria-moura-boat-220ah-12mb220',
    title: 'Bateria Náutica Moura Boat 220Ah (12MB220)',
    shortTitle: 'Moura Boat 220Ah (12MB220)',
    brand: 'Moura',
    modelCode: '12MB220',
    amperage: '220Ah',
    technology: 'Náutica 12V Alta Capacidade (Livre de Manutenção)',
    price: 2190.0,
    warrantyMonths: 12,
    applications: ['Embarcações de grande porte', 'Iates', 'Motores náuticos pesados', 'Bancos de serviço intensivo'],
    applicationSummary: 'Embarcações de grande porte, iates, motores de alta potência e bancos de serviço intensivo',
    image: '/images/produtos/moura-nautica-220ah.jpg',
    brandPageHref: '/bateria-nautica-salvador/',
    brandPageLabel: 'Ver linha completa Moura Náutica',
    description:
      'Bateria Náutica Moura Boat 220Ah (12MB220) de altíssima capacidade para embarcações de grande porte, iates e bancos de serviço intensivo, com 12 meses de garantia oficial Moura. Pronta entrega em Salvador. Valor à base de troca (casco).',
    highlights: [
      '12 meses de garantia oficial de fábrica Moura',
      '220Ah de alta reserva de energia para iates e grandes embarcações',
      'Construção robusta resistente a impactos, vibrações e maresia',
      'Entrega rápida em Salvador ou retirada na loja física no STIEP',
    ],
    googleProductCategory: 'Vehicles & Parts > Vehicle Parts & Accessories > Watercraft Parts & Accessories',
  },
];

export function getProductBySlug(slug: string): CatalogProduct | undefined {
  return catalogProducts.find((p) => p.slug === slug);
}

export function formatPriceBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  });
}

export function formatMerchantPrice(value: number): string {
  return `${value.toFixed(2)} BRL`;
}
