import Image from 'next/image';
import Script from 'next/script';
import type { Metadata } from 'next';
import {
  ArrowDown,
  ArrowUpRight,
  BatteryCharging,
  Building2,
  Camera,
  Check,
  Clock3,
  Cpu,
  CreditCard,
  FileText,
  MapPin,
  Phone,
  Recycle,
  ShieldCheck,
  Truck,
  Zap,
} from 'lucide-react';
import { FAQ, WhatsAppIcon } from '../../components';
import { LpReviewsCarousel } from '../lp-reviews-carousel';
import { site } from '../../site';

export const metadata: Metadata = {
  title: 'Bateria para Nobreak e Estacionária em Salvador | Pronta-Entrega e NF-e',
  description:
    'Bateria para Nobreak em Salvador (12V 7Ah, 9Ah, 12Ah VRLA/AGM) e Bateria Estacionária em Salvador (Moura Clean 45Ah, 60Ah, 100Ah a 220Ah). Pronta-entrega, NF-e e até 10x sem juros.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  alternates: { canonical: '/lp/bateria-estacionaria-nobreak/' },
};

// URL padrão para conversão no Google Ads via GTM (api.whatsapp.com) e atribuição offline (zero-width após a primeira vírgula)
const lpEstacionariaWhatsapp = (subject?: string) => {
  const text = subject
    ? `Encontrei vocês no *Google*, gostaria de um orçamento de ${subject}`
    : `Encontrei vocês no *Google*, gostaria de um orçamento de Bateria para Nobreak / Estacionária em Salvador`;
  return `https://api.whatsapp.com/send?phone=${site.phone}&text=${encodeURIComponent(text)}`;
};

