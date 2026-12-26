import Image from 'next/image';
import Script from 'next/script';
import type { Metadata } from 'next';
import {
  ArrowDown,
  ArrowUpRight,
  BatteryCharging,
  Check,
  Clock3,
  CreditCard,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
  Wrench,
  Zap,
} from 'lucide-react';
import { FAQ, WhatsAppIcon } from '../../components';
import { LpReviewsCarousel } from '../lp-reviews-carousel';
import { site } from '../../site';

export const metadata: Metadata = {
  title: 'Bateria Moura em Salvador | Entrega e Instalação Grátis em até 50 min',
  description:
    'Bateria Moura em Salvador com entrega e instalação em 50 minutos e troca de bateria em domicílio. Moura 60Ah (60 Amperes), 48Ah, 70Ah, 75Ah e Start-Stop (EFB e AGM) em até 10x sem juros.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  alternates: { canonical: '/lp/bateria-moura/' },
};

// URL padrão para conversão no Google Ads via GTM (api.whatsapp.com) e atribuição offline (zero-width após a primeira vírgula)
const lpMouraWhatsapp = (subject?: string) => {
  const text = subject
    ? `Encontrei vocês no *Google*, gostaria de um orçamento de ${subject}`
    : `Encontrei vocês no *Google*, gostaria de um orçamento de Bateria Moura em Salvador`;
  return `https://api.whatsapp.com/send?phone=${site.phone}&text=${encodeURIComponent(text)}`;
};

