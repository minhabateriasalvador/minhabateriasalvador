import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, Truck, Zap } from 'lucide-react';
import { Breadcrumbs, ContactButton, NeighborhoodGrid, UrgentCta } from '../components';
import { site, social } from '../site';
import { catalogProducts, formatPriceBRL } from './catalogo';

export const metadata: Metadata = {
  title: 'Baterias Automotivas em Salvador com Preço à Base de Troca | Minha Bateria Salvador',
  description:
    'Confira os preços das baterias mais vendidas em Salvador: Moura, Heliar, Zetta, Onbat e Kondor (50Ah, 60Ah, 72Ah EFB Start-Stop e 75Ah). Entrega e instalação grátis.',
  alternates: { canonical: '/produtos/' },
  openGraph: {
    ...social,
    title: 'Catálogo de Baterias Automotivas em Salvador | Minha Bateria Salvador',
    description:
      'Preços à base de troca para baterias Moura, Heliar, Zetta, Onbat e Kondor com entrega e instalação grátis em Salvador.',
    url: '/produtos/',
  },
};

export default function ProdutosPage() {
  const breadcrumbItems = [
    { name: 'Início', url: '/' },
    { name: 'Produtos', url: '/produtos/' },
  ];

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Baterias Automotivas Mais Vendidas — Minha Bateria Salvador',
    itemListElement: catalogProducts.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${site.url}/produtos/${product.slug}/`,
      name: product.title,
    })),
  };

  return (
    <main id="conteudo">
      <Breadcrumbs items={breadcrumbItems} />

      <section className="inner-hero">
        <div className="container">
          <p className="eyebrow">
            <Zap size={14} /> CATÁLOGO OFICIAL • ESTOQUE NO STIEP
          </p>
          <h1>Baterias Automotivas em Salvador</h1>
          <p>
            Confira os modelos mais vendidos na <strong>Minha Bateria Salvador</strong> com{' '}
            <strong>preço à base de troca (casco)</strong>, garantia de fábrica, entrega rápida e
            instalação gratuita no seu endereço.
          </p>
          <div className="hero-actions" style={{ marginTop: '28px' }}>
            <ContactButton location="produtos-index-hero" subject="orçamento de bateria automotiva">
              Confirmar modelo do meu carro no WhatsApp
            </ContactButton>
          </div>
        </div>
      </section>

      <div className="container inner-content" style={{ maxWidth: '1200px' }}>
        <div className="direct-answer-box">
          <span className="direct-answer-title">Condições de Preço e Entrega em Salvador</span>
          <p>
            Todos os valores abaixo são <strong>à base de troca</strong> (com entrega da bateria usada
            de amperagem equivalente) e já incluem <strong>entrega, teste elétrico e instalação grátis</strong>{' '}
            em Salvador. Retirada também disponível em nossa loja no STIEP.
          </p>
        </div>

        <section aria-label="Lista de baterias disponíveis">
          <div className="catalog-products-grid">
            {catalogProducts.map((product) => (
              <article key={product.id} className="catalog-product-card">
                <div className="catalog-product-top">
                  <span className="badge-tag">{product.brand}</span>
                  <span className="badge-ah">{product.amperage}</span>
                </div>

                <a href={`/produtos/${product.slug}/`} className="catalog-product-media">
                  <Image
                    src={product.image}
                    alt={`${product.title} — Minha Bateria Salvador`}
                    width={320}
                    height={320}
                  />
                </a>

                <h2 className="catalog-product-title">
                  <a href={`/produtos/${product.slug}/`}>{product.title}</a>
                </h2>

                <p className="catalog-product-apps">
                  <strong>Aplicação:</strong> {product.applicationSummary}
                </p>

                <div className="catalog-product-meta">
                  <span>
                    <ShieldCheck size={15} /> {product.warrantyMonths} meses de garantia
                  </span>
                  <span>
                    <Truck size={15} /> Entrega e instalação grátis
                  </span>
                </div>

                <div className="catalog-product-price-box">
                  <strong className="catalog-product-price">{formatPriceBRL(product.price)}</strong>
                  <small>à base de troca (casco)</small>
                </div>

                <div className="catalog-product-actions">
                  <a href={`/produtos/${product.slug}/`} className="catalog-product-detail-link">
                    Ver detalhes <ArrowRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <UrgentCta
          title="Não sabe qual amperagem serve no seu carro?"
          text="Envie o modelo e o ano do seu veículo no WhatsApp. Nossa equipe identifica a bateria exata em segundos e leva até você em Salvador."
          subject="identificar bateria ideal para meu veículo"
        />

        <NeighborhoodGrid />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(itemListSchema).replace(/</g, '\\u003c'),
        }}
      />
    </main>
  );
}
