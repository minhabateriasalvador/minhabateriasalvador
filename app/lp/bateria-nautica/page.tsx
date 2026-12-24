import Image from 'next/image';
import Script from 'next/script';
import type { Metadata } from 'next';
import {
  Anchor,
  ArrowDown,
  ArrowUpRight,
  BatteryCharging,
  Check,
  Clock3,
  CreditCard,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Truck,
  Wrench,
  Zap,
} from 'lucide-react';
import { FAQ } from '../../components';
import { LpReviewsCarousel } from '../lp-reviews-carousel';
import { site } from '../../site';

export const metadata: Metadata = {
  title: 'Bateria Náutica Salvador | Moura Boat para Barco e Lancha',
  description:
    'Bateria Náutica Moura Boat em Salvador (105Ah, 150Ah e 220Ah) para barcos, lanchas, veleiros e iates. Entrega rápida nas marinas e em toda Salvador com 12 meses de garantia oficial. Peça no WhatsApp!',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  alternates: { canonical: '/lp/bateria-nautica/' },
};

const lpNauticaWhatsapp = (subject?: string) => {
  const text = subject
    ? `Encontrei vocês no *Google*, gostaria de um orçamento de ${subject}`
    : `Encontrei vocês no *Google*, gostaria de um orçamento de bateria náutica`;
  return `https://api.whatsapp.com/send?phone=${site.phone}&text=${encodeURIComponent(text)}`;
};

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.79 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.14.1-1.84-.12-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.24-5.01-4.44-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.78-.37.2 0 .39.01.56.01.18.01.42-.07.66.5.24.59.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.72-.17 1.4z" />
    </svg>
  );
}

