import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight, CheckCircle2, ShieldCheck, Truck, Zap } from 'lucide-react';
import {
  Breadcrumbs,
  ContactButton,
  FAQ,
  NeighborhoodGrid,
  SpecTable,
  UrgentCta,
} from '../components';
import { site, social, whatsapp } from '../site';

const slug = 'bateria-estacionaria-salvador';
const title = 'Bateria Estacionária em Salvador | Moura Clean 45Ah a 220Ah';
const description =
  'Bateria Estacionária em Salvador (Moura Clean 45Ah, 60Ah, 100Ah, 105Ah, 150Ah e 220Ah) para energia solar, telecom, bancos de nobreaks e som. Pronta-entrega e NF-e!';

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
        url: '/images/cat-estacionaria-solar.webp',
        width: 960,
        height: 540,
        alt: 'Bateria Estacionária Moura Clean de Ciclo Profundo em Salvador',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/cat-estacionaria-solar.webp'],
  },
};

const estacionariaCards = [
  {
    id: 'MOURA-CLEAN-45-60',
    amperage: '45Ah / 60Ah',
    warrantyMonths: 24,
    title: 'Bateria Estacionária Moura Clean 45Ah e 60Ah',
    applicationSummary:
      'Ideal para módulos externos de nobreak, escritórios, racks de TI, clínicas e automação comercial.',
    image: '/images/moura-clean-estacionaria.webp',
    subject: 'Bateria Estacionária Moura Clean 45Ah ou 60Ah',
  },
  {
    id: 'MOURA-CLEAN-100-105',
    amperage: '100Ah / 105Ah',
    warrantyMonths: 24,
    title: 'Bateria Estacionária Moura Clean 100Ah e 105Ah',
    applicationSummary:
      'A mais procurada em Salvador para energia solar off-grid, provedores de internet, condomínios e som profissional.',
    image: '/images/moura-clean-estacionaria.webp',
    subject: 'Bateria Estacionária Moura Clean 100Ah ou 105Ah',
  },
  {
    id: 'MOURA-CLEAN-150',
    amperage: '150Ah',
    warrantyMonths: 24,
    title: 'Bateria Estacionária Moura Clean 150Ah (12MC150)',
    applicationSummary:
      'Alta autonomia para sistemas solares de médio porte, hospitais, data centers, telecomunicações e geradores.',
    image: '/images/moura-clean-estacionaria.webp',
    subject: 'Bateria Estacionária Moura Clean 150Ah (12MC150)',
  },
  {
    id: 'MOURA-CLEAN-220',
    amperage: '220Ah',
    warrantyMonths: 24,
    title: 'Bateria Estacionária Moura Clean 220Ah (12MC220)',
    applicationSummary:
      'Máxima reserva de energia para grandes bancos estacionários 24V/48V do mesmo lote, subestações e telecom.',
    image: '/images/moura-clean-estacionaria.webp',
    subject: 'Bateria Estacionária Moura Clean 220Ah (12MC220)',
  },
];

const estacionariaSpecs = [
  {
    code: 'Moura Clean 45Ah (12MC45)',
    capacity: '45 Ah',
    cca: 'Ciclo Profundo 12V',
    application: 'Módulos externos de nobreak, escritórios, clínicas e sistemas de CFTV',
    warranty: '24 meses',
  },
  {
    code: 'Moura Clean 60Ah (12MC60)',
    capacity: '60 Ah',
    cca: 'Ciclo Profundo 12V',
    application: 'Nobreaks de médio porte, racks de TI, telecomunicações e automação comercial',
    warranty: '24 meses',
  },
  {
    code: 'Moura Clean 100Ah (12MC100)',
    capacity: '100 Ah',
    cca: 'Ciclo Profundo 12V',
    application: 'Energia solar off-grid, provedores de internet, condomínios e som profissional',
    warranty: '24 meses',
  },
  {
    code: 'Moura Clean 105Ah (12MC105)',
    capacity: '105 Ah',
    cca: 'Ciclo Profundo 12V',
    application: 'Bancos de baterias 24V/48V, telecom, clínicas médicas e sistemas críticos',
    warranty: '24 meses',
  },
  {
    code: 'Moura Clean 150Ah (12MC150)',
    capacity: '150 Ah',
    cca: 'Ciclo Profundo 12V',
    application: 'Sistemas solares de médio/grande porte, hospitais, data centers e geradores',
    warranty: '24 meses',
  },
  {
    code: 'Moura Clean 220Ah (12MC220)',
    capacity: '220 Ah',
    cca: 'Ciclo Profundo 12V',
    application: 'Grandes bancos estacionários, subestações, provedores e alta autonomia contínua',
    warranty: '24 meses',
  },
];