function LpMouraContactButton({
  children = 'Consultar Preço no WhatsApp',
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
      href={lpMouraWhatsapp(subject)}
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

const mouraLines = [
  {
    name: 'Bateria Moura 60Ah (60 Amperes)',
    image: 'bateria-carro.webp',
    alt: 'Bateria Moura 60Ah (60 Amperes) M60GD e M60AD para carros populares e sedans em Salvador',
    description:
      'A Bateria de carro Moura mais vendida do Brasil. Ideal para carros populares e sedans como Onix, HB20, Gol, Polo, Corolla, Civic, Argo e Fox.',
    capacities: ['60 Ah', 'M60GD', 'M60AD'],
    brands: ['Moura Convencional', '24m Garantia'],
    subject: 'Bateria Moura 60Ah (60 Amperes)',
    ctaLabel: 'Consultar 60Ah no WhatsApp',
  },
  {
    name: 'Bateria Moura 48Ah / 50Ah',
    image: 'bateria-moura-48-50ah.webp',
    alt: 'Fiat Mobi branco com Bateria Moura 48Ah e 50Ah para veículos compactos em Salvador',
    description:
      'Aplicação exata para veículos compactos e modelos específicos como Mobi, Kwid, Ka, Uno, Up, C3 e 208 com encaixe original de fábrica.',
    capacities: ['48 Ah', '50 Ah', 'M48FD', 'M50ED'],
    brands: ['Moura Convencional', '24m Garantia'],
    subject: 'Bateria Moura 48Ah ou 50Ah',
    ctaLabel: 'Consultar 48Ah / 50Ah no WhatsApp',
  },
  {
    name: 'Bateria Moura 70Ah / 75Ah',
    image: 'bateria-moura-70-75ah.webp',
    alt: 'SUV branco com Bateria Moura 70Ah e 75Ah para SUVs, caminhonetes e veículos com alta demanda elétrica em Salvador',
    description:
      'Maior reserva de carga e corrente de partida para SUVs, caminhonetes e veículos com mais eletrônica embarcada (Toro, Hilux, S10, Ranger e Duster).',
    capacities: ['70 Ah', '75 Ah', 'M70KD', 'M75LD'],
    brands: ['Moura Convencional', '24m Garantia'],
    subject: 'Bateria Moura 70Ah ou 75Ah',
    ctaLabel: 'Consultar 70Ah / 75Ah no WhatsApp',
  },
  {
    name: 'Bateria Moura Start-Stop (EFB e AGM)',
    image: 'bateria-start-stop.webp',
    alt: 'Bateria Moura Start-Stop EFB e AGM para SUVs e carros modernos em Salvador',
    description:
      'Tecnologia reforçada para veículos modernos com sistema Start-Stop (Compass, Renegade, T-Cross, Tracker, Nivus, Pulse, BMW e Audi).',
    capacities: ['60 Ah', '70 Ah', '72 Ah', '80 Ah', '92 Ah'],
    brands: ['Moura EFB', 'Moura AGM'],
    subject: 'Bateria Moura Start-Stop (EFB ou AGM)',
    ctaLabel: 'Consultar Start-Stop no WhatsApp',
  },
];

const mouraProducts = [
  {
    name: 'Moura 60Ah Convencional',
    image: 'moura-convencional.webp',
    tag: '60 AMPERES • M60GD / M60AD',
    text: 'A Bateria Moura 60 Amperes líder de mercado para carros de passeio e sedans, com até 24 meses de garantia nacional.',
    subject: 'Bateria Moura 60Ah Convencional (M60GD / M60AD)',
  },
  {
    name: 'Moura 48Ah, 50Ah e 75Ah',
    image: 'moura-transparent.webp',
    tag: 'COMPACTOS, SUVs E PICKUPS',
    text: 'Linha completa de Bateria de carro Moura com liga de chumbo-prata resistente ao calor de Salvador e alta durabilidade.',
    subject: 'Bateria Moura Convencional (48Ah, 50Ah, 70Ah ou 75Ah)',
  },
  {
    name: 'Moura EFB Start-Stop',
    image: 'moura-efb.webp',
    tag: 'START-STOP • 60Ah / 72Ah',
    text: 'Desenvolvida para veículos com sistema Start-Stop de fábrica (Nivus, T-Cross, Renegade, Compass, Tracker e Toro).',
    subject: 'Bateria Moura EFB Start-Stop',
  },
  {
    name: 'Moura AGM Start-Stop',
    image: 'moura-agm.webp',
    tag: 'START-STOP PREMIUM • 70Ah A 92Ah',
    text: 'Máxima performance elétrica e absorção para SUVs premium, sedans importados e veículos com frenagem regenerativa.',
    subject: 'Bateria Moura AGM Start-Stop',
  },
];

export default function LandingPageBateriaMoura() {
  const lpFaqs = [
    {
      question: 'Qual bateria Moura serve no meu carro?',
      answer:
        'Cada veículo exige uma amperagem, polaridade e tecnologia específicas (Convencional, EFB ou AGM). Basta informar o modelo e o ano do carro no WhatsApp que consultamos a tabela oficial de montadoras Moura na hora para você não errar.',
    },
    {
      question: 'A instalação e entrega em Salvador são realmente gratuitas?',
      answer:
        'Sim! A entrega e instalação em 50 minutos (troca de bateria em domicílio Salvador — casa, trabalho ou rua) é 100% gratuita. Você paga apenas o valor combinado da bateria Moura.',
    },
    {
      question: 'Vocês testam antes de trocar para ter certeza de que é a bateria?',
      answer:
        'Sim! Antes de instalar a nova bateria, nosso técnico realiza o teste elétrico gratuito da bateria antiga e do alternador no local. Você só realiza a troca se a bateria estiver realmente esgotada.',
    },
    {
      question: 'Posso parcelar na entrega? Como funciona o desconto à base de troca?',
      answer:
        'Sim! O pagamento é feito diretamente ao técnico somente após a bateria Moura instalada e testada. Aceitamos Pix ou Cartão de Crédito em até 10x sem juros, com desconto imediato à base de troca devolvendo a bateria usada.',
    },
    {
      question: 'Qual o horário de atendimento da Minha Bateria Salvador?',
      answer:
        'Atendemos em Salvador de Segunda a Sexta das 07:30 às 18:00 e aos Sábados das 07:30 às 14:00, com técnicos em trânsito prontos para entrega rápida.',
    },
  ];

  return (
    <div className="landing-page">
      {/* Google Tag Manager exclusivo da Landing Page (Google Ads + Cloudflare Gateway) */}
      <Script
        id="gtm-lp-moura"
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
              <span>Entrega Grátis em até 50 min • Salvador</span>
            </div>
          </div>
          <div className="lp-header-actions">
            <a
              className="lp-header-phone"
              href={`tel:+${site.phone}`}
              data-contact="phone"
              data-location="lp-moura-header"
              aria-label={`Ligar para ${site.phoneDisplay}`}
            >
              <Phone size={17} aria-hidden="true" />
              <span>{site.phoneDisplay}</span>
            </a>
            <LpMouraContactButton location="lp-moura-header" className="lp-header-cta">
              Consultar no WhatsApp
            </LpMouraContactButton>
          </div>
        </div>
      </header>

      <main id="conteudo">
        {/* HERO SECTION DE ALTA CONVERSÃO - BATERIA MOURA SALVADOR */}
        <section className="hero lp-hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                ENTREGA E INSTALAÇÃO GRÁTIS EM ATÉ 50 MIN EM SALVADOR
              </p>
              <h1 className="lp-hero-title">
                Bateria Moura Original em Salvador —{' '}
                <span className="lp-yellow">Levamos e Instalamos</span> Onde Você Estiver.
              </h1>
              <p className="hero-description">
                Seu carro não liga? Chame no WhatsApp, informe o modelo do veículo e receba sua{' '}
                <strong>Bateria Moura 60Ah</strong>, 70Ah ou <strong>Bateria Moura Start-Stop (EFB e AGM)</strong> com{' '}
                <strong>troca de bateria em domicílio Salvador</strong>, garantia oficial e até 10x sem juros.
              </p>
              <div className="hero-actions">
                <LpMouraContactButton location="lp-moura-hero" className="lp-hero-btn">
                  Consultar Preço no WhatsApp
                </LpMouraContactButton>
                <a
                  className="phone-link"
                  href={`tel:+${site.phone}`}
                  data-contact="phone"
                  data-location="lp-moura-hero"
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
                  <strong>Garantia Oficial Moura</strong> • Desconto à Base de Troca • Pagamento na Entrega • Nota {site.ratingValue} no Google ({site.reviewsCount}+ avaliações)
                </span>
              </p>
            </div>

            <div className="hero-visual">
              <Image
                className="hero-image"
                src="/images/bateria-moura-salvador-herov2.webp"
                width={547}
                height={407}
                sizes="(max-width: 760px) 95vw, 52vw"
                priority
                fetchPriority="high"
                alt="Bateria Moura em Salvador com entrega e instalação em 50 minutos"
              />
              <div className="hero-service">
                <span className="icon-box"><ShieldCheck size={24} /></span>
                <div>
                  <strong>Bateria Moura Original Lacrada</strong>
                  <span>Entrega e instalação em até 50 min em Salvador</span>
                </div>
                <ArrowUpRight size={22} />
              </div>
            </div>
          </div>

          <div className="container hero-bottom">
            <span>
              MOURA 60Ah (60 AMPERES) <i>•</i> 48Ah / 50Ah <i>•</i> 70Ah / 75Ah <i>•</i> START-STOP EFB & AGM
            </span>
            <a href="#catalogo">Ver amperagens Moura <ArrowDown size={16} /></a>
          </div>
        </section>

        {/* 4 BENEFÍCIOS ESSENCIAIS PARA DECISÃO RÁPIDA */}
        <section className="benefits" aria-label="Diferenciais Minha Bateria Salvador">
          <div className="container benefits-grid">
            {[
              {
                icon: Truck,
                title: 'Entrega e instalação em 50 minutos',
                text: 'Troca de bateria em domicílio Salvador grátis',
              },
              {
                icon: BatteryCharging,
                title: 'Teste elétrico gratuito no local',
                text: 'Testamos a bateria antiga e o alternador antes da troca',
              },
              {
                icon: ShieldCheck,
                title: 'Garantia oficial Moura até 24m',
                text: 'Baterias 100% novas e lacradas com certificado Moura',
              },
              {
                icon: CreditCard,
                title: 'Pagamento só após instalado',
                text: 'Desconto à base de troca, Pix ou até 10x sem juros',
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

        {/* PRINCIPAIS LINHAS E AMPERAGENS MOURA */}
        <section id="catalogo" className="catalog section">
          <div className="container">
            <div className="section-heading centered">
              <p className="eyebrow">LINHAS E AMPERAGENS MOURA EM SALVADOR</p>
              <h2>Qual é o seu carro?<br className="mobile-break" /> Temos a Bateria Moura certa a pronta-entrega.</h2>
              <p>
                Trabalhamos com toda a linha de <strong>Bateria de carro Moura</strong> — da <strong>Bateria Moura 60 Amperes</strong> até modelos <strong>Start-Stop (EFB e AGM)</strong> — com certificado oficial de fábrica.
              </p>
            </div>

            <div className="catalog-grid">
              {mouraLines.map((line, i) => (
                <article className="catalog-card" key={line.name}>
                  <div className="catalog-media">
                    <Image
                      src={`/images/${line.image}`}
                      alt={line.alt}
                      width={296}
                      height={222}
                      sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 24vw"
                    />
                    <span className="card-number">0{i + 1}</span>
                  </div>
                  <div className="catalog-copy">
                    <h3>{line.name}</h3>
                    <p>{line.description}</p>
                    <div className="capacity-group">
                      <span className="label">MODELOS E AMPERAGENS</span>
                      <div className="chips">
                        {line.capacities.map((cap) => (
                          <a
                            key={cap}
                            href={lpMouraWhatsapp(
                              line.name.includes('Start-Stop')
                                ? `Bateria Moura Start-Stop ${cap}`
                                : `Bateria Moura ${cap}`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-contact="whatsapp"
                            data-location={`lp-moura-chip-${i}`}
                            aria-label={`Consultar preço de Bateria Moura ${cap} no WhatsApp`}
                          >
                            {cap}
                          </a>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="label">LINHA OFICIAL</span>
                      <div className="brand-chips">
                        {line.brands.map((brand) => (
                          <span key={brand}>{brand}</span>
                        ))}
                      </div>
                    </div>
                    <a
                      className="card-link"
                      href={lpMouraWhatsapp(line.subject)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-contact="whatsapp"
                      data-location={`lp-moura-catalog-${i}`}
                      aria-label={`${line.ctaLabel} - ${line.name}`}
                    >
                      {line.ctaLabel} <ArrowUpRight size={18} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="catalog-action">
              <LpMouraContactButton location="lp-moura-catalog-bottom">
                Consultar Preço da Moura no WhatsApp
              </LpMouraContactButton>
              <p>Envie o modelo e ano do veículo para confirmarmos a amperagem Moura exata na tabela de fábrica.</p>
            </div>

            <div className="other-batteries">
              <div>
                <BatteryCharging size={23} aria-hidden="true" />
                <p>
                  <strong>Precisa de Moura para caminhão, van ou embarcação (Moura Boat)?</strong>
                  <span>Também temos linha Moura Pesada (100Ah a 220Ah) e Moura Náutica a pronta-entrega em Salvador.</span>
                </p>
              </div>
              <a
                href={lpMouraWhatsapp('Bateria Moura Pesada ou Náutica')}
                target="_blank"
                rel="noopener noreferrer"
                data-contact="whatsapp"
                data-location="lp-moura-other"
              >
                Cotar no WhatsApp <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA EM 3 PASSOS SIMPLES */}
        <section id="como-funciona" className="how section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow blue">COMO FUNCIONA A TROCA EM DOMICÍLIO</p>
                <h2>Em 3 passos simples sua Bateria Moura<br className="desktop-break" /> está instalada no carro.</h2>
              </div>
              <p>Atendimento ágil em casa, no trabalho ou na rua. Veja como pedir sua Bateria Moura em Salvador sem burocracia:</p>
            </div>

            <div className="steps">
              {[
                {
                  icon: MessageCircle,
                  title: '1. Informe o carro no WhatsApp',
                  text: 'Diga o modelo e o ano do veículo. Conferimos na tabela oficial Moura se o seu carro usa 48Ah, 60Ah, 70Ah ou Start-Stop.',
                },
                {
                  icon: CreditCard,
                  title: '2. Orçamento com desconto na troca',
                  text: 'Passamos o valor transparente na hora já com o desconto à base de troca da bateria usada e opções em até 10x sem juros.',
                },
                {
                  icon: Wrench,
                  title: '3. Entrega e instalação em até 50 min',
                  text: 'Nosso técnico vai até você em Salvador, testa o alternador e instala grátis. Você só paga depois de tudo funcionando!',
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
              <Clock3 size={16} aria-hidden="true" /> Troca técnica com preservação da memória eletrônica para veículos convencionais e Start-Stop.
            </p>
          </div>
        </section>

        {/* VITRINE DE PRODUTOS MOURA */}
        <section id="moura" className="moura section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow blue">BATERIA MOURA EM SALVADOR</p>
                <h2>Linha completa Moura 100% nova e lacrada com até 24 meses de garantia.</h2>
              </div>
              <p>Escolha a tecnologia original recomendada pela montadora do seu carro com entrega e instalação gratuitas.</p>
            </div>

            <div className="product-grid">
              {mouraProducts.map((product) => (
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
                    href={lpMouraWhatsapp(product.subject)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-contact="whatsapp"
                    data-location="lp-moura-products"
                  >
                    Consultar preço no WhatsApp <ArrowUpRight size={18} />
                  </a>
                </article>
              ))}
            </div>

            <div className="lp-moura-cta-box">
              <div>
                <strong>Não sabe qual Bateria Moura 60Ah, 70Ah ou Start-Stop serve no seu carro?</strong>
                <p>Nossa equipe confere a tabela oficial da fábrica Moura e indica a especificação exata sem compromisso.</p>
              </div>
              <LpMouraContactButton location="lp-moura-box">Falar com especialista</LpMouraContactButton>
            </div>
          </div>
        </section>

        {/* PROVA SOCIAL: CARROSSEL DE AVALIAÇÕES REAIS DE SALVADOR */}
        <section className="section" style={{ background: '#fff', borderTop: '1px solid var(--line)' }}>
          <div className="container">
            <LpReviewsCarousel />
          </div>
        </section>

        {/* DIFERENCIAIS E COBERTURA EM SALVADOR */}
        <section className="local section lp-coverage-section">
          <div className="container">
            <div className="lp-coverage-content">
              <p className="eyebrow"><MapPin size={16} /> TROCA DE BATERIA EM DOMICÍLIO SALVADOR</p>
              <h2>Atendimento rápido em toda Salvador com técnicos prontos para sair.</h2>
              <p className="lp-coverage-lead">
                Seja em casa, na garagem do condomínio, no trabalho ou parado na rua: levamos sua <strong>Bateria Moura em Salvador</strong> com entrega e instalação em até 50 minutos, teste completo do alternador e zero taxa de deslocamento.
              </p>
              <div className="lp-coverage-highlights">
                <div>
                  <Zap size={22} />
                  <strong>Teste do Alternador Grátis</strong>
                  <span>Verificamos o sistema elétrico antes da troca para garantir o diagnóstico certo.</span>
                </div>
                <div>
                  <ShieldCheck size={22} />
                  <strong>Moura 100% Nova e Lacrada</strong>
                  <span>Certificado oficial Moura com garantia válida em toda a rede autorizada do Brasil.</span>
                </div>
                <div>
                  <CreditCard size={22} />
                  <strong>Pague na Entrega em até 10x</strong>
                  <span>Leve a maquininha até seu carro: Pix, cartão sem juros e desconto na bateria usada.</span>
                </div>
              </div>

              <div style={{ marginTop: '36px' }}>
                <LpMouraContactButton location="lp-moura-coverage">
                  Pedir Bateria Moura Agora
                </LpMouraContactButton>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ ESPECÍFICO DE BATERIA MOURA */}
        <section className="faq section">
          <div className="container faq-grid">
            <div className="section-heading">
              <p className="eyebrow blue">TIRE SUAS DÚVIDAS</p>
              <h2>Perguntas frequentes sobre Bateria Moura em Salvador.</h2>
              <p>Esclareça as principais dúvidas sobre garantia Moura, teste elétrico e pagamento antes de pedir.</p>
              <a
                className="text-link"
                href={lpMouraWhatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                data-contact="whatsapp"
                data-location="lp-moura-faq"
              >
                Tirar dúvida no WhatsApp <ArrowUpRight size={18} />
              </a>
            </div>
            <FAQ items={lpFaqs} />
          </div>
        </section>

        {/* CTA FINAL DE FECHAMENTO */}
        <section className="closing">
          <div className="container closing-inner">
            <div>
              <p className="eyebrow">MINHA BATERIA SALVADOR • BATERIA MOURA ORIGINAL</p>
              <h2>Precisa de Bateria Moura agora em Salvador?</h2>
              <p>Chame no WhatsApp ou ligue. Levamos sua Bateria Moura 60Ah, 70Ah ou Start-Stop em até 50 minutos com instalação gratuita.</p>
            </div>
            <div className="closing-actions">
              <LpMouraContactButton location="lp-moura-closing">
                Consultar Preço no WhatsApp
              </LpMouraContactButton>
              <a
                href={`tel:+${site.phone}`}
                data-contact="phone"
                data-location="lp-moura-closing"
                aria-label={`Ligar para ${site.phoneDisplay}`}
              >
                <Phone size={18} aria-hidden="true" />
                Ligar: {site.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Minimalista de Alta Conversão (Sem links de fuga) */}
      <footer className="lp-footer">
        <div className="container lp-footer-inner">
          <div className="lp-footer-brand">
            <strong>Minha Bateria Salvador</strong>
            <span>Bateria Moura em Salvador • Entrega e instalação grátis em domicílio</span>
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