function LpNauticaContactButton({
  children = 'Pedir bateria náutica no WhatsApp',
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
      href={lpNauticaWhatsapp(subject)}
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

const nauticalCategories = [
  {
    name: 'Bateria para Lancha',
    image: 'nautica/cat-lancha.jpg',
    alt: 'Lancha navegando em águas azuis com bateria náutica Moura Boat',
    description:
      'Alta corrente de partida para motores de popa e centro-rabeta, com energia estável para som, GPS, sonar e bombas de porão.',
    capacities: ['105 Ah', '150 Ah', '220 Ah'],
    brands: ['Moura Boat'],
    subject: 'bateria náutica para lancha',
  },
  {
    name: 'Bateria para Barco',
    image: 'nautica/cat-barco.jpg',
    alt: 'Barco de pesca e passeio atracado em píer com bateria náutica em Salvador',
    description:
      'Ideal para barcos de passeio, pesca esportiva e embarcações de apoio, com resistência reforçada contra vibrações e maresia.',
    capacities: ['105 Ah', '150 Ah'],
    brands: ['Moura Boat'],
    subject: 'bateria náutica para barco',
  },
  {
    name: 'Veleiro e Iate',
    image: 'nautica/cat-veleiro-iate.jpg',
    alt: 'Iate e veleiro atracados em marina ensolarada em Salvador',
    description:
      'Bancos de serviço de longa autonomia para geladeira, piloto automático, iluminação, rádio VHF e eletrônicos de bordo.',
    capacities: ['150 Ah', '220 Ah'],
    brands: ['Moura Boat'],
    subject: 'bateria náutica para veleiro ou iate',
  },
  {
    name: 'Banco de Serviço e Partida',
    image: 'nautica/cat-banco-servico.jpg',
    alt: 'Painel elétrico náutico com GPS, sonar e instrumentos alimentados por bateria Dual Purpose',
    description:
      'Tecnologia Dual Purpose (dupla função): combina arranque forte no motor e ciclagem profunda para alimentação contínua a bordo.',
    capacities: ['105 Ah', '150 Ah', '220 Ah'],
    brands: ['Moura Boat'],
    subject: 'banco de baterias náuticas Dual Purpose',
  },
];

const nauticalProducts = [
  {
    name: 'Moura Boat 105Ah (12MB105)',
    image: 'moura-nautica-transparent-v2.webp',
    tag: 'LANCHAS E BARCOS',
    text: 'Dupla função (partida e serviço) para lanchas até 28 pés, barcos de pesca e equipamentos de bordo.',
    subject: 'Bateria Náutica Moura Boat 105Ah (12MB105)',
  },
  {
    name: 'Moura Boat 150Ah (12MB150)',
    image: 'produtos/moura-nautica-150ah.jpg',
    tag: 'CABINADAS E VELEIROS',
    text: 'Alta reserva de capacidade para lanchas cabinadas, veleiros, som marítimo e bancos de serviço.',
    subject: 'Bateria Náutica Moura Boat 150Ah (12MB150)',
  },
  {
    name: 'Moura Boat 220Ah (12MB220)',
    image: 'produtos/moura-nautica-220ah.jpg',
    tag: 'GRANDE PORTE E IATES',
    text: 'Máxima autonomia para embarcações maiores, bancos de serviço intensivo, geladeira e inversores.',
    subject: 'Bateria Náutica Moura Boat 220Ah (12MB220)',
  },
  {
    name: 'Banco Náutico (12V / 24V)',
    image: 'moura-nautica-transparent-v2.webp',
    tag: 'PARTIDA + SERVIÇO',
    text: 'Montagem em série ou paralelo com baterias do mesmo lote para máximo rendimento e vida útil.',
    subject: 'Banco de Baterias Náuticas Moura Boat',
  },
];

export default function LandingPageBateriaNautica() {
  const lpFaqs = [
    {
      question: 'Qual a diferença entre bateria náutica Moura Boat e bateria comum de carro?',
      answer:
        'A bateria náutica Moura Boat tem tecnologia Dual Purpose (dupla função): entrega alta corrente de partida para o motor da embarcação e suporta descargas mais profundas para alimentar GPS, sonar, rádio VHF, bombas de porão, som e iluminação — além de contar com proteção reforçada contra vibrações das ondas e maresia.',
    },
    {
      question: 'Vocês entregam bateria para barco e lancha nas marinas de Salvador?',
      answer:
        'Sim! Fazemos entrega rápida em toda Salvador e nas principais marinas da Baía de Todos-os-Santos (Bahia Marina, Salvador Marina, Ribeira, Aratu, Caboto e região), além de retirada imediata em nossa loja no STIEP.',
    },
    {
      question: 'Qual amperagem devo escolher: 105Ah, 150Ah ou 220Ah?',
      answer:
        'Depende do motor da lancha/barco e do consumo dos equipamentos a bordo. Informe pelo WhatsApp o tamanho da embarcação, o motor ou uma foto da bateria atual que nossa equipe indica o modelo Moura Boat exato.',
    },
    {
      question: 'A bateria náutica Moura Boat tem garantia de fábrica?',
      answer:
        'Sim! Todos os modelos da linha Moura Boat (105Ah, 150Ah e 220Ah) são 100% novos, lacrados e acompanham nota fiscal e 12 meses de garantia oficial de fábrica Moura.',
    },
    {
      question: 'Quais são as formas de pagamento e vocês aceitam a bateria usada na troca?',
      answer:
        'Sim, aceitamos a bateria usada (casco) à base de troca com desconto imediato no valor. O pagamento pode ser feito no Pix ou Cartão de Crédito parcelado sem juros diretamente na entrega.',
    },
  ];

  return (
    <div className="landing-page">
      {/* Google Tag Manager exclusivo da Landing Page (Google Ads) */}
      <Script
        id="gtm-lp-nautica"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
window.dataLayer = window.dataLayer || [];
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
var host = (w.location.hostname === 'lp.minhabateria.com.br') ? '/metrik' : 'https://www.googletagmanager.com';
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
            <Image src="/images/logo.webp" width={180} height={88} priority alt="Minha Bateria Salvador" />
            <div className="lp-status-badge">
              <span className="lp-status-dot" />
              <span>Linha Náutica • Pronta Entrega</span>
            </div>
          </div>
          <div className="lp-header-actions">
            <LpNauticaContactButton location="lp-nautica-header" className="lp-header-cta">
              Orçamento no WhatsApp
            </LpNauticaContactButton>
          </div>
        </div>
      </header>

      <main id="conteudo">
        {/* HERO SECTION DE ALTA CONVERSÃO - BATERIA NÁUTICA */}
        <section className="hero lp-hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <Anchor size={14} aria-hidden="true" /> BATERIA NÁUTICA SALVADOR • MOURA BOAT
              </p>
              <h1 className="lp-hero-title">
                Bateria Náutica para<br />
                <span className="lp-yellow">Barco e Lancha</span><br className="desktop-break" />{' '}
                com <span className="lp-yellow">entrega rápida</span><br className="desktop-break" />{' '}
                em Salvador.
              </h1>
              <p className="hero-description">
                Linha oficial <strong>Moura Boat (105Ah, 150Ah e 220Ah)</strong> com dupla função (partida e serviço) para lanchas, barcos, veleiros e iates. Entregamos nas marinas de Salvador ou para retirada imediata.
              </p>
              <div className="hero-actions">
                <LpNauticaContactButton location="lp-nautica-hero" className="lp-hero-btn">
                  Pedir orçamento no WhatsApp
                </LpNauticaContactButton>
              </div>
              <p className="hero-note">
                <Check size={16} aria-hidden="true" />
                <span>
                  <strong>Nota {site.ratingValue} no Google</strong> ({site.reviewsCount}+ avaliações reais) • Garantia oficial Moura Boat
                </span>
              </p>
            </div>

            <div className="hero-visual">
              <Image
                className="hero-image"
                src="/images/nautica/hero-bateria-nautica-onda-turquesa.webp"
                width={550}
                height={529}
                sizes="(max-width: 760px) 95vw, 52vw"
                priority
                alt="Bateria Náutica Moura Boat 12MB105 em Salvador para lanchas, barcos e embarcações"
              />
              <div className="hero-service">
                <span className="icon-box"><Anchor size={24} /></span>
                <div>
                  <strong>Estoque Moura Boat em Salvador</strong>
                  <span>105Ah, 150Ah e 220Ah a pronta-entrega</span>
                </div>
                <ArrowUpRight size={22} />
              </div>
            </div>
          </div>

          <div className="container hero-bottom">
            <span>
              MOURA BOAT 105Ah <i>•</i> 150Ah <i>•</i> 220Ah <i>•</i> DUAL PURPOSE (PARTIDA + SERVIÇO)
            </span>
            <a href="#catalogo">Ver aplicações náuticas <ArrowDown size={16} /></a>
          </div>
        </section>

        {/* 4 BENEFÍCIOS ESSENCIAIS PARA DECISÃO RÁPIDA */}
        <section className="benefits" aria-label="Vantagens da bateria náutica Moura Boat">
          <div className="container benefits-grid">
            {[
              { icon: Truck, title: 'Entrega rápida em Salvador', text: 'Levamos até sua marina, píer ou endereço' },
              { icon: BatteryCharging, title: 'Dupla função (Dual Purpose)', text: 'Partida forte no motor + energia para serviço' },
              { icon: ShieldCheck, title: 'Garantia oficial 12 meses', text: 'Certificado Moura Boat lacrado com nota fiscal' },
              { icon: CreditCard, title: 'Pagamento facilitado', text: 'Desconto à base de troca, Pix ou até 10x' },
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

        {/* CATÁLOGO DE APLICAÇÕES NÁUTICAS */}
        <section id="catalogo" className="catalog section">
          <div className="container">
            <div className="section-heading centered">
              <p className="eyebrow">APLICAÇÕES NÁUTICAS</p>
              <h2>Qual é a sua embarcação?<br className="mobile-break" /> Temos a bateria náutica certa a pronta-entrega.</h2>
              <p>Atendemos barcos, lanchas, veleiros, iates e bancos de serviço com a linha Moura Boat projetada para maresia e vibração.</p>
            </div>

            <div className="catalog-grid">
              {nauticalCategories.map((category, i) => (
                <article className="catalog-card" key={category.name}>
                  <div className="catalog-media">
                    <Image
                      src={`/images/${category.image}`}
                      alt={category.alt}
                      width={296}
                      height={222}
                      sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 24vw"
                    />
                    <span className="card-number">0{i + 1}</span>
                  </div>
                  <div className="catalog-copy">
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                    <div className="capacity-group">
                      <span className="label">AMPERAGENS DISPONÍVEIS</span>
                      <div className="chips">
                        {category.capacities.map((cap) => (
                          <span key={cap}>{cap}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="label">LINHA OFICIAL</span>
                      <div className="brand-chips">
                        {category.brands.map((brand) => (
                          <span key={brand}>{brand}</span>
                        ))}
                      </div>
                    </div>
                    <a
                      className="card-link"
                      href={lpNauticaWhatsapp(category.subject)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-contact="whatsapp"
                      data-location={`lp-nautica-catalog-${i}`}
                      aria-label={`Solicitar orçamento de ${category.name.toLowerCase()} no WhatsApp`}
                    >
                      Solicitar Orçamento <ArrowUpRight size={18} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="catalog-action">
              <LpNauticaContactButton location="lp-nautica-catalog-bottom">
                Consultar preço no WhatsApp
              </LpNauticaContactButton>
              <p>Envie o modelo do barco/lancha ou uma foto da bateria atual para confirmarmos a amperagem ideal.</p>
            </div>

            <div className="other-batteries">
              <div>
                <Anchor size={23} aria-hidden="true" />
                <p>
                  <strong>Precisa trocar o banco completo (2 ou mais baterias)?</strong>
                  <span>Separamos unidades Moura Boat do mesmo lote de fabricação com condição especial à base de troca.</span>
                </p>
              </div>
              <a
                href={lpNauticaWhatsapp('banco completo de baterias náuticas Moura Boat')}
                target="_blank"
                rel="noopener noreferrer"
                data-contact="whatsapp"
                data-location="lp-nautica-banco-completo"
              >
                Cotar banco de baterias <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* PASSO A PASSO: SIMPLES E SEM ATRITO */}
        <section id="como-funciona" className="how section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow blue">COMO FUNCIONA O ATENDIMENTO</p>
                <h2>Em 3 passos rápidos sua embarcação<br className="desktop-break" /> está pronta para navegar.</h2>
              </div>
              <p>Atendimento especializado para proprietários, marinheiros e mecânicos náuticos em Salvador:</p>
            </div>

            <div className="steps">
              {[
                {
                  icon: MessageCircle,
                  title: '1. Chame no WhatsApp',
                  text: 'Informe a amperagem (105Ah, 150Ah ou 220Ah) ou mande uma foto da bateria atual do seu barco ou lancha.',
                },
                {
                  icon: Truck,
                  title: '2. Entrega na marina ou retirada',
                  text: 'Levamos a Moura Boat lacrada até sua marina/local em Salvador ou deixamos separada para retirada imediata.',
                },
                {
                  icon: Wrench,
                  title: '3. Garantia oficial e pagamento',
                  text: 'Entregamos com nota fiscal, 12 meses de garantia Moura e desconto imediato na devolução da bateria usada.',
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
              <Clock3 size={16} aria-hidden="true" /> Estoque real em Salvador para você não perder o dia de navegação.
            </p>
          </div>
        </section>

        {/* MODELOS MOURA BOAT COM CTA DIRETO */}
        <section id="moura" className="moura section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow blue">LINHA MOURA BOAT SALVADOR</p>
                <h2>Baterias Náuticas Moura Boat com 12 meses de garantia oficial.</h2>
              </div>
              <p>Projetadas para resistir à corrosão marinha, balanço das ondas e alta demanda elétrica a bordo.</p>
            </div>

            <div className="product-grid">
              {nauticalProducts.map((product) => (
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
                    href={lpNauticaWhatsapp(product.subject)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-contact="whatsapp"
                    data-location="lp-nautica-moura"
                  >
                    Consultar preço no WhatsApp <ArrowUpRight size={18} />
                  </a>
                </article>
              ))}
            </div>

            <div className="lp-moura-cta-box">
              <div>
                <strong>Em dúvida entre Moura Boat 105Ah, 150Ah ou 220Ah?</strong>
                <p>Nossa equipe ajuda a dimensionar partida e serviço conforme o motor e os equipamentos do seu barco ou lancha.</p>
              </div>
              <LpNauticaContactButton location="lp-nautica-moura-box">Falar com especialista</LpNauticaContactButton>
            </div>
          </div>
        </section>

        {/* DEPOIMENTOS EM CARROSSEL RESPONSIVO */}
        <section className="section" style={{ background: '#fff', borderTop: '1px solid var(--line)' }}>
          <div className="container">
            <LpReviewsCarousel />
          </div>
        </section>

        {/* COBERTURA NÁUTICA EM SALVADOR E MARINAS */}
        <section className="local section lp-coverage-section">
          <div className="container">
            <div className="lp-coverage-content">
              <p className="eyebrow"><MapPin size={16} /> SALVADOR E MARINAS DA BAÍA DE TODOS-OS-SANTOS</p>
              <h2>Entrega ágil para sua lancha ou barco não ficar parado no píer.</h2>
              <p className="lp-coverage-lead">
                Atendemos proprietários, marinheiros e oficinas náuticas com entrega rápida nas principais marinas de Salvador — como Bahia Marina, Salvador Marina, Ribeira, Aratu e Caboto — além de retirada facilitada na nossa loja física.
              </p>
              <div className="lp-coverage-highlights">
                <div>
                  <Zap size={22} />
                  <strong>Pronta Entrega Real</strong>
                  <span>Modelos 105Ah, 150Ah e 220Ah disponíveis em estoque em Salvador.</span>
                </div>
                <div>
                  <ShieldCheck size={22} />
                  <strong>Proteção Contra Maresia</strong>
                  <span>Grade reforçada e vedação Moura Boat próprias para ambiente marinho.</span>
                </div>
                <div>
                  <CreditCard size={22} />
                  <strong>Pague na Entrega</strong>
                  <span>Pix, cartão parcelado sem juros e desconto na troca da bateria usada.</span>
                </div>
              </div>

              <div style={{ marginTop: '36px' }}>
                <LpNauticaContactButton location="lp-nautica-coverage">
                  Solicitar Bateria Náutica!
                </LpNauticaContactButton>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ OBJETIVO NÁUTICO */}
        <section className="faq section">
          <div className="container faq-grid">
            <div className="section-heading">
              <p className="eyebrow blue">TIRE SUAS DÚVIDAS</p>
              <h2>Perguntas frequentes sobre bateria náutica.</h2>
              <p>Confira as dúvidas mais comuns antes de pedir sua Moura Boat para barco ou lancha.</p>
              <a
                className="text-link"
                href={lpNauticaWhatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                data-contact="whatsapp"
                data-location="lp-nautica-faq"
              >
                Falar com a equipe no WhatsApp <ArrowUpRight size={18} />
              </a>
            </div>
            <FAQ items={lpFaqs} />
          </div>
        </section>

        {/* CTA FINAL DE FECHAMENTO */}
        <section className="closing">
          <div className="container closing-inner">
            <div>
              <p className="eyebrow">MINHA BATERIA SALVADOR • LINHA NÁUTICA</p>
              <h2>Sua lancha ou barco pronto para navegar hoje.</h2>
              <p>Envie a amperagem desejada ou o modelo da embarcação. Passamos o valor à base de troca na hora.</p>
            </div>
            <div className="closing-actions">
              <LpNauticaContactButton location="lp-nautica-closing">
                Solicitar Orçamento!
              </LpNauticaContactButton>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Minimalista de Alta Conversão */}
      <footer className="lp-footer">
        <div className="container lp-footer-inner">
          <div className="lp-footer-brand">
            <strong>Minha Bateria Salvador</strong>
            <span>Bateria Náutica Moura Boat com entrega rápida em Salvador e marinas</span>
            <p>Atendimento de Segunda a Sexta das 07:30 às 18:00 • Sábado das 07:30 às 14:00</p>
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
