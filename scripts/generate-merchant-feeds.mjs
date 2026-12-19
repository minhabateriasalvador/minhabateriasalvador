import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://www.minhabateriasalvador.com.br';
const STORE_CODE = 'MBS-SSA-01';

// Mesmos dados do app/produtos/catalogo.ts
const products = [
  {
    id: 'MOURA-M60GD',
    slug: 'bateria-moura-60ah-m60gd',
    title: 'Bateria Moura 60Ah Convencional (M60GD)',
    brand: 'Moura',
    mpn: 'M60GD',
    price: 519.9,
    image: '/images/produtos/moura-convencional.jpg',
    hasRealPhoto: true,
    description:
      'Bateria Moura 60Ah Convencional (M60GD) original de fábrica com 24 meses de garantia. Entrega rápida e instalação gratuita em Salvador, com teste prévio do sistema elétrico. Valor à base de troca (entrega da bateria usada/casco).',
  },
  {
    id: 'MOURA-M50ED',
    slug: 'bateria-moura-50ah-m50ed',
    title: 'Bateria Moura 50Ah Convencional (M50ED)',
    brand: 'Moura',
    mpn: 'M50ED',
    price: 499.9,
    image: '/images/produtos/moura-convencional.jpg',
    hasRealPhoto: true,
    description:
      'Bateria Moura 50Ah Convencional (M50ED) com 24 meses de garantia oficial. Ideal para carros compactos e 1.0 em Salvador, com entrega e instalação gratuitas no local. Valor à base de troca (entrega da bateria usada/casco).',
  },
  {
    id: 'ZETTA-Z60D',
    slug: 'bateria-zetta-60ah-z60d',
    title: 'Bateria Zetta 60Ah (Z60D — 2ª Linha Moura)',
    brand: 'Zetta',
    mpn: 'Z60D',
    price: 409.9,
    image: '/images/produtos/zetta-60ah-v2.jpg',
    hasRealPhoto: true,
    description:
      'Bateria Zetta 60Ah (Z60D), 2ª linha produzida pelo Grupo Moura, com 18 meses de garantia e excelente custo-benefício. Entrega rápida e instalação gratuita em Salvador. Valor à base de troca (entrega da bateria usada/casco).',
  },
  {
    id: 'MOURA-MF60AD',
    slug: 'bateria-moura-60ah-efb-start-stop-mf60ad',
    title: 'Bateria Moura 60Ah EFB Start-Stop (MF60AD)',
    brand: 'Moura',
    mpn: 'MF60AD',
    price: 839.9,
    image: '/images/produtos/moura-efb.jpg',
    hasRealPhoto: true,
    description:
      'Bateria Moura 60Ah EFB Start-Stop (MF60AD) projetada para veículos com sistema Start-Stop, com 24 meses de garantia de fábrica. Instalação técnica segura em Salvador. Valor à base de troca (casco).',
  },
  {
    id: 'MOURA-MF72LD',
    slug: 'bateria-moura-72ah-efb-start-stop-mf72ld',
    title: 'Bateria Moura 72Ah EFB Start-Stop (MF72LD)',
    brand: 'Moura',
    mpn: 'MF72LD',
    price: 939.9,
    image: '/images/produtos/moura-efb.jpg',
    hasRealPhoto: true,
    description:
      'Bateria Moura 72Ah EFB Start-Stop (MF72LD) de alta capacidade para SUVs médios e picapes com Start-Stop, com 24 meses de garantia de fábrica. Entrega e instalação gratuita em Salvador. Valor à base de troca (casco).',
  },
  {
    id: 'HELIAR-HG60HD',
    slug: 'bateria-heliar-60ah-free-hg60hd',
    title: 'Bateria Heliar 60Ah Free (HG60HD)',
    brand: 'Heliar',
    mpn: 'HG60HD',
    price: 539.9,
    image: '/images/produtos/heliar-60ah-v2.jpg',
    hasRealPhoto: true,
    description:
      'Bateria Heliar 60Ah Free (HG60HD) com tecnologia PowerFrame e 24 meses de garantia oficial de fábrica. Entrega ágil e instalação gratuita em Salvador. Valor à base de troca (entrega da bateria usada/casco).',
  },
  {
    id: 'ZETTA-Z50D',
    slug: 'bateria-zetta-50ah-z50d',
    title: 'Bateria Zetta 50Ah (Z50D — 2ª Linha Moura)',
    brand: 'Zetta',
    mpn: 'Z50D',
    price: 399.9,
    image: '/images/produtos/zetta-60ah-v2.jpg',
    hasRealPhoto: true,
    description:
      'Bateria Zetta 50Ah (Z50D), 2ª linha produzida pelo Grupo Moura, com 18 meses de garantia. Ótimo custo-benefício para carros compactos em Salvador, com entrega e instalação gratuitas. Valor à base de troca (casco).',
  },
  {
    id: 'MOURA-M75LD',
    slug: 'bateria-moura-75ah-m75ld-m75ad',
    title: 'Bateria Moura 75Ah (M75LD / M75AD)',
    brand: 'Moura',
    mpn: 'M75LD',
    price: 749.9,
    image: '/images/produtos/moura-convencional.jpg',
    hasRealPhoto: true,
    description:
      'Bateria Moura 75Ah (M75LD / M75AD) de alta potência para picapes, SUVs e utilitários, com 24 meses de garantia oficial Moura. Entrega rápida e instalação gratuita em Salvador. Valor à base de troca (casco).',
  },
  {
    id: 'ONBAT-60AH',
    slug: 'bateria-onbat-60ah',
    title: 'Bateria Onbat 60Ah Automotiva',
    brand: 'Onbat',
    mpn: 'ONBAT-60AH',
    price: 350.0,
    image: '/images/produtos/onbat-60ah.jpg',
    hasRealPhoto: true,
    description:
      'Bateria Onbat 60Ah Automotiva com 12 meses de garantia — opção econômica para veículos populares de passeio. Entrega rápida e instalação gratuita em Salvador. Valor à base de troca (casco).',
  },
  {
    id: 'KONDOR-60AH',
    slug: 'bateria-kondor-60ah',
    title: 'Bateria Kondor 60Ah Automotiva',
    brand: 'Kondor',
    mpn: 'KONDOR-60AH',
    price: 350.0,
    image: '/images/produtos/kondor-60ah.jpg',
    hasRealPhoto: true,
    description:
      'Bateria Kondor 60Ah Automotiva com 12 meses de garantia — opção econômica com entrega rápida e instalação gratuita em Salvador. Valor à base de troca (casco).',
  },
  {
    id: 'MOURA-12MB105',
    slug: 'bateria-moura-boat-105ah-12mb105',
    title: 'Bateria Náutica Moura Boat 105Ah (12MB105)',
    brand: 'Moura',
    mpn: '12MB105',
    price: 1350.0,
    image: '/images/produtos/moura-nautica.jpg',
    hasRealPhoto: true,
    category: 'Vehicles & Parts > Vehicle Parts & Accessories > Watercraft Parts & Accessories',
    description:
      'Bateria Náutica Moura Boat 105Ah (12MB105) de dupla função (partida e serviço) com 12 meses de garantia oficial Moura. Entrega rápida em Salvador e retirada no STIEP. Valor à base de troca (casco).',
  },
  {
    id: 'MOURA-12MB150',
    slug: 'bateria-moura-boat-150ah-12mb150',
    title: 'Bateria Náutica Moura Boat 150Ah (12MB150)',
    brand: 'Moura',
    mpn: '12MB150',
    price: 1790.0,
    image: '/images/produtos/moura-nautica-150ah.jpg',
    hasRealPhoto: true,
    category: 'Vehicles & Parts > Vehicle Parts & Accessories > Watercraft Parts & Accessories',
    description:
      'Bateria Náutica Moura Boat 150Ah (12MB150) para lanchas cabinadas, veleiros e bancos de serviço, com 12 meses de garantia oficial Moura. Entrega rápida em Salvador. Valor à base de troca (casco).',
  },
  {
    id: 'MOURA-12MB220',
    slug: 'bateria-moura-boat-220ah-12mb220',
    title: 'Bateria Náutica Moura Boat 220Ah (12MB220)',
    brand: 'Moura',
    mpn: '12MB220',
    price: 2190.0,
    image: '/images/produtos/moura-nautica-220ah.jpg',
    hasRealPhoto: true,
    category: 'Vehicles & Parts > Vehicle Parts & Accessories > Watercraft Parts & Accessories',
    description:
      'Bateria Náutica Moura Boat 220Ah (12MB220) de alta capacidade para embarcações de grande porte, iates e bancos de serviço intensivo, com 12 meses de garantia oficial Moura. Valor à base de troca (casco).',
  },
];