const estacionariaFaqs = [
  {
    question: 'Qual a diferença entre bateria estacionária e bateria automotiva comum?',
    answer:
      'A bateria automotiva comum foi feita para fornecer picos curtos de alta corrente na partida do motor e se desgasta rapidamente com descargas profundas. Já a bateria estacionária (como a Moura Clean) possui placas mais espessas e liga especial para entregar energia constante por horas, suportando ciclos profundos repetidos com vida útil muito superior.',
  },
  {
    question: 'Por que usar baterias do mesmo lote em bancos 24V ou 48V?',
    answer:
      'Em bancos ligados em série ou paralelo (24V, 48V ou mais), misturar baterias com idades ou lotes diferentes causa desequilíbrio de carga e reduz a vida útil de todo o conjunto. Separamos unidades novas do mesmo lote de fabricação para garantir desempenho uniforme.',
  },
  {
    question: 'A bateria estacionária Moura Clean serve para energia solar off-grid e som profissional?',
    answer:
      'Sim! A linha Moura Clean (especialmente 100Ah, 105Ah, 150Ah e 220Ah) é amplamente utilizada em sistemas fotovoltaicos off-grid, iluminação solar, telecomunicações e sistemas de som automotivo/profissional que exigem autonomia prolongada sem o motor ligado.',
  },
  {
    question: 'Vocês vendem em quantidade com Nota Fiscal (NF-e) para empresas e condomínios?',
    answer:
      'Sim! Atendemos empresas, clínicas, hospitais, condomínios, provedores de internet e integradores de TI e energia solar em Salvador com faturamento documentado via Nota Fiscal Eletrônica (NF-e).',
  },
  {
    question: 'Posso entregar minhas baterias estacionárias usadas à base de troca?',
    answer:
      'Sim! Aceitamos baterias estacionárias inservíveis à base de troca, concedendo desconto imediato no orçamento e realizando o descarte ambientalmente correto conforme as normas do CONAMA.',
  },
];

