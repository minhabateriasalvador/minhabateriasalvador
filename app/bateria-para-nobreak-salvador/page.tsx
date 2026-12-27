import type { Metadata } from 'next';
import Image from 'next/image';
import {
  Camera,
  CheckCircle2,
  Cpu,
  CreditCard,
  FileText,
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
    { name: 'Baterias', url: '/produtos/' },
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
      lowPrice: 89,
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
              <Cpu size={14} /> BATERIA VRLA / AGM • PRONTA-ENTREGA EM SALVADOR
            </p>
            <h1>Bateria para Nobreak em Salvador: 12V 7Ah, 9Ah e 12Ah.</h1>
            <p>
              Linha completa de <strong>Bateria Moura Nobreak</strong> selada VRLA/AGM livre de
              manutenção para nobreaks <strong>APC, SMS, NHS, Intelbras, Ragtech e TS Shara</strong>,
              além de centrais de alarme, CFTV e portões eletrônicos. Estoque local no STIEP com
              entrega rápida e <strong>NF-e</strong>.
            </p>
            <div className="hero-actions" style={{ marginTop: '28px' }}>
              <ContactButton location="nobreak-hero" subject="Bateria para Nobreak em Salvador">
                Orçar Bateria para Nobreak
              </ContactButton>
              <a
                className="phone-link"
                href={`tel:+${site.phone}`}
                data-contact="phone"
                data-location="nobreak-hero"
              >
                <ShieldCheck size={20} />
                <span>
                  <small>Pronta-entrega + NF-e</small>
                  {site.phoneDisplay}
                </span>
              </a>
            </div>
          </div>

          <div className="inner-hero-image">
            <Image
              src="/images/hero-bateria-nobreak-salvador.webp"
              alt="Bateria Moura Nobreak VRLA e tecnologia UPS com pronta-entrega em Salvador"
              width={480}
              height={386}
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
            Onde Comprar Bateria para Nobreak em Salvador com Pronta-Entrega?
          </span>
          <p>
            A <strong>Minha Bateria Salvador</strong> oferece baterias seladas{' '}
            <strong>VRLA / AGM Moura Nobreak (12V 5Ah, 7Ah, 9Ah, 12Ah e 18Ah)</strong> à
            pronta-entrega em Salvador, com retirada imediata na loja do STIEP ou entrega rápida no
            mesmo dia. Emitimos <strong>Nota Fiscal (NF-e)</strong> para pessoas físicas, empresas,
            clínicas e condomínios.
          </p>
        </div>

        <section>
          <h2>Aplicações das Baterias Seladas VRLA / AGM</h2>
          <p>
            As baterias seladas reguladas por válvula (VRLA/AGM) não vazam, dispensam reposição de
            água e podem operar em ambientes internos com total segurança:
          </p>

          <div className="visual-showcase">
            <div className="visual-card">
              <Image
                src="/images/moura-nobreak-vrla.webp"
                alt="Bateria Moura Nobreak 12V 7Ah e 9Ah VRLA em Salvador"
                width={160}
                height={160}
              />
              <h4>Nobreaks (APC, SMS, NHS, Intelbras)</h4>
              <p>
                Modelos 12V 7Ah, 9Ah e 12Ah para computadores, servidores, caixas PDV, clínicas e
                estações de trabalho.
              </p>
            </div>
            <div className="visual-card">
              <Image
                src="/images/cat-nobreak-vrla-cftv.webp"
                alt="Bateria para CFTV, alarme, cerca elétrica e portão eletrônico em Salvador"
                width={160}
                height={160}
                style={{ objectFit: 'cover', borderRadius: '8px' }}
              />
              <h4>Alarme, CFTV e Portões</h4>
              <p>
                Energia reserva confiável para câmeras de segurança, DVRs, centrais de alarme,
                cercas elétricas e iluminação de emergência.
              </p>
            </div>
            <div className="visual-card">
              <Image
                src="/images/moura-clean-estacionaria.webp"
                alt="Bateria Estacionária Moura Clean para módulos externos de nobreak"
                width={160}
                height={160}
              />
              <h4>Módulos Externos (45Ah a 220Ah)</h4>
              <p>
                Precisa de autonomia prolongada para bancos externos de nobreak, telecom ou energia
                solar? Conheça nossa linha de ciclo profundo.
              </p>
              <a href="/bateria-estacionaria-salvador/" className="visual-card-link">
                Ver Bateria Estacionária Moura Clean →
              </a>
            </div>
          </div>
        </section>

        {/* Atalho Técnico por Foto */}
        <div className="lp-photo-shortcut">
          <div className="lp-photo-shortcut-copy">
            <span className="lp-photo-shortcut-badge">
              <Camera size={16} aria-hidden="true" /> IDENTIFICAÇÃO POR FOTO • ZERO ERRO
            </span>
            <h3>Não sabe o código ou amperagem exata do seu nobreak?</h3>
            <p>
              Tire uma foto da etiqueta da bateria antiga ou do modelo do nobreak e envie no nosso
              WhatsApp. Confirmamos voltagem (12V), amperagem (Ah), dimensões e tipo de terminal na
              hora.
            </p>
          </div>
          <div className="lp-photo-shortcut-action">
            <ContactButton
              location="nobreak-photo-shortcut"
              subject="identificação por foto de Bateria para Nobreak"
            >
              Enviar foto no WhatsApp
            </ContactButton>
          </div>
        </div>

        <section>
          <h2>Por que Comprar sua Bateria de Nobreak na Minha Bateria?</h2>
          <div
            className="benefits-grid"
            style={{ margin: '25px 0', border: 'none', background: 'transparent' }}
          >
            <div className="benefit">
              <Truck size={26} color="var(--blue)" />
              <div>
                <strong>Pronta-Entrega em Salvador</strong>
                <span>Envio ágil no mesmo dia ou retirada no STIEP</span>
              </div>
            </div>
            <div className="benefit">
              <FileText size={26} color="var(--blue)" />
              <div>
                <strong>Nota Fiscal (NF-e) para CNPJ</strong>
                <span>Atendimento ágil para empresas, TI e condomínios</span>
              </div>
            </div>
            <div className="benefit">
              <CheckCircle2 size={26} color="var(--blue)" />
              <div>
                <strong>100% Novas e Lacradas</strong>
                <span>Lote recente com garantia oficial de fábrica</span>
              </div>
            </div>
            <div className="benefit">
              <CreditCard size={26} color="var(--blue)" />
              <div>
                <strong>Até 10x Sem Juros ou Pix</strong>
                <span>Condições facilitadas para reposição unitária ou em lote</span>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2>Tabela de Modelos de Bateria para Nobreak (VRLA / AGM)</h2>
          <p>
            Confira as principais capacidades disponíveis em Salvador. Para bancos externos acima de
            45Ah, acesse também nossa página de{' '}
            <a href="/bateria-estacionaria-salvador/" className="inline-link">
              Bateria Estacionária em Salvador (Moura Clean 45Ah a 220Ah)
            </a>
            :
          </p>
          <SpecTable models={nobreakSpecs} brandName="Bateria para Nobreak VRLA" />
        </section>

        <UrgentCta
          subject="Bateria para Nobreak com entrega em Salvador"
          title="Seu nobreak está apitando ou desligando na queda de energia?"
          text="Envie a foto da bateria antiga ou o modelo do nobreak no WhatsApp. Passamos o orçamento na hora com entrega rápida em Salvador ou retirada no STIEP."
        />

        <NeighborhoodGrid />

        <section className="faq-section" style={{ marginTop: '48px' }}>
          <h2>Dúvidas Frequentes sobre Bateria para Nobreak em Salvador</h2>
          <FAQ items={nobreakFaqs} />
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
