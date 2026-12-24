import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  ArrowUpRight,
  BatteryCharging,
  CheckCircle2,
  Clock3,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import { Breadcrumbs, ContactButton, FAQ, NeighborhoodGrid, ReviewsSection, UrgentCta } from '../../components';
import { site, social } from '../../site';
import { bairrosPages, getBairroBySlug } from '../bairros-data';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return bairrosPages.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const bairro = getBairroBySlug(slug);
  if (!bairro) return {};

  return {
    title: bairro.title,
    description: bairro.description,
    alternates: { canonical: `/bairros/${bairro.slug}/` },
    openGraph: {
      ...social,
      title: bairro.title,
      description: bairro.description,
      url: `/bairros/${bairro.slug}/`,
      images: [
        {
          url: bairro.image,
          width: 1200,
          height: 675,
          alt: bairro.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      images: [bairro.image],
    },
  };
}

export default async function BairroPage({ params }: PageProps) {
  const { slug } = await params;
  const bairro = getBairroBySlug(slug);
  if (!bairro) notFound();

  const breadcrumbItems = [
    { name: 'Início', url: '/' },
    { name: 'Serviços', url: '/servicos/' },
    { name: `Bateria em ${bairro.name}`, url: `/bairros/${bairro.slug}/` },
  ];

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Entrega e Instalação de Bateria Automotiva em ${bairro.name}, Salvador`,
    serviceType: 'Disk Bateria e Troca de Bateria Automotiva a Domicílio',
    description: bairro.description,
    image: `${site.url}${bairro.image}`,
    areaServed: [
      { '@type': 'AdministrativeArea', name: `${bairro.name}, Salvador - BA` },
      ...bairro.nearbyAreas.map((area) => ({
        '@type': 'AdministrativeArea',
        name: `${area}, Salvador - BA`,
      })),
    ],
    provider: {
      '@type': ['LocalBusiness', 'AutoPartsStore', 'AutomotiveBusiness'],
      '@id': `${site.url}/#loja`,
      name: site.name,
      url: site.url,
      telephone: `+${site.phone}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Rua Arthur Fraga, 218, Loja 01 — STIEP',
        addressLocality: 'Salvador',
        addressRegion: 'BA',
        postalCode: '41770-095',
        addressCountry: 'BR',
      },
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: bairro.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <main id="conteudo">
      <Breadcrumbs items={breadcrumbItems} />

      <section className="inner-hero">
        <div className="container inner-hero-split">
          <div>
            <p className="eyebrow">
              <MapPin size={14} /> DISK BATERIA EM {bairro.name.toUpperCase()} • SALVADOR
            </p>
            <h1>Bateria Automotiva em {bairro.name}: entrega rápida e instalação grátis.</h1>
            <p>
              Precisa trocar a bateria do carro em <strong>{bairro.name}</strong>? A{' '}
              <strong>Minha Bateria Salvador</strong> sai da nossa loja no STIEP ({bairro.distanceFromStiep}) com previsão média de{' '}
              <strong>{bairro.eta}</strong>, teste elétrico gratuito e baterias Moura, Heliar e Zetta com garantia oficial.
            </p>
            <div className="hero-actions" style={{ marginTop: '28px' }}>
              <ContactButton location={`bairro-${bairro.slug}-hero`} subject={`bateria em ${bairro.name}`}>
                Pedir bateria em {bairro.name}
              </ContactButton>
              <a
                className="phone-link"
                href={`tel:+${site.phone}`}
                data-contact="phone"
                data-location={`bairro-${bairro.slug}-hero`}
              >
                <Phone size={20} />
                <span>
                  <small>Atendimento direto</small>
                  {site.phoneDisplay}
                </span>
              </a>
            </div>
          </div>
          <div className="inner-hero-image">
            <Image
              src={bairro.image}
              alt={bairro.imageAlt}
              width={1200}
              height={675}
              sizes="(max-width: 860px) 95vw, 44vw"
              priority
              style={{ width: '100%', height: 'auto', maxHeight: '320px', objectFit: 'cover', padding: 0 }}
            />
          </div>
        </div>
      </section>

      <div className="container inner-content">
        <div className="direct-answer-box">
          <span className="direct-answer-title">
            Como funciona a entrega de bateria em {bairro.name}?
          </span>
          <p>
            {bairro.localContext} {bairro.routeDescription}
          </p>
        </div>

        <section>
          <h2>Por que pedir com a Minha Bateria em {bairro.name}</h2>
          <div className="benefits-grid" style={{ margin: '24px 0', border: 'none', background: 'transparent' }}>
            <div className="benefit">
              <Clock3 size={24} />
              <div>
                <strong>Chegada média de {bairro.eta}</strong>
                <span>Saída rápida da loja física no STIEP</span>
              </div>
            </div>
            <div className="benefit">
              <Truck size={24} />
              <div>
                <strong>Entrega e instalação grátis</strong>
                <span>Sem taxa extra em {bairro.name} e entorno</span>
              </div>
            </div>
            <div className="benefit">
              <Wrench size={24} />
              <div>
                <strong>Teste elétrico no local</strong>
                <span>Conferimos bateria e alternador antes da troca</span>
              </div>
            </div>
            <div className="benefit">
              <ShieldCheck size={24} />
              <div>
                <strong>Nota {site.ratingValue} no Google</strong>
                <span>{site.reviewsCount}+ avaliações reais em Salvador</span>
              </div>
            </div>
          </div>
        </section>

        <section style={{ marginTop: '36px' }}>
          <h2>Pontos e regiões atendidas em {bairro.name}</h2>
          <p>
            Além de {bairro.name}, nossa mesma rota cobre com rapidez{' '}
            <strong>{bairro.nearbyAreas.join(', ')}</strong>. Atendemos frequentemente em:
          </p>
          <ul style={{ display: 'grid', gap: '10px', marginTop: '14px', paddingLeft: '18px' }}>
            {bairro.landmarks.map((landmark) => (
              <li key={landmark}>{landmark}</li>
            ))}
          </ul>

          <h3 style={{ marginTop: '28px' }}>Situações mais comuns que resolvemos em {bairro.name}</h3>
          <ul style={{ display: 'grid', gap: '10px', marginTop: '12px', listStyle: 'none', padding: 0 }}>
            {bairro.commonScenarios.map((scenario) => (
              <li key={scenario} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <CheckCircle2 size={18} style={{ color: 'var(--blue)', flexShrink: 0, marginTop: '3px' }} />
                <span>{scenario}</span>
              </li>
            ))}
          </ul>
        </section>

        <section style={{ marginTop: '38px' }}>
          <h2>Marcas e modelos disponíveis para entrega em {bairro.name}</h2>
          <p>
            Trabalhamos com estoque novo e garantia oficial de fábrica para carros de passeio, SUVs, picapes, caminhões, embarcações e veículos Start-Stop:
          </p>
          <div style={{ marginTop: '18px', display: 'flex', flexWrap: 'wrap', gap: '18px' }}>
            <a href="/bateria-moura-salvador/" className="text-link">
              <BatteryCharging size={16} /> Bateria Moura em Salvador <ArrowUpRight size={15} />
            </a>
            <a href="/bateria-heliar-salvador/" className="text-link">
              <BatteryCharging size={16} /> Bateria Heliar PowerFrame <ArrowUpRight size={15} />
            </a>
            <a href="/bateria-zetta-salvador/" className="text-link">
              <BatteryCharging size={16} /> Bateria Zetta (Grupo Moura) <ArrowUpRight size={15} />
            </a>
            <a href="/bateria-start-stop-salvador/" className="text-link">
              <BatteryCharging size={16} /> Baterias Start-Stop (EFB/AGM) <ArrowUpRight size={15} />
            </a>
            <a href="/produtos/" className="text-link">
              Ver catálogo e preços à base de troca <ArrowUpRight size={15} />
            </a>
          </div>
        </section>

        <UrgentCta
          subject={`socorro de bateria em ${bairro.name}`}
          title={`Precisa de bateria agora em ${bairro.name}?`}
          text={`Envie o modelo e ano do seu carro no WhatsApp. Confirmamos o valor à base de troca e enviamos o técnico para ${bairro.name} com entrega e instalação grátis.`}
        />

        <ReviewsSection />

        <NeighborhoodGrid />

        <section className="faq-section" style={{ marginTop: '48px' }}>
          <h2>Dúvidas Frequentes sobre Bateria em {bairro.name}</h2>
          <FAQ items={bairro.faqs} />
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
    </main>
  );
}
