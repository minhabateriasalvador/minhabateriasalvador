import type { MetadataRoute } from 'next';
import { indexable, site } from './site';
import { catalogProducts } from './produtos/catalogo';
import { bairrosPages } from './bairros/bairros-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/produtos/', priority: 0.9, changeFrequency: 'weekly' as const },
    ...catalogProducts.map((product) => ({
      path: `/produtos/${product.slug}/`,
      priority: 0.85,
      changeFrequency: 'weekly' as const,
    })),
    { path: '/bateria-moura-salvador/', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/bateria-heliar-salvador/', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/bateria-zetta-salvador/', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/bateria-start-stop-salvador/', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/bateria-nautica-salvador/', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/bateria-para-nobreak-salvador/', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/bateria-estacionaria-salvador/', priority: 0.9, changeFrequency: 'weekly' as const },
    ...bairrosPages.map((b) => ({
      path: `/bairros/${b.slug}/`,
      priority: 0.85,
      changeFrequency: 'monthly' as const,
    })),
    { path: '/servicos/', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/duvidas/', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/duvidas/carro-nao-pega-estalos-bateria-ou-arranque/', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/duvidas/bateria-moura-ou-heliar-qual-a-melhor/', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/duvidas/bateria-comum-em-carro-start-stop/', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/sobre-nos/', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/contato/', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/garantia-e-trocas/', priority: 0.6, changeFrequency: 'yearly' as const },
    { path: '/politicas-de-privacidade/', priority: 0.5, changeFrequency: 'yearly' as const },
  ];

  return indexable
    ? routes.map((r) => ({
        url: `${site.url}${r.path}`,
        lastModified: new Date(),
        changeFrequency: r.changeFrequency,
        priority: r.priority,
      }))
    : [];
}

