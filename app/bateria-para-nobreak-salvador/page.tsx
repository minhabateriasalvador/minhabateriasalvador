import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight, CheckCircle2, Cpu, ShieldCheck, Truck } from 'lucide-react';
import {
  Breadcrumbs,
  ContactButton,
  FAQ,
  NeighborhoodGrid,
  SpecTable,
  UrgentCta,
} from '../components';
import { site, social, whatsapp } from '../site';

const slug = 'bateria-para-nobreak-salvador';
const title = 'Bateria para Nobreak em Salvador | 12V 7Ah, 9Ah e 12Ah VRLA';
const description =
  'Bateria para Nobreak em Salvador (Moura VRLA/AGM 12V 5Ah, 7Ah, 9Ah, 12Ah e 18Ah) para APC, SMS, NHS, Intelbras, CFTV e alarmes. Pronta-entrega, NF-e e até 10x sem juros!';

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
        url: '/images/cat-nobreak-vrla-cftv.webp',
        width: 960,
        height: 540,
        alt: 'Bateria para Nobreak 12V 7Ah, 9Ah e 12Ah VRLA em Salvador',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/cat-nobreak-vrla-cftv.webp'],
  },
};

const nobreakCards = [
  {
    id: 'MOURA-12MVA-7',
    eyebrow: 'MOURA NOBREAK VRLA • 12V 7Ah',
    warrantyMonths: 12,
    title: 'Bateria Moura Nobreak VRLA 12V 7Ah',
    applicationSummary:
      'Selada AGM regulada por válvula (livre de manutenção). Ideal para nobreaks APC, SMS, NHS, Intelbras, Ragtech, alarmes, CFTV e portões.',
    image: '/images/moura-nobreak-vrla-card.webp',
    subject: 'Bateria Moura Nobreak VRLA 12V 7Ah',
  },
  {
    id: 'MOURA-12MVA-9',
    eyebrow: 'MOURA NOBREAK VRLA • 12V 9Ah',
    warrantyMonths: 12,
    title: 'Bateria Moura Nobreak VRLA 12V 9Ah',
    applicationSummary:
      'Mesmas dimensões externas da 7Ah com maior autonomia em ambientes internos e equipamentos sensíveis (nobreaks 600VA a 1500VA e servidores).',
    image: '/images/moura-nobreak-vrla-card.webp',
    subject: 'Bateria Moura Nobreak VRLA 12V 9Ah',
  },
  {
    id: 'MOURA-12MVA-12-18',
    eyebrow: 'MOURA NOBREAK VRLA • 12V 12Ah / 18Ah',
    warrantyMonths: 12,
    title: 'Bateria Moura Nobreak VRLA 12V 12Ah e 18Ah',
    applicationSummary:
      'Construção AGM selada com maior reserva de energia para nobreaks corporativos, senoidais, equipamentos médicos e racks de TI.',
    image: '/images/moura-nobreak-vrla-card.webp',
    subject: 'Bateria Moura Nobreak VRLA 12V 12Ah ou 18Ah',
  },
  {
    id: 'MOURA-12MN2000',
    eyebrow: 'MOURA NOBREAK MN • 105Ah (C20)',
    warrantyMonths: 24,
    title: 'Bateria Moura Nobreak 12MN2000 (105Ah)',
    applicationSummary:
      'Linha MN ventilada chumbo-ácido de alta capacidade (105Ah em C20, ~25,4 kg). Ideal para bancos externos de nobreaks corporativos e alta autonomia.',
    image: '/images/hero-bateria-nobreak-salvador.webp',
    subject: 'Bateria Moura Nobreak 12MN2000 (105Ah)',
  },
];

const nobreakSpecs = [
  {
    code: 'Moura Nobreak 12V 5Ah (12MVA-5)',
    capacity: '5 Ah',
    cca: 'VRLA / AGM 12V',
    application: 'Nobreaks compactos, iluminação de emergência, centrais de incêndio e portões eletrônicos',
    warranty: '12 meses',
  },
  {
    code: 'Moura Nobreak 12V 7Ah (12MVA-7)',
    capacity: '7 Ah',
    cca: 'VRLA / AGM 12V',
    application: 'Nobreaks APC, SMS, NHS, Intelbras, Ragtech e TS Shara, centrais de alarme, CFTV e cercas elétricas',
    warranty: '12 meses',
  },
  {
    code: 'Moura Nobreak 12V 9Ah (12MVA-9)',
    capacity: '9 Ah',
    cca: 'VRLA / AGM 12V',
    application: 'Nobreaks de 600VA a 1500VA com maior autonomia, racks de TI, servidores e equipamentos de escritório',
    warranty: '12 meses',
  },
  {
    code: 'Moura Nobreak 12V 12Ah (12MVA-12)',
    capacity: '12 Ah',
    cca: 'VRLA / AGM 12V',
    application: 'Nobreaks corporativos, equipamentos médicos/odontológicos e sistemas de segurança contínua',
    warranty: '12 meses',
  },
  {
    code: 'Moura Nobreak 12V 18Ah (12MVA-18)',
    capacity: '18 Ah',
    cca: 'VRLA / AGM 12V',
    application: 'Nobreaks senoidais, bancos internos de alta potência, automação comercial e telecom',
    warranty: '12 meses',
  },
  {
    code: 'Moura Nobreak 12MN2000 (Linha MN)',
    capacity: '105 Ah (C20)',
    cca: 'Chumbo-Ácido 12V',
    application: 'Bancos externos de nobreaks corporativos, servidores, clínicas e sistemas de alta autonomia',
    warranty: '24 meses',
  },
];

