import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, Truck, Zap } from 'lucide-react';
import { Breadcrumbs, ContactButton, NeighborhoodGrid, UrgentCta } from '../../components';
import { site, social } from '../../site';
import { catalogProducts, formatPriceBRL, getProductBySlug } from '../catalogo';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return catalogProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const title = `${product.shortTitle} em Salvador | ${formatPriceBRL(product.price)}`;
  const description = `${product.title} por ${formatPriceBRL(product.price)} à base de troca em Salvador. ${product.warrantyMonths} meses de garantia, entrega rápida e instalação grátis. Peça no WhatsApp!`;

  return {
    title,
    description,
    alternates: { canonical: `/produtos/${product.slug}/` },
    openGraph: {
      ...social,
      title,
      description,
      url: `/produtos/${product.slug}/`,
      images: [
        {
          url: product.image,
          width: 1200,
          height: 1200,
          alt: product.title,
        },
      ],
    },
  };
}

export default async function ProdutoDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const breadcrumbItems = [
    { name: 'Início', url: '/' },
    { name: 'Produtos', url: '/produtos/' },
    { name: product.shortTitle, url: `/produtos/${product.slug}/` },
  ];

  const relatedProducts = catalogProducts
    .filter((item) => item.slug !== product.slug)
    .slice(0, 4);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    sku: product.id,
    mpn: product.modelCode,
    image: [
      `${site.url}${product.image}`,
      `${site.url}/images/produtos/extra-entrega-instalacao.jpg`,
      `${site.url}/images/produtos/extra-teste-eletrico.jpg`,
    ],
    description: product.description,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: site.ratingValue,
      reviewCount: String(site.reviewsCount),
      bestRating: '5',
      worstRating: '1',
    },
    offers: {
      '@type': 'Offer',
      url: `${site.url}/produtos/${product.slug}/`,
      priceCurrency: 'BRL',
      price: product.price.toFixed(2),
      validFrom: '2026-11-29',
      priceValidUntil: '2027-12-31',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: '0.00',
          currency: 'BRL',
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'BR',
          addressRegion: 'BA',
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: 0,
            maxValue: 0,
            unitCode: 'DAY',
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: 0,
            maxValue: 1,
            unitCode: 'DAY',
          },
        },
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'BR',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 7,
        returnMethod: 'https://schema.org/ReturnInStore',
        returnFees: 'https://schema.org/FreeReturn',
      },
      seller: {
        '@type': ['LocalBusiness', 'AutoPartsStore', 'AutomotiveBusiness'],
        name: site.name,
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
    },
  };

  return (
    <main id="conteudo">
      <Breadcrumbs items={breadcrumbItems} />

      <section className="inner-hero">
        <div className="container product-hero-grid">
          <div>
            <p className="eyebrow">
              <Zap size={14} /> EM ESTOQUE EM SALVADOR • {product.brand.toUpperCase()} {product.amperage}
            </p>
            <h1>{product.title}</h1>
            <p>{product.description}</p>

            <div className="product-hero-price-card">
              <div>
                <span className="product-hero-price-label">Preço à base de troca (casco)</span>
                <strong className="product-hero-price-value">{formatPriceBRL(product.price)}</strong>
                <span className="product-hero-price-note">
                  Entrega e instalação grátis em Salvador • Retirada na loja no STIEP
                </span>
              </div>
              <div className="product-hero-badges">
                <span>
                  <ShieldCheck size={16} /> {product.warrantyMonths} meses de garantia
                </span>
                <span>
                  <Truck size={16} /> Entrega rápida
                </span>
              </div>
            </div>

            <div className="hero-actions" style={{ marginTop: '24px' }}>
              <ContactButton
                location={`produto-${product.slug}-hero`}
                subject={`${product.title} (${formatPriceBRL(product.price)} à base de troca)`}
              >
                Pedir no WhatsApp agora
              </ContactButton>
              <a
                className="phone-link"
                href={`tel:+${site.phone}`}
                data-contact="phone"
                data-location={`produto-${product.slug}-hero`}
              >
                <MapPin size={20} />
                <span>
                  <small>Loja física no STIEP</small>
                  {site.phoneDisplay}
                </span>
              </a>
            </div>
          </div>

          <div className="product-hero-image-card">
            <Image
              src={product.image}
              alt={`${product.title} — estoque disponível em Salvador`}
              width={420}
              height={420}
              priority
            />
          </div>
        </div>
      </section>

      <div className="container inner-content">
        <section>
          <h2>Especificações e Condições</h2>
          <div className="table-wrapper">
            <table className="spec-table">
              <caption>Ficha técnica — {product.title}</caption>
              <tbody>
                <tr>
                  <th>Marca</th>
                  <td>{product.brand}</td>
                </tr>
                <tr>
                  <th>Modelo / Código</th>
                  <td>{product.modelCode}</td>
                </tr>
                <tr>
                  <th>Capacidade (Amperagem)</th>
                  <td>
                    <span className="badge-ah">{product.amperage}</span>
                  </td>
                </tr>
                <tr>
                  <th>Tecnologia</th>
                  <td>{product.technology}</td>
                </tr>
                <tr>
                  <th>Garantia de Fábrica</th>
                  <td>{product.warrantyMonths} meses</td>
                </tr>
                <tr>
                  <th>Preço à base de troca</th>
                  <td>
                    <strong>{formatPriceBRL(product.price)}</strong> (mediante entrega da bateria usada/casco)
                  </td>
                </tr>
                <tr>
                  <th>Disponibilidade</th>
                  <td>Em estoque na loja física (STIEP, Salvador — BA) com entrega grátis</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>Principais Veículos Compatíveis</h2>
          <p>
            A <strong>{product.shortTitle}</strong> é amplamente utilizada nos modelos abaixo. Antes da
            entrega, nossa equipe confirma ano, versão e polaridade exata do seu veículo:
          </p>
          <div className="neighborhood-chips">
            {product.applications.map((car) => (
              <span key={car} className="neighborhood-chip">
                <CheckCircle2 size={14} /> {car}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2>Por que comprar na Minha Bateria Salvador?</h2>
          <ul className="product-highlights-list">
            {product.highlights.map((item) => (
              <li key={item}>
                <CheckCircle2 size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {product.brandPageHref && product.brandPageLabel && (
            <p style={{ marginTop: '20px' }}>
              <a href={product.brandPageHref} className="text-link">
                {product.brandPageLabel} <ArrowRight size={16} />
              </a>
            </p>
          )}
        </section>

        <UrgentCta
          title={`Precisa da ${product.shortTitle} hoje em Salvador?`}
          text="Chame no WhatsApp para confirmar disponibilidade imediata e receber nosso técnico com entrega e instalação gratuita no seu endereço."
          subject={`${product.title} (${formatPriceBRL(product.price)} à base de troca)`}
        />

        <section>
          <h2>Outras Baterias Mais Vendidas em Salvador</h2>
          <div className="catalog-products-grid related-products-grid">
            {relatedProducts.map((item) => (
              <article key={item.id} className="catalog-product-card">
                <div className="catalog-product-top">
                  <span className="badge-tag">{item.brand}</span>
                  <span className="badge-ah">{item.amperage}</span>
                </div>
                <a href={`/produtos/${item.slug}/`} className="catalog-product-media">
                  <Image src={item.image} alt={item.title} width={220} height={220} />
                </a>
                <h3 className="catalog-product-title">
                  <a href={`/produtos/${item.slug}/`}>{item.shortTitle}</a>
                </h3>
                <div className="catalog-product-price-box">
                  <strong className="catalog-product-price">{formatPriceBRL(item.price)}</strong>
                  <small>à base de troca</small>
                </div>
                <a href={`/produtos/${item.slug}/`} className="catalog-product-detail-link">
                  Ver produto <ArrowRight size={15} />
                </a>
              </article>
            ))}
          </div>
          <p style={{ marginTop: '20px' }}>
            <a href="/produtos/" className="text-link">
              Ver catálogo completo de baterias <ArrowRight size={16} />
            </a>
          </p>
        </section>

        <NeighborhoodGrid />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema).replace(/</g, '\\u003c'),
        }}
      />
    </main>
  );
}
