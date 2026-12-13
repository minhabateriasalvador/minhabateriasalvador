import Image from 'next/image';
import type { Metadata } from 'next';
import { ContactButton } from '../components';
import { site, social } from '../site';
export const metadata: Metadata = {
  title: 'Nossa Loja no STIEP | Minha Bateria Salvador',
  description: 'Conheça a Minha Bateria Salvador. Desde 2009, atendimento em baterias automotivas, entrega e instalação em Salvador. Nossa loja fica no STIEP.',
  alternates: { canonical: '/sobre-nos/' },
  openGraph: {
    ...social,
    title: 'Nossa Loja no STIEP | Minha Bateria Salvador',
    url: '/sobre-nos/',
    images: [{ url: '/images/minha-bateria-loja-salvador.webp', width: 1200, height: 1019, alt: 'Loja física da Minha Bateria Salvador no STIEP' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/minha-bateria-loja-salvador.webp'] },
};

export default function About() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'Nossa Loja no STIEP | Minha Bateria Salvador',
    url: `${site.url}/sobre-nos/`,
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${site.url}/images/minha-bateria-loja-salvador.webp`,
      width: 1200,
      height: 1019,
    },
    mainEntity: {
      '@type': ['LocalBusiness', 'AutoPartsStore'],
      name: site.name,
      image: `${site.url}/images/minha-bateria-loja-salvador.webp`,
      url: site.url,
      telephone: `+${site.phone}`,
      address: site.address,
    },
  };

  return (
    <main id="conteudo" className="inner-page">
      <div className="inner-hero">
        <div className="container inner-hero-split">
          <div>
            <p className="eyebrow">MINHA BATERIA SALVADOR</p>
            <h1>Desde 2009, a energia<br />que acompanha Salvador.</h1>
            <p>Atendimento próximo, orientação na escolha e baterias para diferentes veículos e aplicações.</p>
          </div>
          <div className="inner-hero-image">
            <Image
              src="/images/minha-bateria-loja-salvador.webp"
              width={1200}
              height={1019}
              priority
              alt="Fachada da loja física Minha Bateria Salvador no STIEP com atendimento especializado"
              style={{ borderRadius: 16, width: '100%', height: 'auto', maxHeight: '320px', objectFit: 'cover', padding: 0 }}
            />
          </div>
        </div>
      </div>
      <div className="container inner-content">
        <section>
          <h2>Uma loja no STIEP, pertinho de você</h2>
          <p>A Minha Bateria atende motoristas e empresas de Salvador com baterias automotivas e estacionárias. Trabalhamos com marcas como Moura, Zetta e Heliar, com orientação para encontrar a aplicação adequada.</p>
          <p>Nossa equipe confere a necessidade da troca e indica o produto considerando o veículo, a capacidade, o encaixe e a tecnologia especificada. Oferecemos entrega e instalação no local, com cobertura e previsão confirmadas no atendimento.</p>
        </section>
        <section>
          <h2>Converse com quem entende sua necessidade</h2>
          <p>{site.address}. Envie os dados do seu veículo e seu bairro para consultar o modelo, o valor e as condições de atendimento.</p>
          <ContactButton location="about">Falar com a Minha Bateria</ContactButton>
        </section>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema).replace(/</g, '\\u003c') }} />
    </main>
  );
}