const nobreakFaqs = [
  {
    question: 'Como saber qual bateria serve no meu nobreak (APC, SMS, NHS, Intelbras)?',
    answer:
      'Você não precisa decorar códigos técnicos. Basta tirar uma foto da etiqueta da bateria antiga ou do modelo do seu nobreak e enviar no nosso WhatsApp. Nossa equipe confirma na hora a voltagem (12V), a amperagem exata (5Ah, 7Ah, 9Ah, 12Ah ou 18Ah) e o tipo de terminal.',
  },
  {
    question: 'Posso substituir uma bateria 12V 7Ah por uma 12V 9Ah no mesmo nobreak?',
    answer:
      'Na grande maioria dos nobreaks sim! As baterias seladas 12V 7Ah e 12V 9Ah possuem as mesmas dimensões externas, mas a versão de 9Ah oferece maior autonomia em caso de queda de energia. Conferimos a compatibilidade do terminal e do carregador do seu aparelho antes da compra.',
  },
  {
    question: 'Qual a diferença entre terminal F1 e F2 em baterias de nobreak?',
    answer:
      'Os terminais Faston F1 (4,8 mm) e F2 (6,3 mm) variam na largura do encaixe metálico conforme a marca e a potência do nobreak. Enviando a foto da bateria antiga pelo WhatsApp, garantimos o encaixe correto sem adaptações.',
  },
  {
    question: 'Essa bateria selada VRLA também serve para alarme, CFTV e portão eletrônico?',
    answer:
      'Sim! As baterias VRLA / AGM seladas de 12V (especialmente 5Ah e 7Ah) são as mais utilizadas em centrais de alarme, cercas elétricas, DVRs, câmeras CFTV, controle de acesso de condomínios e portões eletrônicos.',
  },
  {
    question: 'Vocês entregam no mesmo dia em Salvador e emitem Nota Fiscal (NF-e)?',
    answer:
      'Sim! Trabalhamos com estoque à pronta-entrega em Salvador saindo da nossa loja no STIEP, com entrega ágil no mesmo dia ou retirada na hora, além de emissão de Nota Fiscal Eletrônica (NF-e) para pessoas físicas, empresas, clínicas e condomínios.',
  },
];