export default function BateriaEstacionariaSalvadorPage() {
  const breadcrumbItems = [
    { name: 'Início', url: '/' },
    { name: 'Produtos', url: '/produtos/' },
    { name: 'Bateria Estacionária Salvador', url: `/${slug}/` },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: estacionariaFaqs.map((f) => ({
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
    name: 'Bateria Estacionária Moura Clean em Salvador (45Ah a 220Ah)',
    image: `${site.url}/images/cat-estacionaria-solar.webp`,
    description,
    brand: {
      '@type': 'Brand',
      name: 'Moura Clean',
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
      lowPrice: 499,
      highPrice: 2290,
      offerCount: 6,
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
              <Zap size={14} /> LINHA ESTACIONÁRIA MOURA CLEAN • SALVADOR
            </p>
            <h1>Bateria Estacionária Moura Clean em Salvador</h1>
            <p>
              Energia contínua de ciclo profundo para{' '}
              <strong>energia solar off-grid, telecomunicações, bancos de nobreaks corporativos</strong>,
              hospitais, clínicas, condomínios e som profissional. Modelos{' '}
              <strong>45Ah, 60Ah, 100Ah, 105Ah, 150Ah e 220Ah</strong> com{' '}
              <strong>24 meses de garantia oficial</strong> e <strong>NF-e</strong>.
            </p>
            <div className="hero-actions" style={{ marginTop: '28px' }}>
              <ContactButton
                location="estacionaria-hero"
                subject="Bateria Estacionária Moura Clean em Salvador"
              >
                Orçar Moura Clean no WhatsApp
              </ContactButton>
              <a
                className="phone-link"
                href={`tel:+${site.phone}`}
                data-contact="phone"
                data-location="estacionaria-hero"
              >
                <ShieldCheck size={20} />
                <span>
                  <small>Garantia oficial + NF-e</small>24 meses Moura Clean
                </span>
              </a>
            </div>
          </div>

          <div className="inner-hero-image no-frame">
            <Image
              src="/images/hero-estacionaria-solar.webp"
              alt="Conjunto solar com baterias estacionárias Moura Clean em Salvador"
              width={360}
              height={360}
              priority
            />
          </div>
        </div>
      </section>

      <div className="container inner-content" style={{ maxWidth: '1160px' }}>
        <div className="direct-answer-box">
          <span className="direct-answer-title">
            Onde Comprar Bateria Estacionária em Salvador com Nota Fiscal (NF-e)?
          </span>
          <p>
            A <strong>Minha Bateria Salvador</strong> comercializa a linha oficial{' '}
            <strong>Moura Clean (45Ah, 60Ah, 100Ah, 105Ah, 150Ah e 220Ah)</strong> com pronta
            entrega saindo de nossa loja no STIEP para empresas, clínicas, provedores, condomínios e
            projetos solares em Salvador. Valores à base de troca com <strong>NF-e</strong> e 24
            meses de garantia de fábrica.
          </p>
        </div>

        <section>
          <h2>Principais Amperagens Estacionárias em Salvador</h2>
          <p>
            Confira as faixas de capacidade mais procuradas da linha Moura Clean, com separação do
            mesmo lote e desconto à base de troca:
          </p>

          <div className="catalog-products-grid">
            {estacionariaCards.map((product) => (
              <article key={product.id} className="catalog-product-card">
                <div className="catalog-product-top">
                  <span className="catalog-product-eyebrow">
                    MOURA CLEAN • {product.amperage}
                  </span>
                  <span className="catalog-product-warranty">
                    {product.warrantyMonths} meses de garantia
                  </span>
                </div>

                <div className="catalog-product-body">
                  <a
                    href={whatsapp(product.subject)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-contact="whatsapp"
                    data-location="estacionaria-card-img"
                    className="catalog-product-media"
                  >
                    <Image
                      src={product.image}
                      alt={`${product.title} — Minha Bateria Salvador`}
                      width={260}
                      height={216}
                    />
                  </a>

                  <div className="catalog-product-info">
                    <h3 className="catalog-product-title">
                      <a
                        href={whatsapp(product.subject)}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-contact="whatsapp"
                        data-location="estacionaria-card-title"
                      >
                        {product.title}
                      </a>
                    </h3>
                    <p className="catalog-product-apps">{product.applicationSummary}</p>
                    <div className="catalog-product-price-box">
                      <strong className="catalog-product-price" style={{ fontSize: '1.05rem' }}>
                        Sob consulta • Base de troca
                      </strong>
                      <small>Mesmo lote para bancos 24V/48V • NF-e para CNPJ</small>
                    </div>
                    <a
                      href={whatsapp(product.subject)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-contact="whatsapp"
                      data-location="estacionaria-card-cta"
                      className="catalog-product-detail-link"
                    >
                      <span>Consultar preço no WhatsApp</span>
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>Comparativo Técnico — Moura Clean Estacionária</h2>
          <p>
            Procurando baterias compactas seladas (12V 5Ah, 7Ah, 9Ah ou 12Ah) para nobreaks de mesa,
            alarmes ou CFTV? Veja nossa página de{' '}
            <a href="/bateria-para-nobreak-salvador/" className="inline-link">
              Bateria para Nobreak em Salvador (VRLA / AGM)
            </a>
            .
          </p>
          <SpecTable models={estacionariaSpecs} brandName="Bateria Estacionária Moura Clean" />
        </section>

        <section>
          <h2>Diferenciais da Bateria Estacionária Moura Clean</h2>
          <ul className="product-highlights-list">
            <li>
              <CheckCircle2 size={18} />
              <span>
                <strong>Ciclo Profundo de Alta Durabilidade:</strong> placas reforçadas projetadas
                para descargas constantes em energia solar, telecom, nobreaks corporativos e som.
              </span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>
                <strong>Unidades do Mesmo Lote (Bancos 24V / 48V):</strong> separamos baterias com a
                mesma data de fabricação para garantir equilíbrio de carga e maior vida útil.
              </span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>
                <strong>Nota Fiscal (NF-e) e Desconto na Troca:</strong> atendimento ágil para
                empresas, clínicas e condomínios com coleta e descarte ecológico CONAMA das sucatas.
              </span>
            </li>
            <li>
              <Truck size={18} />
              <span>
                <strong>Entrega Ágil em Salvador ou Retirada no STIEP:</strong> pronta-entrega para
                reduzir o tempo de parada dos seus equipamentos, em até 10x sem juros ou Pix.
              </span>
            </li>
          </ul>
        </section>

        <UrgentCta
          title="Precisa de Bateria Estacionária Moura Clean hoje em Salvador?"
          text="Chame nossa equipe no WhatsApp informando a amperagem ou enviando a foto da etiqueta atual. Confirmamos lote disponível, desconto à base de troca e entrega rápida."
          subject="Bateria Estacionária Moura Clean (45Ah, 60Ah, 100Ah, 105Ah, 150Ah ou 220Ah)"
        />

        <section>
          <h2>Dúvidas Frequentes sobre Bateria Estacionária</h2>
          <FAQ items={estacionariaFaqs} />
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
