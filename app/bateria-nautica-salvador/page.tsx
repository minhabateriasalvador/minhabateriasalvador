import type { Metadata } from 'next';
import Image from 'next/image';
import { Anchor, ArrowUpRight, CheckCircle2, ShieldCheck, Truck } from 'lucide-react';
import { Breadcrumbs, ContactButton, FAQ, NeighborhoodGrid, SpecTable, UrgentCta } from '../components';
import { site, social } from '../site';
import { catalogProducts, formatPriceBRL } from '../produtos/catalogo';

const slug = 'bateria-nautica-salvador';
const title = 'Bateria Náutica Moura Boat em Salvador | 105Ah, 150Ah e 220Ah';
const description =
  'Bateria Náutica Moura Boat em Salvador (105Ah, 150Ah e 220Ah) com 12 meses de garantia de fábrica, entrega rápida e atendimento para lanchas, barcos e marinas. Peça no WhatsApp!';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `/${slug}/` },
  openGraph: {
    ...social,
    title,
    description,
    url: `/${slug}/`,
    images: [
      {
        url: '/images/nautica/hero-bateria-nautica-onda-turquesa.webp',
        width: 550,
        height: 529,
        alt: 'Bateria Náutica Moura Boat e lancha em Salvador',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/nautica/hero-bateria-nautica-onda-turquesa.webp'],
  },
};

const nauticalSpecs = [
  {
    code: 'Moura Boat 105Ah (12MB105)',
    capacity: '105 Ah',
    cca: '750 A',
    application: 'Lanchas pequenas e médias, barcos de passeio, pesca esportiva e serviços auxiliares',
    warranty: '12 meses',
    productSlug: 'bateria-moura-boat-105ah-12mb105',
  },
  {
    code: 'Moura Boat 150Ah (12MB150)',
    capacity: '150 Ah',
    cca: '950 A',
    application: 'Lanchas cabinadas, veleiros, bancos de serviço com som náutico, GPS e bombas de porão',
    warranty: '12 meses',
    productSlug: 'bateria-moura-boat-150ah-12mb150',
  },
  {
    code: 'Moura Boat 220Ah (12MB220)',
    capacity: '220 Ah',
    cca: '1150 A',
    application: 'Embarcações de grande porte, iates, motores de alta potência e bancos de serviço intensivo',
    warranty: '12 meses',
    productSlug: 'bateria-moura-boat-220ah-12mb220',
  },
];

const nauticalFaqs = [
  {
    question: 'Qual a diferença entre a Bateria Náutica Moura Boat e uma bateria comum de carro?',
    answer:
      'A linha Moura Boat (Náutica) tem dupla função (Dual Purpose): entrega alta corrente de partida para o motor da embarcação e suporta descargas mais profundas para alimentar equipamentos de bordo (GPS, sonar, rádio VHF, bombas de porão, iluminação e som), além de contar com proteção reforçada contra vibrações e maresia.',
  },
  {
    question: 'Qual amperagem de bateria náutica devo escolher (105Ah, 150Ah ou 220Ah)?',
    answer:
      'Depende da potência do motor e do consumo dos equipamentos elétricos a bordo. Lanchas compactas e barcos de pesca geralmente utilizam 105Ah (12MB105); lanchas cabinadas e veleiros com maior consumo de bordo costumam usar 150Ah (12MB150); já embarcações maiores ou bancos de serviço de alta demanda utilizam 220Ah (12MB220).',
  },
  {
    question: 'Vocês entregam bateria náutica nas marinas de Salvador?',
    answer:
      'Sim! Fazemos entrega rápida em Salvador saindo da nossa loja no STIEP, atendendo marinas, clubes náuticos e bairros como Comércio (Bahia Marina), Ribeira, Barra, Pituba, Itapuã e região, ou com retirada imediata na loja.',
  },
  {
    question: 'Qual o prazo de garantia da Bateria Moura Náutica (Boat)?',
    answer:
      'Todos os modelos da linha Moura Boat (105Ah, 150Ah e 220Ah) acompanham nota fiscal e 12 meses de garantia oficial de fábrica Moura.',
  },
];

export default function BateriaNauticaSalvadorPage() {
  const breadcrumbItems = [
    { name: 'Início', url: '/' },
    { name: 'Produtos', url: '/produtos/' },
    { name: 'Bateria Náutica Salvador', url: `/${slug}/` },
  ];

  const nauticalProducts = catalogProducts.filter((p) => p.slug.startsWith('bateria-moura-boat-'));

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: nauticalFaqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Bateria Náutica Moura Boat em Salvador (105Ah, 150Ah e 220Ah)',
    image: `${site.url}/images/nautica/hero-bateria-nautica-onda-turquesa.webp`,
    description,
    brand: {
      '@type': 'Brand',
      name: 'Moura',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: site.ratingValue,
      reviewCount: String(site.reviewsCount),
      bestRating: '5',
      worstRating: '1',
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'BRL',
      lowPrice: 1350,
      highPrice: 2190,
      offerCount: 3,
      priceValidUntil: '2027-12-31',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': ['LocalBusiness', 'AutoPartsStore', 'AutomotiveBusiness'],
        name: site.name,
        telephone: `+${site.phone}`,
        address: site.address,
      },
    },
  };

  return (
    <main id="conteudo">
      <Breadcrumbs items={breadcrumbItems} />

      <section className="inner-hero">
        <div className="container inner-hero-split">
          <div>
            <p className="eyebrow">
              <Anchor size={14} /> LINHA NÁUTICA MOURA BOAT • SALVADOR
            </p>
            <h1>Bateria Náutica Moura Boat em Salvador</h1>
            <p>
              Energia confiável para lanchas, barcos, veleiros e embarcações na Baía de Todos-os-Santos.
              Modelos <strong>105Ah (12MB105)</strong>, <strong>150Ah (12MB150)</strong> e{' '}
              <strong>220Ah (12MB220)</strong> com <strong>12 meses de garantia oficial Moura</strong> e
              entrega rápida em Salvador.
            </p>
            <div className="hero-actions" style={{ marginTop: '28px' }}>
              <ContactButton location="nautica-hero" subject="Bateria Náutica Moura Boat">
                Pedir Moura Náutica no WhatsApp
              </ContactButton>
              <a
                className="phone-link"
                href={`tel:+${site.phone}`}
                data-contact="phone"
                data-location="nautica-hero"
              >
                <ShieldCheck size={20} />
                <span>
                  <small>Garantia oficial</small>12 meses Moura Boat
                </span>
              </a>
            </div>
          </div>

          <div className="inner-hero-image">
            <Image
              src="/images/nautica/hero-bateria-nautica-onda-turquesa.webp"
              alt="Bateria Náutica Moura Boat 105Ah, 150Ah e 220Ah com lancha em Salvador"
              width={550}
              height={529}
              sizes="(max-width: 860px) 92vw, 44vw"
              priority
              style={{ background: 'transparent', border: 'none', boxShadow: 'none', padding: 0, maxHeight: '380px', width: '100%', height: 'auto', objectFit: 'contain' }}
            />
          </div>
        </div>
      </section>

      <div className="container inner-content" style={{ maxWidth: '1160px' }}>
        <div className="direct-answer-box">
          <span className="direct-answer-title">Onde Comprar Bateria Náutica Moura em Salvador?</span>
          <p>
            A <strong>Minha Bateria Salvador</strong> comercializa a linha oficial{' '}
            <strong>Moura Boat (105Ah, 150Ah e 220Ah)</strong> com pronta entrega saindo de nossa loja
            no STIEP para marinas, clubes náuticos e residências em Salvador. Valores à base de troca
            com nota fiscal e 12 meses de garantia de fábrica.
          </p>
        </div>

        <section>
          <h2>Modelos Moura Boat Disponíveis em Salvador</h2>
          <p>
            Confira os 3 modelos mais procurados para embarcações, com valores atualizados à base de
            troca e disponibilidade imediata:
          </p>

          <div className="catalog-products-grid">
            {nauticalProducts.map((product) => (
              <article key={product.id} className="catalog-product-card">
                <div className="catalog-product-top">
                  <span className="catalog-product-eyebrow">
                    MOURA BOAT • {product.amperage}
                  </span>
                  <span className="catalog-product-warranty">
                    {product.warrantyMonths} meses de garantia
                  </span>
                </div>

                <div className="catalog-product-body">
                  <a href={`/produtos/${product.slug}/`} className="catalog-product-media">
                    <Image
                      src={product.image}
                      alt={`${product.title} — Minha Bateria Salvador`}
                      width={260}
                      height={260}
                    />
                  </a>

                  <div className="catalog-product-info">
                    <h3 className="catalog-product-title">
                      <a href={`/produtos/${product.slug}/`}>{product.title}</a>
                    </h3>
                    <p className="catalog-product-apps">{product.applicationSummary}</p>
                    <div className="catalog-product-price-box">
                      <strong className="catalog-product-price">
                        {formatPriceBRL(product.price)}
                      </strong>
                      <small>à base de troca • entrega rápida em Salvador</small>
                    </div>
                    <a href={`/produtos/${product.slug}/`} className="catalog-product-detail-link">
                      <span>Ver detalhes</span>
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>Comparativo Técnico — Moura Náutica</h2>
          <SpecTable models={nauticalSpecs} brandName="Moura Boat (Náutica)" />
        </section>

        <section>
          <h2>Diferenciais da Bateria Moura Boat no Ambiente Marinho</h2>
          <ul className="product-highlights-list">
            <li>
              <CheckCircle2 size={18} />
              <span>
                <strong>Dupla Função (Partida + Serviço):</strong> alta potência no arranque e
                resistência para alimentação contínua de eletrônicos a bordo.
              </span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>
                <strong>Proteção contra Vibração e Maresia:</strong> estrutura reforçada para suportar
                o balanço das ondas e a salinidade do litoral baiano.
              </span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>
                <strong>Livre de Manutenção e Segura:</strong> tampa selada com labirinto rolha
                anti-derramamento e pastilha antichamas.
              </span>
            </li>
            <li>
              <Truck size={18} />
              <span>
                <strong>Entrega Ágil em Salvador:</strong> atendimento rápido para marinas (Bahia
                Marina, Ribeira, Barra) ou retirada direta no STIEP.
              </span>
            </li>
          </ul>
        </section>

        <UrgentCta
          title="Precisa de Bateria Náutica Moura hoje em Salvador?"
          text="Chame nossa equipe no WhatsApp informando o porte da embarcação ou o modelo atual. Confirmamos disponibilidade imediata e entrega rápida."
          subject="Bateria Náutica Moura Boat (105Ah, 150Ah ou 220Ah)"
        />

        <section>
          <h2>Dúvidas Frequentes sobre Bateria Náutica</h2>
          <FAQ items={nauticalFaqs} />
        </section>

        <NeighborhoodGrid />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
        }}
      />
    </main>
  );
}