export default function BateriaParaNobreakSalvadorPage() {
  const breadcrumbItems = [
    { name: 'Início', url: '/' },
    { name: 'Produtos', url: '/produtos/' },
    { name: 'Bateria para Nobreak Salvador', url: `/${slug}/` },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: nobreakFaqs.map((f) => ({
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
    name: 'Bateria para Nobreak em Salvador (VRLA / AGM 12V 5Ah a 18Ah)',
    image: `${site.url}/images/cat-nobreak-vrla-cftv.webp`,
    description,
    brand: {
      '@type': 'Brand',
      name: 'Moura Nobreak',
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
      lowPrice: 129.9,
      highPrice: 490,
      offerCount: 5,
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
              <Cpu size={14} /> LINHA VRLA / AGM NOBREAK • SALVADOR
            </p>
            <h1>Bateria para Nobreak em Salvador</h1>
            <p>
              Energia segura para nobreaks <strong>APC, SMS, NHS, Intelbras, Ragtech e TS Shara</strong>,
              centrais de alarme, CFTV e portões eletrônicos. Modelos{' '}
              <strong>12V 7Ah</strong>, <strong>12V 9Ah</strong> e <strong>12V 12Ah / 18Ah</strong>{' '}
              com <strong>garantia oficial</strong>, pronta-entrega em Salvador e <strong>NF-e</strong>.
            </p>
            <div className="hero-actions" style={{ marginTop: '28px' }}>
              <ContactButton location="nobreak-hero" subject="Bateria para Nobreak em Salvador">
                Orçar Nobreak no WhatsApp
              </ContactButton>
              <a
                className="phone-link"
                href={`tel:+${site.phone}`}
                data-contact="phone"
                data-location="nobreak-hero"
              >
                <ShieldCheck size={20} />
                <span>
                  <small>Pronta-entrega + NF-e</small>12 meses de garantia
                </span>
              </a>
            </div>
          </div>

          <div className="inner-hero-image no-frame">
            <Image
              src="/images/hero-nobreak-tecnologia.webp"
              alt="Bateria Moura Nobreak VRLA e tecnologia UPS em Salvador"
              width={420}
              height={338}
              priority
            />
          </div>
        </div>
      </section>

      <div className="container inner-content" style={{ maxWidth: '1160px' }}>
        <div className="direct-answer-box">
          <span className="direct-answer-title">
            Onde Comprar Bateria para Nobreak em Salvador com Pronta-Entrega?
          </span>
          <p>
            A <strong>Minha Bateria Salvador</strong> comercializa a linha oficial{' '}
            <strong>Moura Nobreak VRLA/AGM (12V 5Ah, 7Ah, 9Ah, 12Ah e 18Ah)</strong> com pronta
            entrega saindo de nossa loja no STIEP para residências, escritórios, clínicas,
            condomínios e empresas em Salvador, com emissão de <strong>Nota Fiscal (NF-e)</strong> e
            garantia de fábrica.
          </p>
        </div>

        <section>
          <h2>Principais Modelos e Amperagens para Nobreak em Salvador</h2>
          <p>
            Confira as opções da linha selada <strong>Moura Nobreak VRLA/AGM</strong> e a linha de
            alta capacidade <strong>Moura Nobreak MN (12MN2000 — 105Ah)</strong> disponíveis em
            Salvador:
          </p>

          <div className="catalog-products-grid">
            {nobreakCards.map((product) => (
              <article key={product.id} className="catalog-product-card">
                <div className="catalog-product-top">
                  <span className="catalog-product-eyebrow">
                    {product.eyebrow}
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
                    data-location="nobreak-card-img"
                    className="catalog-product-media"
                  >
                    <Image
                      src={product.image}
                      alt={`${product.title} — Minha Bateria Salvador`}
                      width={260}
                      height={200}
                    />
                  </a>

                  <div className="catalog-product-info">
                    <h3 className="catalog-product-title">
                      <a
                        href={whatsapp(product.subject)}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-contact="whatsapp"
                        data-location="nobreak-card-title"
                      >
                        {product.title}
                      </a>
                    </h3>
                    <p className="catalog-product-apps">{product.applicationSummary}</p>
                    <div className="catalog-product-price-box">
                      <strong className="catalog-product-price" style={{ fontSize: '1.05rem' }}>
                        Pronta-entrega em Salvador
                      </strong>
                      <small>Envie a foto da etiqueta no WhatsApp • NF-e disponível</small>
                    </div>
                    <a
                      href={whatsapp(product.subject)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-contact="whatsapp"
                      data-location="nobreak-card-cta"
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
          <h2>Comparativo Técnico — Bateria para Nobreak VRLA</h2>
          <p>
            Precisa de bancos externos acima de 45Ah? Confira também nossa página de{' '}
            <a href="/bateria-estacionaria-salvador/" className="inline-link">
              Bateria Estacionária em Salvador (Moura Clean 45Ah a 220Ah)
            </a>
            .
          </p>
          <SpecTable models={nobreakSpecs} brandName="Bateria para Nobreak VRLA" />
        </section>

        <section>
          <h2>Diferenciais da Bateria para Nobreak na Minha Bateria Salvador</h2>
          <ul className="product-highlights-list">
            <li>
              <CheckCircle2 size={18} />
              <span>
                <strong>Identificação por Foto sem Erro:</strong> tire uma foto da etiqueta da
                bateria antiga ou do nobreak e confirmamos voltagem (12V), amperagem e terminal
                (F1/F2) na hora pelo WhatsApp.
              </span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>
                <strong>Tecnologia VRLA / AGM Selada:</strong> não vaza, dispensa reposição de água
                e opera com total segurança em ambientes internos, escritórios e racks de TI.
              </span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>
                <strong>Nota Fiscal (NF-e) para PF e CNPJ:</strong> atendimento ágil para empresas,
                clínicas, técnicos de TI, integradores de CFTV e condomínios em Salvador.
              </span>
            </li>
            <li>
              <Truck size={18} />
              <span>
                <strong>Entrega Ágil ou Retirada no STIEP:</strong> estoque local para reposição no
                mesmo dia em Salvador, com pagamento via Pix ou cartão em até 10x sem juros.
              </span>
            </li>
          </ul>
        </section>

        <UrgentCta
          title="Seu nobreak está apitando ou desligando na queda de energia?"
          text="Envie a foto da bateria antiga ou o modelo do nobreak no WhatsApp. Confirmamos a especificação exata e enviamos com rapidez em Salvador."
          subject="Bateria para Nobreak VRLA (12V 5Ah, 7Ah, 9Ah, 12Ah ou 18Ah)"
        />

        <section>
          <h2>Dúvidas Frequentes sobre Bateria para Nobreak</h2>
          <FAQ items={nobreakFaqs} />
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
