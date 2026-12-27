import type { Metadata } from 'next';
import Image from 'next/image';
import {
  Building2,
  Camera,
  CheckCircle2,
  CreditCard,
  FileText,
  Recycle,
  ShieldCheck,
  Truck,
  Zap,
} from 'lucide-react';
import {
  Breadcrumbs,
  ContactButton,
  FAQ,
  NeighborhoodGrid,
  SpecTable,
  UrgentCta,
} from '../components';
import { site, social } from '../site';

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
    { name: 'Baterias', url: '/produtos/' },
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
              <Zap size={14} /> CICLO PROFUNDO MOURA CLEAN • SALVADOR
            </p>
            <h1>Bateria Estacionária em Salvador: Moura Clean 45Ah a 220Ah.</h1>
            <p>
              Energia contínua de ciclo profundo para{' '}
              <strong>energia solar off-grid, telecomunicações, bancos de nobreaks corporativos</strong>,
              hospitais, clínicas, condomínios e som profissional. Estoque em Salvador com{' '}
              <strong>Nota Fiscal (NF-e)</strong>, separação por lote e desconto à base de troca.
            </p>
            <div className="hero-actions" style={{ marginTop: '28px' }}>
              <ContactButton
                location="estacionaria-hero"
                subject="Bateria Estacionária Moura Clean em Salvador"
              >
                Orçar Bateria Estacionária
              </ContactButton>
              <a
                className="phone-link"
                href={`tel:+${site.phone}`}
                data-contact="phone"
                data-location="estacionaria-hero"
              >
                <ShieldCheck size={20} />
                <span>
                  <small>Atendimento PF e CNPJ</small>
                  {site.phoneDisplay}
                </span>
              </a>
            </div>
          </div>

          <div className="inner-hero-image">
            <Image
              src="/images/hero-nobreak-estacionaria.webp"
              alt="Bateria Estacionária Moura Clean para energia solar, telecom e bancos de nobreak em Salvador"
              width={420}
              height={380}
              priority
              style={{ maxHeight: '340px', width: 'auto' }}
            />
          </div>
        </div>
      </section>

      <div className="container inner-content">
        {/* Bloco de Resposta Direta (GEO) */}
        <div className="direct-answer-box">
          <span className="direct-answer-title">
            Onde Comprar Bateria Estacionária em Salvador com Nota Fiscal (NF-e)?
          </span>
          <p>
            A <strong>Minha Bateria Salvador</strong> fornece a linha completa de{' '}
            <strong>Bateria Estacionária Moura Clean (45Ah, 60Ah, 100Ah, 105Ah, 150Ah e 220Ah)</strong>{' '}
            com pronta-entrega em Salvador e retirada na loja física no STIEP. Atendemos projetos
            residenciais, empresas, clínicas, provedores e condomínios com unidades do mesmo lote e
            emissão de <strong>NF-e</strong>.
          </p>
        </div>

        <section>
          <h2>Principais Linhas Estacionárias Disponíveis</h2>
          <p>
            A linha Moura Clean foi desenvolvida para oferecer segurança em ambientes fechados, baixa
            emissão de gases e alta resistência a ciclos profundos de descarga:
          </p>

          <div className="visual-showcase">
            <div className="visual-card">
              <Image
                src="/images/moura-clean-estacionaria.webp"
                alt="Bateria Estacionária Moura Clean 45Ah e 60Ah"
                width={160}
                height={160}
              />
              <h4>Moura Clean 45Ah e 60Ah</h4>
              <p>
                Ideal para racks de TI, clínicas, escritórios e módulos externos de nobreaks de
                médio porte.
              </p>
            </div>
            <div className="visual-card">
              <Image
                src="/images/cat-estacionaria-solar.webp"
                alt="Bateria Estacionária 100Ah para energia solar off-grid e telecom em Salvador"
                width={160}
                height={160}
                style={{ objectFit: 'cover', borderRadius: '8px' }}
              />
              <h4>Moura Clean 100Ah e 105Ah</h4>
              <p>
                A capacidade mais procurada em Salvador para energia solar off-grid, provedores de
                internet, condomínios e som profissional.
              </p>
            </div>
            <div className="visual-card">
              <Image
                src="/images/moura-clean-estacionaria.webp"
                alt="Bancos de Baterias Estacionárias 150Ah e 220Ah Moura Clean"
                width={160}
                height={160}
              />
              <h4>Bancos 150Ah e 220Ah (24V / 48V)</h4>
              <p>
                Unidades novas do mesmo lote de fabricação para hospitais, data centers, telecom e
                grandes bancos estacionários.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2>Diferenciais para Empresas, Condomínios e Projetos Solares</h2>
          <p>
            Se você precisa de baterias compactas seladas (12V 5Ah, 7Ah, 9Ah ou 12Ah) para nobreaks
            de mesa, alarmes ou CFTV, confira nossa página dedicada de{' '}
            <a href="/bateria-para-nobreak-salvador/" className="inline-link">
              Bateria para Nobreak em Salvador (VRLA / AGM)
            </a>
            . Para projetos de média e alta capacidade, conte com nossa estrutura B2B e B2C:
          </p>

          <div
            className="benefits-grid"
            style={{ margin: '25px 0', border: 'none', background: 'transparent' }}
          >
            <div className="benefit">
              <Building2 size={26} color="var(--blue)" />
              <div>
                <strong>Nota Fiscal (NF-e) para CNPJ</strong>
                <span>Faturamento rápido para empresas, clínicas e condomínios</span>
              </div>
            </div>
            <div className="benefit">
              <CheckCircle2 size={26} color="var(--blue)" />
              <div>
                <strong>Mesmo Lote de Fabricação</strong>
                <span>Ideal para bancos em série e paralelo (24V / 48V)</span>
              </div>
            </div>
            <div className="benefit">
              <Truck size={26} color="var(--blue)" />
              <div>
                <strong>Pronta-Entrega em Salvador</strong>
                <span>Entrega ágil no mesmo dia ou retirada no STIEP</span>
              </div>
            </div>
            <div className="benefit">
              <Recycle size={26} color="var(--blue)" />
              <div>
                <strong>Desconto à Base de Troca</strong>
                <span>Coleta e descarte ecológico CONAMA das baterias usadas</span>
              </div>
            </div>
          </div>
        </section>

        {/* Atalho Técnico por Foto */}
        <div className="lp-photo-shortcut">
          <div className="lp-photo-shortcut-copy">
            <span className="lp-photo-shortcut-badge">
              <Camera size={16} aria-hidden="true" /> CONSULTORIA TÉCNICA • BANCOS E PROJETOS
            </span>
            <h3>Precisa repor um banco estacionário ou dimensionar sua amperagem?</h3>
            <p>
              Envie a foto da etiqueta da bateria atual ou a quantidade necessária pelo WhatsApp.
              Passamos o orçamento na hora com desconto na troca, parcelamento em até 10x sem juros
              ou condições para CNPJ.
            </p>
          </div>
          <div className="lp-photo-shortcut-action">
            <ContactButton
              location="estacionaria-photo-shortcut"
              subject="orçamento de Banco de Baterias Estacionárias Moura Clean"
            >
              Orçar no WhatsApp Agora
            </ContactButton>
          </div>
        </div>

        <section>
          <h2>Tabela de Amperagens — Bateria Estacionária Moura Clean</h2>
          <p>
            Confira as especificações das baterias estacionárias de ciclo profundo disponíveis em
            Salvador:
          </p>
          <SpecTable models={estacionariaSpecs} brandName="Bateria Estacionária Moura Clean" />
        </section>

        <UrgentCta
          subject="Bateria Estacionária Moura Clean em Salvador"
          title="Precisa de Bateria Estacionária 100Ah a 220Ah hoje em Salvador?"
          text="Chame nossa equipe no WhatsApp. Confirmamos disponibilidade de lote, valor à base de troca e entrega rápida para sua empresa, condomínio ou projeto solar."
        />

        <NeighborhoodGrid />

        <section className="faq-section" style={{ marginTop: '48px' }}>
          <h2>Perguntas Frequentes sobre Bateria Estacionária em Salvador</h2>
          <FAQ items={estacionariaFaqs} />
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema).replace(/</g, '\\u003c'),
        }}
      />
    </main>
  );
}
