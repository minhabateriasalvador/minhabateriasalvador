import type { Metadata } from 'next';
import { ShieldCheck, RefreshCw, MapPin, Truck, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs, ContactButton } from '../components';
import { site, social } from '../site';

export const metadata: Metadata = {
  title: 'Garantia, Trocas e Devoluções | Minha Bateria Salvador',
  description:
    'Política oficial de garantia de fábrica (Moura, Heliar, Zetta, Onbat e Kondor), trocas, devoluções e regra do casco na Minha Bateria Salvador.',
  alternates: { canonical: '/garantia-e-trocas/' },
  openGraph: {
    ...social,
    title: 'Garantia, Trocas e Devoluções | Minha Bateria Salvador',
    description:
      'Entenda como funciona a garantia de fábrica, trocas, devoluções em até 7 dias e entrega gratuita em Salvador.',
    url: '/garantia-e-trocas/',
  },
};

export default function GarantiaETrocasPage() {
  const breadcrumbItems = [
    { name: 'Início', url: '/' },
    { name: 'Garantia, Trocas e Devoluções', url: '/garantia-e-trocas/' },
  ];

  return (
    <main id="conteudo">
      <Breadcrumbs items={breadcrumbItems} />

      <section className="inner-hero">
        <div className="container">
          <p className="eyebrow">
            <ShieldCheck size={14} /> TRANSPARÊNCIA E SEGURANÇA
          </p>
          <h1>Garantia, Trocas e Devoluções</h1>
          <p>
            Todas as baterias comercializadas pela <strong>Minha Bateria Salvador</strong> são novas,
            originais de fábrica e acompanham nota fiscal e certificado de garantia oficial do fabricante.
          </p>
        </div>
      </section>

      <div className="container inner-content">
        <section>
          <h2>1. Garantia Oficial dos Fabricantes</h2>
          <p>
            A garantia dos produtos é assegurada diretamente pelos fabricantes (com cobertura nacional
            em toda a rede autorizada), conforme o prazo de cada marca e linha:
          </p>
          <div className="table-wrapper">
            <table className="spec-table">
              <caption>Prazos de garantia de fábrica por marca</caption>
              <thead>
                <tr>
                  <th>Marca / Linha</th>
                  <th>Prazo de Garantia</th>
                  <th>Cobertura</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Moura</strong> (Convencional e EFB Start-Stop)</td>
                  <td><span className="badge-ah">24 meses</span></td>
                  <td>Garantia nacional oficial de fábrica Moura</td>
                </tr>
                <tr>
                  <td><strong>Heliar</strong> (Linha Free / PowerFrame)</td>
                  <td><span className="badge-ah">24 meses</span></td>
                  <td>Garantia nacional oficial de fábrica Heliar (Clarios)</td>
                </tr>
                <tr>
                  <td><strong>Zetta</strong> (2ª Linha Grupo Moura)</td>
                  <td><span className="badge-ah">18 meses</span></td>
                  <td>Garantia oficial de fábrica Grupo Moura</td>
                </tr>
                <tr>
                  <td><strong>Onbat e Kondor</strong> (Linha Econômica 60Ah)</td>
                  <td><span className="badge-ah">12 meses</span></td>
                  <td>Garantia oficial de fábrica</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <strong>Como acionar a garantia:</strong> caso a bateria apresente qualquer suspeita de
            defeito de fabricação dentro do prazo, o cliente pode comparecer à nossa loja física no
            STIEP ou a qualquer posto de assistência técnica autorizada da fabricante, apresentando a
            bateria junto com a nota fiscal e o certificado de garantia para realização do teste técnico.
          </p>
          <p>
            <strong>O que não é coberto pela garantia de fábrica:</strong> baterias apenas descarregadas
            por falha no alternador, fuga de corrente do veículo, uso fora da especificação do fabricante,
            violação de lacres/polos ou avarias físicas. Por isso, nossa equipe realiza teste elétrico do
            alternador no momento da instalação.
          </p>
        </section>

        <section>
          <h2>2. Política de Trocas e Devoluções (7 dias)</h2>
          <p>
            Em conformidade com o Código de Defesa do Consumidor (Art. 49), em compras realizadas à
            distância (atendimento via WhatsApp ou telefone com entrega em domicílio), o cliente tem o
            prazo de <strong>até 7 (sete) dias corridos</strong> após o recebimento para solicitar troca
            ou devolução por arrependimento, sem custo adicional de devolução na loja física.
          </p>
          <ul className="product-highlights-list">
            <li>
              <CheckCircle2 size={18} />
              <span>A bateria deve estar sem sinais de mau uso, danos físicos ou violação dos polos.</span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>Apresentar nota fiscal e certificado de garantia entregues no ato da compra.</span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>A devolução ou troca é feita gratuitamente em nossa loja física no STIEP (Salvador — BA).</span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>O estorno ou reembolso é processado pela mesma forma de pagamento utilizada na compra.</span>
            </li>
          </ul>
        </section>

        <section>
          <h2>3. Preço à Base de Troca (Regra do Casco)</h2>
          <p>
            Os preços exibidos em nosso catálogo e nas listagens do Google são <strong>à base de troca</strong>,
            ou seja, consideram a entrega da bateria usada (casco) de amperagem equivalente no ato da
            compra ou da instalação. Caso o cliente não entregue a bateria usada, consulte nossa equipe
            pelo WhatsApp para o valor sem troca.
          </p>
        </section>

        <section>
          <h2>4. Entrega em Salvador e Retirada na Loja</h2>
          <div className="contact-details">
            <div>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Truck size={20} /> Entrega e Instalação em Salvador
              </h3>
              <p style={{ marginBottom: 0 }}>
                Realizamos entrega rápida e instalação gratuita em domicílio nos principais bairros de
                Salvador — BA, saindo de nossa loja no STIEP, com teste prévio do sistema elétrico.
              </p>
            </div>
            <div>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <MapPin size={20} /> Loja Física & Dados Cadastrais
              </h3>
              <p style={{ marginBottom: 0 }}>
                <strong>{site.name}</strong><br />
                CNPJ: 41.271.717/0001-55<br />
                {site.address} — CEP 41770-095<br />
                Telefone/WhatsApp: {site.phoneDisplay}<br />
                E-mail: {site.email}
              </p>
            </div>
          </div>
        </section>

        <section style={{ marginTop: '36px' }}>
          <div className="direct-answer-box">
            <span className="direct-answer-title">
              <RefreshCw size={15} style={{ marginRight: '6px' }} /> Precisa acionar garantia ou tirar uma dúvida?
            </span>
            <p style={{ marginBottom: '16px' }}>
              Fale diretamente com nossa equipe no WhatsApp informando o modelo da bateria e a data da
              compra para agilizar seu atendimento.
            </p>
            <ContactButton location="garantia-cta" subject="dúvida sobre garantia ou troca de bateria">
              Falar com atendimento no WhatsApp
            </ContactButton>
          </div>
        </section>
      </div>
    </main>
  );
}