const GOOGLE_CATEGORY =
  'Vehicles & Parts > Vehicle Parts & Accessories > Motor Vehicle Parts > Motor Vehicle Electrical > Motor Vehicle Batteries';

const outDir = path.resolve(process.cwd(), 'merchant-center');
const publicFeedsDir = path.resolve(process.cwd(), 'public', 'feeds');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(publicFeedsDir, { recursive: true });

const readyProducts = products.filter((p) => p.hasRealPhoto);

const EXTRA_IMAGES = [
  `${SITE_URL}/images/produtos/extra-entrega-instalacao.jpg`,
  `${SITE_URL}/images/produtos/extra-teste-eletrico.jpg`,
].join(',');

// 1. Feed Principal de Produtos (TSV - compatível com Google Sheets e upload direto no Merchant Center)
const productHeaders = [
  'id',
  'title',
  'description',
  'link',
  'image_link',
  'additional_image_link',
  'availability',
  'price',
  'condition',
  'brand',
  'mpn',
  'identifier_exists',
  'google_product_category',
];

const productRows = readyProducts.map((p) =>
  [
    p.id,
    p.title,
    p.description,
    `${SITE_URL}/produtos/${p.slug}/`,
    `${SITE_URL}${p.image}`,
    EXTRA_IMAGES,
    'in_stock',
    `${p.price.toFixed(2)} BRL`,
    'new',
    p.brand,
    p.mpn,
    'no',
    p.category || GOOGLE_CATEGORY,
  ].join('\t')
);

const productsContent = [productHeaders.join('\t'), ...productRows].join('\n');
fs.writeFileSync(path.join(outDir, '1-feed-produtos-merchant-center.tsv'), productsContent, 'utf8');
fs.writeFileSync(path.join(publicFeedsDir, 'produtos.tsv'), productsContent, 'utf8');

// 2. Feed de Inventário Local (TSV - vincula cada produto ao store_code da loja no STIEP)
const inventoryHeaders = ['store_code', 'id', 'availability', 'price'];
const inventoryRows = readyProducts.map((p) =>
  [STORE_CODE, p.id, 'in_stock', `${p.price.toFixed(2)} BRL`].join('\t')
);

const inventoryContent = [inventoryHeaders.join('\t'), ...inventoryRows].join('\n');
fs.writeFileSync(path.join(outDir, '2-feed-inventario-local-merchant-center.tsv'), inventoryContent, 'utf8');
fs.writeFileSync(path.join(publicFeedsDir, 'inventario-local.tsv'), inventoryContent, 'utf8');

console.log(`Feeds gerados em ${outDir} e ${publicFeedsDir} com ${readyProducts.length} produtos (fotos reais).`);