function LpEstacionariaContactButton({
  children = 'Orçar no WhatsApp Agora',
  subject,
  className = '',
  location,
}: {
  children?: React.ReactNode;
  subject?: string;
  className?: string;
  location: string;
}) {
  return (
    <a
      className={`button ${className}`}
      href={lpEstacionariaWhatsapp(subject)}
      target="_blank"
      rel="noopener noreferrer"
      data-contact="whatsapp"
      data-location={location}
    >
      <WhatsAppIcon />
      {children}
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

const applicationBlocks = [
  {
    code: '01',
    badge: 'BLOCO A • TECNOLOGIA VRLA / AGM SELADA',
    name: 'Baterias Seladas para Nobreak, Alarme e CFTV',
    image: 'cat-nobreak-vrla-cftv.webp',
    alt: 'Nobreak, câmera CFTV, DVR, central de alarme e Bateria Moura VRLA Nobreak em Salvador',
    description:
      'Linha de Bateria Moura Nobreak e baterias seladas VRLA/AGM livre de manutenção, com destaque para Bateria 12V 7Ah e 9Ah. Compatível com nobreaks APC, SMS, NHS, Intelbras, Ragtech, TS Shara, centrais de alarme, cercas elétricas, portões eletrônicos e iluminação de emergência.',
    capacities: ['12V 5Ah', '12V 7Ah', '12V 9Ah', '12V 12Ah', '12V 18Ah'],
    tags: ['APC', 'SMS', 'NHS', 'Intelbras', 'Ragtech', 'TS Shara', 'Alarme & CFTV'],
    subjectPrefix: 'Bateria Selada VRLA para Nobreak',
    subject: 'Bateria Selada VRLA para Nobreak, Alarme ou CFTV',
    ctaLabel: 'Orçar Bateria para Nobreak no WhatsApp',
  },
  {
    code: '02',
    badge: 'BLOCO B • CICLO PROFUNDO MOURA CLEAN',
    name: 'Baterias Estacionárias de Ciclo Profundo',
    image: 'cat-estacionaria-solar.webp',
    alt: 'Painéis solares e Bateria Estacionária Moura Solar de ciclo profundo em Salvador',
    description:
      'Linha Bateria Moura Clean / Estacionária (incluindo a procurada Bateria Estacionária 100Ah) projetada para suportar descargas profundas e ciclos contínuos. Ideal para bancos de nobreaks de médio e grande porte, telecomunicações, Bateria para Alarme, CFTV e Energia Solar (off-grid), som profissional, hospitais, clínicas e condomínios.',
    capacities: ['45 Ah', '60 Ah', '100 Ah', '105 Ah', '150 Ah', '220 Ah'],
    tags: ['Moura Clean', 'Energia Solar', 'Telecom', 'Clínicas e Hospitais', 'Condomínios', 'Som Profissional'],
    subjectPrefix: 'Bateria Estacionária Moura Clean',
    subject: 'Bateria Estacionária Moura Clean de Ciclo Profundo',
    ctaLabel: 'Orçar Bateria Estacionária no WhatsApp',
  },
];

const stationaryProducts = [
  {
    name: 'Moura Nobreak VRLA (5Ah a 18Ah)',
    image: 'moura-nobreak-vrla.webp',
    tag: 'NOBREAK, ALARME E CFTV',
    text: 'Bateria 12V 7Ah e 9Ah selada livre de manutenção para nobreaks APC, SMS, NHS, Intelbras, centrais de alarme e portões.',
    subject: 'Bateria Moura Nobreak VRLA (12V 5Ah a 18Ah)',
  },
  {
    name: 'Moura Nobreak Estacionária (45Ah / 60Ah)',
    image: 'moura-nobreak-vrla.webp',
    tag: 'NOBREAKS MÉDIO PORTE',
    text: 'Maior autonomia para escritórios, clínicas, racks de TI e nobreaks com módulo externo de baterias e garantia oficial.',
    subject: 'Bateria Moura Nobreak Estacionária 45Ah ou 60Ah',
  },
  {
    name: 'Moura Clean Estacionária (100Ah / 105Ah)',
    image: 'moura-clean-estacionaria.webp',
    tag: 'CICLO PROFUNDO • 100Ah',
    text: 'Bateria Estacionária 100Ah Moura Clean projetada para telecomunicações, bancos de nobreaks, condomínios e som profissional.',
    subject: 'Bateria Estacionária Moura Clean 100Ah ou 105Ah',
  },
  {
    name: 'Bancos Estacionários e Solar (150Ah / 220Ah)',
    image: 'moura-clean-estacionaria.webp',
    tag: 'ENERGIA SOLAR E GRANDES BANCOS',
    text: 'Unidades do mesmo lote de fabricação para sistemas off-grid, hospitais, provedores e bancos 24V/48V com NF-e.',
    subject: 'Banco de Baterias Estacionárias Moura Clean 150Ah ou 220Ah',
  },
];

export default function LandingPageBateriaEstacionariaNobreak() {
  const lpFaqs = [
    {
      question: 'Qual a diferença entre bateria estacionária e bateria automotiva comum?',
      answer:
        'A bateria automotiva comum é feita para dar picos curtos de partida no motor e não tolera descargas profundas. Já a bateria estacionária (como a linha Moura Clean) possui placas mais espessas e liga especial para fornecer energia constante por longos períodos, suportando ciclos profundos e durando muito mais em nobreaks, energia solar, telecom e CFTV.',
    },
    {
      question: 'Como saber qual bateria serve no meu nobreak (APC, SMS, Intelbras, NHS)?',
      answer:
        'Você não precisa decorar códigos técnicos. Basta tirar uma foto da etiqueta da bateria antiga ou do modelo do seu nobreak e enviar no nosso WhatsApp. Nossa equipe identifica na hora a voltagem (12V), amperagem (5Ah, 7Ah, 9Ah, 12Ah, 18Ah ou estacionária externa) e o tipo de terminal correto.',
    },
    {
      question: 'Vocês vendem em quantidade e emitem Nota Fiscal para CNPJ/condomínios?',
      answer:
        'Sim! Atendemos empresas, clínicas, escritórios, provedores, integradores de TI/CFTV e condomínios em Salvador com emissão de Nota Fiscal Eletrônica (NF-e) e separação de lotes padronizados para bancos de baterias.',
    },
    {
      question: 'Vocês entregam em Salvador no mesmo dia?',
      answer:
        'Sim! Trabalhamos com estoque à pronta-entrega em Salvador para atendimento ágil no mesmo dia, além de retirada facilitada em nossa loja física no STIEP.',
    },
    {
      question: 'Quais as formas de pagamento?',
      answer:
        'Aceitamos Pix, Cartão de Crédito em até 10x sem juros, Cartão de Débito e condições comerciais para empresas. Também oferecemos desconto à base de troca e descarte ecológico para baterias estacionárias usadas.',
    },
  ];

  return (
    <div className="landing-page">
      {/* Google Tag Manager exclusivo da Landing Page (Google Ads + Cloudflare Gateway) */}
      <Script
        id="gtm-lp-estacionaria"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
window.dataLayer = window.dataLayer || [];
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
var host = w.location.hostname.indexOf('lp.') === 0 ? '/metrik' : 'https://www.googletagmanager.com';
j.src = host + '/gtm.js?id='+i+dl;
j.onerror = function() {
  var fb = d.createElement(s);
  fb.async = true;
  fb.src = 'https://www.googletagmanager.com/gtm.js?id='+i+dl;
  f.parentNode.insertBefore(fb, f);
};
f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MT4ZG7NW');
          `,
        }}
      />
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-MT4ZG7NW"
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
        />
      </noscript>

      {/* Header Exclusivo de Alta Conversão (Sem links de fuga) */}
      <header className="lp-header">
        <div className="container lp-header-inner">
          <div className="lp-brand">
            <Image src="/images/logo.webp" width={180} height={88} alt="Minha Bateria Salvador" />
            <div className="lp-status-badge">
              <span className="lp-status-dot" />
              <span>Pronta-Entrega em Salvador • PF e Empresas (NF-e)</span>
            </div>
          </div>
          <div className="lp-header-actions">
            <a
              className="lp-header-phone"
              href={`tel:+${site.phone}`}
              data-contact="phone"
              data-location="lp-estacionaria-header"
              aria-label={`Ligar para ${site.phoneDisplay}`}
            >
              <Phone size={17} aria-hidden="true" />
              <span>{site.phoneDisplay}</span>
            </a>
            <LpEstacionariaContactButton location="lp-estacionaria-header" className="lp-header-cta">
              Orçar no WhatsApp
            </LpEstacionariaContactButton>
          </div>
        </div>
      </header>

      <main id="conteudo">
        {/* 1. HERO SECTION - NOBREAK E ESTACIONÁRIA */}
        <section className="hero lp-hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                PRONTA-ENTREGA EM SALVADOR • PESSOA FÍSICA E EMPRESAS (NF-e)
              </p>
              <h1 className="lp-hero-title">
                Baterias para <span className="lp-yellow">Nobreak e Estacionárias</span> em Salvador —{' '}
                <span className="lp-yellow">Pronta-Entrega</span> e Garantia.
              </h1>
              <p className="hero-description">
                Não deixe seus equipamentos pararem. Trabalhamos com{' '}
                <strong>Bateria para Nobreak em Salvador</strong> selada VRLA (<strong>12V 7Ah, 9Ah e 12Ah</strong>) e{' '}
                <strong>Bateria Estacionária em Salvador</strong> de ciclo profundo (<strong>45Ah a 220Ah</strong>). Envie a foto da sua bateria no WhatsApp e receba o orçamento na hora.
              </p>
              <div className="hero-actions">
                <LpEstacionariaContactButton location="lp-estacionaria-hero" className="lp-hero-btn">
                  Orçar no WhatsApp Agora
                </LpEstacionariaContactButton>
                <a
                  className="phone-link"
                  href={`tel:+${site.phone}`}
                  data-contact="phone"
                  data-location="lp-estacionaria-hero"
                  aria-label={`Ligar agora para ${site.phoneDisplay}`}
                >
                  <Phone size={20} aria-hidden="true" />
                  <span>
                    <small>Ligar agora</small>
                    {site.phoneDisplay}
                  </span>
                </a>
              </div>
              <p className="hero-note">
                <Check size={16} aria-hidden="true" />
                <span>
                  <strong>Pronta-Entrega em Salvador</strong> • Emissão de Nota Fiscal (NF-e) • Até 10x Sem Juros • Nota {site.ratingValue} no Google ({site.reviewsCount}+ avaliações)
                </span>
              </p>
            </div>

            <div className="hero-visual">
              <Image
                className="hero-image"
                src="/images/hero-nobreak-estacionaria.webp"
                width={560}
                height={520}
                sizes="(max-width: 760px) 95vw, 48vw"
                priority
                fetchPriority="high"
                alt="Bateria Moura Nobreak VRLA, Moura Clean Estacionária, CFTV e Energia Solar em Salvador"
              />
              <div className="hero-service">
                <span className="icon-box"><Cpu size={24} /></span>
                <div>
                  <strong>Consultoria Técnica via WhatsApp</strong>
                  <span>Envie a foto da bateria antiga e evite compra errada</span>
                </div>
                <ArrowUpRight size={22} />
              </div>
            </div>
          </div>

          <div className="container hero-bottom">
            <span>
              VRLA 12V 7Ah E 9Ah <i>•</i> MOURA NOBREAK <i>•</i> MOURA CLEAN 100Ah A 220Ah <i>•</i> ALARME, CFTV E SOLAR
            </span>
            <a href="#catalogo">Ver linhas disponíveis <ArrowDown size={16} /></a>
          </div>
        </section>

        {/* 4 BENEFÍCIOS ESSENCIAIS B2B E B2C */}
        <section className="benefits" aria-label="Diferenciais Minha Bateria Salvador para Nobreak e Estacionária">
          <div className="container benefits-grid">
            {[
              {
                icon: Truck,
                title: 'Pronta-entrega em Salvador',
                text: 'Estoque local para reposição urgente no mesmo dia',
              },
              {
                icon: Camera,
                title: 'Identificação por foto',
                text: 'Envie a etiqueta no WhatsApp e acerte o modelo exato',
              },
              {
                icon: FileText,
                title: 'Nota Fiscal (NF-e) para CNPJ',
                text: 'Atendimento ágil para empresas, clínicas e condomínios',
              },
              {
                icon: CreditCard,
                title: 'Pagamento facilitado',
                text: 'Pix, cartão em até 10x sem juros e desconto na troca',
              },
            ].map((item) => (
              <div className="benefit" key={item.title}>
                <item.icon size={26} aria-hidden="true" />
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. CATÁLOGO ORGANIZADO POR APLICAÇÃO (2 BLOCOS CLAROS) */}
        <section id="catalogo" className="catalog section">
          <div className="container">
            <div className="section-heading centered">
              <p className="eyebrow">ESPECIFICAÇÕES TÉCNICAS • VRLA / AGM E CICLO PROFUNDO</p>
              <h2>Escolha a linha ideal para seu equipamento em Salvador.</h2>
              <p>
                Clique diretamente na amperagem desejada (como <strong>Bateria 12V 7Ah e 9Ah</strong> ou <strong>Bateria Estacionária 100Ah</strong>) para consultar preço e disponibilidade no WhatsApp.
              </p>
            </div>

            <div className="catalog-grid catalog-grid-2">
              {applicationBlocks.map((block, i) => (
                <article className="catalog-card" key={block.name}>
                  <div className="catalog-media catalog-media-wide">
                    <Image
                      src={`/images/${block.image}`}
                      alt={block.alt}
                      width={640}
                      height={360}
                      sizes="(max-width: 760px) 92vw, 45vw"
                    />
                    <span className="card-number">{block.code}</span>
                  </div>
                  <div className="catalog-copy">
                    <span className="label" style={{ color: 'var(--yellow)', marginBottom: '-8px' }}>
                      {block.badge}
                    </span>
                    <h3>{block.name}</h3>
                    <p>{block.description}</p>
                    <div className="capacity-group">
                      <span className="label">VOLTAGEM E AMPERAGENS (CLIQUE PARA ORÇAR)</span>
                      <div className="chips">
                        {block.capacities.map((cap) => (
                          <a
                            key={cap}
                            href={lpEstacionariaWhatsapp(`${block.subjectPrefix} ${cap}`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-contact="whatsapp"
                            data-location={`lp-estacionaria-chip-${i}`}
                            aria-label={`Orçar ${block.subjectPrefix} ${cap} no WhatsApp`}
                          >
                            {cap}
                          </a>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="label">COMPATIBILIDADE E APLICAÇÕES</span>
                      <div className="brand-chips">
                        {block.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                    <a
                      className="card-link"
                      href={lpEstacionariaWhatsapp(block.subject)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-contact="whatsapp"
                      data-location={`lp-estacionaria-block-${i}`}
                      aria-label={block.ctaLabel}
                    >
                      {block.ctaLabel} <ArrowUpRight size={18} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* 3. ATALHO INTELIGENTE ("NÃO SABE O MODELO EXATO?") */}
            <div className="lp-photo-shortcut">
              <div className="lp-photo-shortcut-copy">
                <span className="lp-photo-shortcut-badge">
                  <Camera size={16} aria-hidden="true" /> ATALHO TÉCNICO • SEM ERRO NA COMPRA
                </span>
                <h3>Não sabe o código ou amperagem exata da bateria?</h3>
                <p>
                  Tire uma foto da etiqueta da bateria antiga ou do seu nobreak e mande no nosso WhatsApp. Nossa equipe identifica a especificação exata (voltagem 12V, amperagem Ah, dimensões e tipo de terminal) e envia o preço na hora.
                </p>
              </div>
              <div className="lp-photo-shortcut-action">
                <LpEstacionariaContactButton
                  subject="identificação por foto de Bateria para Nobreak ou Estacionária"
                  location="lp-estacionaria-photo-shortcut"
                >
                  Enviar foto no WhatsApp
                </LpEstacionariaContactButton>
              </div>
            </div>
          </div>
        </section>

        {/* 4. VANTAGENS PARA EMPRESAS, CLÍNICAS E CONDOMÍNIOS (B2B) */}
        <section id="vantagens-b2b" className="how section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow blue">ATENDIMENTO CONSULTIVO B2B E B2C</p>
                <h2>Estrutura pronta para empresas, condomínios e técnicos de TI em Salvador.</h2>
              </div>
              <p>Da reposição unitária de um nobreak residencial até bancos completos de energia estacionária com NF-e:</p>
            </div>

            <div className="steps">
              {[
                {
                  icon: Building2,
                  title: '1. Nota Fiscal (NF-e) para CNPJ',
                  text: 'Atendimento ágil para escritórios, clínicas, hospitais, condomínios, provedores e integradores de CFTV e energia solar com faturamento documentado.',
                },
                {
                  icon: Zap,
                  title: '2. Estoque Local para Emergências',
                  text: 'Pronta-entrega em Salvador para 12V 5Ah a 18Ah (VRLA/AGM) e linha Moura Clean 45Ah a 220Ah, reduzindo o tempo de parada dos seus equipamentos.',
                },
                {
                  icon: Recycle,
                  title: '3. Descarte Ecológico e Troca',
                  text: 'Aceitamos suas baterias estacionárias usadas à base de troca com desconto imediato no orçamento e destinação ambientalmente correta.',
                },
              ].map((step) => (
                <article key={step.title} className="step">
                  <div className="step-top">
                    <span>{step.title.slice(0, 2)}</span>
                    <step.icon size={29} aria-hidden="true" />
                  </div>
                  <h3>{step.title.slice(3)}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>

            <p className="section-footnote">
              <Clock3 size={16} aria-hidden="true" /> Precisa montar banco em série ou paralelo (24V / 48V)? Separamos unidades do mesmo lote de fabricação.
            </p>
          </div>
        </section>

        {/* VITRINE DE LINHAS NOBREAK E ESTACIONÁRIAS MOURA */}
        <section id="moura" className="moura section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow blue">LINHA MOURA NOBREAK E MOURA CLEAN</p>
                <h2>Baterias estacionárias e VRLA novas e lacradas com garantia oficial.</h2>
              </div>
              <p>Projetadas para alta confiabilidade em nobreaks, CFTV, telecomunicações, clínicas, condomínios e energia solar.</p>
            </div>

            <div className="product-grid">
              {stationaryProducts.map((product) => (
                <article className="product-card" key={product.name}>
                  <span className="label">{product.tag}</span>
                  <Image
                    src={`/images/${product.image}`}
                    alt={product.name}
                    width={500}
                    height={500}
                    sizes="(max-width: 600px) 85vw, (max-width: 1000px) 40vw, 22vw"
                  />
                  <h3>{product.name}</h3>
                  <p>{product.text}</p>
                  <a
                    href={lpEstacionariaWhatsapp(product.subject)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-contact="whatsapp"
                    data-location="lp-estacionaria-products"
                  >
                    Consultar preço no WhatsApp <ArrowUpRight size={18} />
                  </a>
                </article>
              ))}
            </div>

            <div className="lp-moura-cta-box">
              <div>
                <strong>Em dúvida entre bateria VRLA (7Ah/9Ah) ou Estacionária Moura Clean (45Ah a 220Ah)?</strong>
                <p>Envie a foto da bateria antiga ou do nobreak no WhatsApp para nossa equipe indicar o modelo exato.</p>
              </div>
              <LpEstacionariaContactButton location="lp-estacionaria-moura-box">
                Falar com especialista
              </LpEstacionariaContactButton>
            </div>
          </div>
        </section>

        {/* PROVA SOCIAL: CARROSSEL DE AVALIAÇÕES REAIS DE SALVADOR */}
        <section className="section" style={{ background: '#fff', borderTop: '1px solid var(--line)' }}>
          <div className="container">
            <LpReviewsCarousel />
          </div>
        </section>

        {/* COBERTURA EM SALVADOR */}
        <section className="local section lp-coverage-section">
          <div className="container">
            <div className="lp-coverage-content">
              <p className="eyebrow"><MapPin size={16} /> SALVADOR (BA) • ENTREGA ÁGIL E RETIRADA NA LOJA</p>
              <h2>Bateria para Nobreak e Estacionária com entrega rápida em toda Salvador.</h2>
              <p className="lp-coverage-lead">
                Atendemos empresas, condomínios, clínicas, provedores e residências em toda Salvador com envio no mesmo dia ou retirada rápida em nossa loja no STIEP.
              </p>
              <div className="lp-coverage-highlights">
                <div>
                  <ShieldCheck size={22} />
                  <strong>Garantia Oficial de Fábrica</strong>
                  <span>Baterias novas, lacradas e com procedência garantida (Moura Nobreak e Moura Clean).</span>
                </div>
                <div>
                  <BatteryCharging size={22} />
                  <strong>Aplicações Críticas</strong>
                  <span>Nobreaks corporativos, servidores, CFTV, alarmes, portões, telecom e energia solar.</span>
                </div>
                <div>
                  <CreditCard size={22} />
                  <strong>Condições Facilitadas</strong>
                  <span>Pix, cartão em até 10x sem juros, NF-e para CNPJ e desconto na bateria usada.</span>
                </div>
              </div>

              <div style={{ marginTop: '36px' }}>
                <LpEstacionariaContactButton location="lp-estacionaria-coverage">
                  Solicitar Orçamento no WhatsApp
                </LpEstacionariaContactButton>
              </div>
            </div>
          </div>
        </section>

        {/* 5. FAQ ESPECÍFICO NOBREAK E ESTACIONÁRIA */}
        <section className="faq section">
          <div className="container faq-grid">
            <div className="section-heading">
              <p className="eyebrow blue">DÚVIDAS TÉCNICAS E COMERCIAIS</p>
              <h2>Perguntas frequentes sobre bateria para nobreak e estacionária.</h2>
              <p>Confira as principais dúvidas antes de fechar o orçamento para sua empresa, condomínio ou residência.</p>
              <a
                className="text-link"
                href={lpEstacionariaWhatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                data-contact="whatsapp"
                data-location="lp-estacionaria-faq"
              >
                Falar com consultor no WhatsApp <ArrowUpRight size={18} />
              </a>
            </div>
            <FAQ items={lpFaqs} />
          </div>
        </section>

        {/* 6. CTA FINAL DE FECHAMENTO */}
        <section className="closing">
          <div className="container closing-inner">
            <div>
              <p className="eyebrow">MINHA BATERIA SALVADOR • NOBREAK E ESTACIONÁRIA</p>
              <h2>Precisa repor bateria de nobreak ou estacionária hoje?</h2>
              <p>Envie a foto da bateria antiga ou a amperagem desejada no WhatsApp. Passamos o orçamento na hora com entrega em Salvador.</p>
            </div>
            <div className="closing-actions">
              <LpEstacionariaContactButton location="lp-estacionaria-closing">
                Orçar no WhatsApp Agora
              </LpEstacionariaContactButton>
              <a
                href={`tel:+${site.phone}`}
                data-contact="phone"
                data-location="lp-estacionaria-closing"
                aria-label={`Ligar para ${site.phoneDisplay}`}
              >
                <Phone size={18} aria-hidden="true" />
                Ligar: {site.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Minimalista de Alta Conversão */}
      <footer className="lp-footer">
        <div className="container lp-footer-inner">
          <div className="lp-footer-brand">
            <strong>Minha Bateria Salvador</strong>
            <span>Baterias para Nobreak (VRLA/AGM) e Estacionárias (Moura Clean) em Salvador</span>
            <p>Atendimento em Salvador (BA) • Segunda a Sexta das 07:30 às 18:00 • Sábado das 07:30 às 14:00</p>
          </div>
          <div className="lp-footer-bottom">
            <span>© {new Date().getFullYear()} Minha Bateria Salvador. Todos os direitos reservados.</span>
            <a href="/politicas-de-privacidade/">Política de Privacidade</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
