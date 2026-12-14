export type BairroPageData = {
  slug: string;
  name: string;
  title: string;
  description: string;
  eta: string;
  distanceFromStiep: string;
  routeDescription: string;
  nearbyAreas: string[];
  landmarks: string[];
  localContext: string;
  commonScenarios: string[];
  faqs: { question: string; answer: string }[];
};

export const bairrosPages: BairroPageData[] = [
  {
    slug: 'pituba',
    name: 'Pituba',
    title: 'Bateria na Pituba, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria na Pituba com saída rápida do STIEP (15 a 30 min). Entrega e instalação grátis de Moura, Heliar e Zetta com teste elétrico no local. Peça no WhatsApp!',
    eta: '15 a 30 minutos',
    distanceFromStiep: 'a cerca de 3 km da nossa loja no STIEP',
    routeDescription:
      'Saindo da Rua Arthur Fraga no STIEP, acessamos a Av. Octávio Mangabeira, Av. Paulo VI ou Av. Manoel Dias da Silva em poucos minutos.',
    nearbyAreas: ['Itaigara', 'Costa Azul', 'Parque da Cidade', 'Amaralina'],
    landmarks: [
      'Av. Paulo VI e Av. Manoel Dias da Silva',
      'Av. Magalhães Neto e região empresarial',
      'Condomínios residenciais da Pituba e Itaigara',
      'Orla da Pituba e Parque da Cidade',
    ],
    localContext:
      'Por estarmos no bairro vizinho (STIEP), a Pituba é uma das regiões com atendimento mais rápido da Minha Bateria Salvador. Atendemos desde garagens de prédios residenciais e subsolos até carros parados em estacionamentos comerciais na Av. Paulo VI e Magalhães Neto.',
    commonScenarios: [
      'Carro não liga na garagem do condomínio logo cedo antes do trabalho',
      'Bateria Start-Stop (EFB/AGM) em SUVs e sedans estacionados na região empresarial',
      'Desgaste acelerado pela maresia próxima à orla da Pituba',
    ],
    faqs: [
      {
        question: 'Quanto tempo demora a entrega de bateria na Pituba?',
        answer:
          'Como nossa loja física fica no STIEP (bairro vizinho), o tempo médio de chegada na Pituba é de 15 a 30 minutos, conforme o trânsito na Av. Paulo VI ou Manoel Dias.',
      },
      {
        question: 'Vocês entram em garagem de prédio ou subsolo na Pituba?',
        answer:
          'Sim. Nossos técnicos vão até a vaga do seu condomínio ou estacionamento comercial com todo o equipamento portátil para testar o alternador e realizar a troca no local.',
      },
      {
        question: 'A entrega e instalação na Pituba têm taxa adicional?',
        answer:
          'Não. A entrega, o teste elétrico prévio e a instalação são gratuitos na compra da bateria à base de troca.',
      },
    ],
  },
  {
    slug: 'barra',
    name: 'Barra',
    title: 'Bateria na Barra, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria na Barra, Graça, Vitória e Ondina com entrega rápida e instalação grátis. Moura, Heliar e Zetta com teste elétrico no local. Peça pelo WhatsApp!',
    eta: '25 a 45 minutos',
    distanceFromStiep: 'com rota direta pela Orla ou Av. ACM / Vasco da Gama',
    routeDescription:
      'Atendemos toda a região da Barra, Graça, Ondina e Corredor da Vitória saindo da nossa base no STIEP com cobertura diária.',
    nearbyAreas: ['Graça', 'Ondina', 'Vitória', 'Chame-Chame', 'Canela'],
    landmarks: [
      'Shopping Barra e entorno da Av. Centenário',
      'Av. Oceânica, Porto e Farol da Barra',
      'Corredor da Vitória, Graça e Canela',
      'Av. Anita Garibaldi e Ondina',
    ],
    localContext:
      'A proximidade com o mar na Barra e em Ondina acelera a oxidação dos terminais e a queda de desempenho de baterias mais antigas. Nossa equipe faz a limpeza dos polos, testa o alternador e instala baterias Moura, Heliar (PowerFrame) ou Zetta com garantia oficial.',
    commonScenarios: [
      'Corrosão por maresia nos polos e falha repentina na partida',
      'Socorro rápido no estacionamento do Shopping Barra ou vias da Graça e Vitória',
      'Troca de baterias EFB/AGM sem perda de memória da central eletrônica',
    ],
    faqs: [
      {
        question: 'Vocês atendem também Graça, Vitória e Ondina além da Barra?',
        answer:
          'Sim! Nossa rota da Barra cobre integralmente Graça, Corredor da Vitória, Ondina, Canela e Chame-Chame com entrega e instalação grátis.',
      },
      {
        question: 'A maresia da Barra danifica a bateria do carro?',
        answer:
          'A maresia acelera o zinabre nos terminais e a corrosão interna em baterias no fim da vida útil. Por isso recomendamos marcas com alta proteção como Moura e Heliar PowerFrame, além da limpeza técnica dos polos na instalação.',
      },
      {
        question: 'O teste de alternador está incluso no atendimento na Barra?',
        answer:
          'Sim. Antes de trocar a bateria, conferimos com analisador digital se o problema é realmente a bateria ou falha de carga no alternador.',
      },
    ],
  },
  {
    slug: 'brotas',
    name: 'Brotas',
    title: 'Bateria em Brotas, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria em Brotas, Horto Florestal e Acupe com entrega rápida e instalação grátis. Baterias Moura, Heliar e Zetta com teste no local. Chame no WhatsApp!',
    eta: '20 a 35 minutos',
    distanceFromStiep: 'com acesso rápido pela Av. ACM e Av. Dom João VI',
    routeDescription:
      'Saindo do STIEP pela Av. Tancredo Neves e Av. ACM, chegamos rapidamente a Brotas, Horto Florestal, Matatu, Acupe e Cidade Jardim.',
    nearbyAreas: ['Horto Florestal', 'Acupe de Brotas', 'Matatu', 'Cidade Jardim', 'Luiz Anselmo'],
    landmarks: [
      'Av. Dom João VI e Av. Waldemar Falcão',
      'Horto Florestal e Cidade Jardim',
      'Av. Vasco da Gama e Dique do Tororó',
      'Engenho Velho de Brotas e Matatu',
    ],
    localContext:
      'Brotas e o Horto Florestal concentram grande volume de condomínios residenciais e vias com ladeiras e trânsito intenso, onde uma bateria fraca costuma falhar sem aviso. Atendemos no local com rapidez e segurança, evitando guincho desnecessário.',
    commonScenarios: [
      'Troca agendada ou emergencial em condomínios do Horto Florestal e Cidade Jardim',
      'Carro parado em garagem ou comércio na Av. Dom João VI',
      'Verificação de fuga de corrente em veículos que ficam parados vários dias',
    ],
    faqs: [
      {
        question: 'Qual o tempo médio de entrega em Brotas e Horto Florestal?',
        answer:
          'Em média de 20 a 35 minutos saindo da nossa loja no STIEP, confirmando sempre a previsão exata no WhatsApp antes da saída do técnico.',
      },
      {
        question: 'Vocês têm bateria Start-Stop para SUVs no Horto Florestal?',
        answer:
          'Sim. Mantemos estoque pronto de baterias Moura e Heliar EFB e AGM para Renegade, Compass, Toro, Corolla Cross, T-Cross, BMW, Mercedes e outros modelos.',
      },
      {
        question: 'Posso pagar no Pix ou cartão após a instalação em Brotas?',
        answer:
          'Sim. O pagamento é feito somente depois da bateria instalada e testada no seu veículo, via Pix, débito ou crédito parcelado.',
      },
    ],
  },
  {
    slug: 'imbui',
    name: 'Imbuí',
    title: 'Bateria no Imbuí, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria no Imbuí com saída expressa do STIEP (10 a 25 min). Entrega e instalação grátis de Moura, Heliar e Zetta com teste elétrico no local. Peça agora!',
    eta: '10 a 25 minutos',
    distanceFromStiep: 'ao lado da nossa loja física no STIEP (menos de 2 km)',
    routeDescription:
      'O Imbuí faz divisa direta com o STIEP — basta atravessar a Av. Jorge Amado ou a Paralela para chegarmos ao seu condomínio em minutos.',
    nearbyAreas: ['STIEP', 'Boca do Rio', 'Marback', 'Costa Azul', 'Cabula'],
    landmarks: [
      'Av. Jorge Amado e Praça do Imbuí',
      'Condomínios da Rua das Gaivotas e Rua das Araras',
      'Entorno da Estação Imbuí do Metrô',
      'Shopping CAB e acesso à Av. Paralela',
    ],
    localContext:
      'Por estar colado à nossa loja física no STIEP, o Imbuí tem uma das chegadas mais rápidas de Salvador. Seja nos condomínios da Rua das Gaivotas ou no comércio da Av. Jorge Amado, levamos a bateria certa e instalamos sem custo adicional.',
    commonScenarios: [
      'Atendimento expresso em condomínios residenciais do Imbuí e Marback',
      'Troca rápida no intervalo do trabalho próximo à Paralela e CAB',
      'Retirada ou teste presencial na loja física a poucos minutos no STIEP',
    ],
    faqs: [
      {
        question: 'Quanto tempo leva para entregar bateria no Imbuí?',
        answer:
          'Como estamos no STIEP, bairro vizinho ao Imbuí, o atendimento costuma chegar em 10 a 25 minutos após a confirmação do modelo.',
      },
      {
        question: 'Posso ir pessoalmente à loja física perto do Imbuí?',
        answer:
          'Sim! Nossa loja fica na Rua Arthur Fraga, 218, Loja 01, STIEP — a cerca de 5 minutos do Imbuí — ou podemos ir gratuitamente até o seu endereço.',
      },
      {
        question: 'Quais marcas vocês levam no Imbuí?',
        answer:
          'Trabalhamos com Moura, Heliar, Zetta (2ª linha Moura), Onbat e Kondor para carros, SUVs, motos e veículos Start-Stop.',
      },
    ],
  },
  {
    slug: 'paralela',
    name: 'Paralela',
    title: 'Bateria na Paralela, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria na Av. Paralela, Alphaville, Patamares e Trobogy com entrega rápida e instalação grátis. Moura, Heliar e Zetta com teste no local. Peça no WhatsApp!',
    eta: '15 a 35 minutos',
    distanceFromStiep: 'com saída direta para a Av. Luís Viana Filho (Paralela)',
    routeDescription:
      'Da nossa loja no STIEP acessamos a Av. Paralela imediatamente, atendendo condomínios, faculdades, shoppings e empresas em toda a extensão da avenida.',
    nearbyAreas: ['Alphaville Salvador', 'Patamares', 'Trobogy', 'CAB', 'Bairro da Paz'],
    landmarks: [
      'Shopping Paralela e Parque Tecnológico',
      'Condomínios Alphaville I e II e Le Parc',
      'Centro Administrativo da Bahia (CAB) e faculdades',
      'Av. Pinto de Aguiar e Patamares',
    ],
    localContext:
      'A Av. Paralela liga o STIEP aos maiores condomínios horizontais e polos empresariais de Salvador. Nossa equipe atende diariamente em Alphaville, Le Parc, Patamares, CAB e Shopping Paralela com estoque completo para carros de passeio e SUVs Start-Stop.',
    commonScenarios: [
      'Socorro em estacionamentos de shoppings, faculdades e órgãos do CAB',
      'Troca de bateria EFB/AGM em condomínios de Alphaville e Patamares',
      'Atendimento ágil sem precisar acionar guincho na Av. Paralela',
    ],
    faqs: [
      {
        question: 'Vocês entregam dentro dos condomínios Alphaville e Le Parc na Paralela?',
        answer:
          'Sim. Basta autorizar a entrada do técnico na portaria com os dados que enviamos pelo WhatsApp e realizamos a troca na sua garagem.',
      },
      {
        question: 'Atendem emergências no Shopping Paralela ou no CAB?',
        answer:
          'Sim! Atendemos frequentemente carros parados nos estacionamentos do Shopping Paralela, faculdades e órgãos do CAB com entrega e instalação gratuitas.',
      },
      {
        question: 'A instalação preserva as configurações eletrônicas do veículo?',
        answer:
          'Sim. Seguimos procedimento seguro de substituição com teste de alternador e preservação dos parâmetros eletrônicos do carro.',
      },
    ],
  },
  {
    slug: 'itapua',
    name: 'Itapuã',
    title: 'Bateria em Itapuã, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria em Itapuã, Piatã e Stella Maris com entrega rápida e instalação grátis. Baterias Moura, Heliar e Zetta com garantia oficial. Peça no WhatsApp!',
    eta: '25 a 45 minutos',
    distanceFromStiep: 'pela Av. Paralela ou Orla (Av. Octávio Mangabeira)',
    routeDescription:
      'Seguimos pela Av. Paralela ou pela Orla para atender Itapuã, Piatã, Jaguaribe, Stella Maris e região do Aeroporto com entrega gratuita.',
    nearbyAreas: ['Piatã', 'Stella Maris', 'Jaguaribe', 'Praia do Flamengo', 'São Cristóvão'],
    landmarks: [
      'Av. Dorival Caymmi e Largo de Itapuã',
      'Orla de Piatã, Jaguaribe e Stella Maris',
      'Av. Orlando Gomes e Av. Octávio Mangabeira',
      'Região do Aeroporto de Salvador',
    ],
    localContext:
      'Em Itapuã, Piatã e Stella Maris, o vento litorâneo e a alta umidade exigem baterias confiáveis e terminais bem protegidos. Levamos baterias originais lacradas de fábrica com teste do alternador incluso antes da troca.',
    commonScenarios: [
      'Carro que não pega após dias parado perto da praia em Itapuã ou Stella Maris',
      'Atendimento em condomínios de Piatã, Jaguaribe e Av. Orlando Gomes',
      'Socorro rápido na região da Av. Dorival Caymmi e Aeroporto',
    ],
    faqs: [
      {
        question: 'A entrega em Itapuã, Piatã e Stella Maris também é grátis?',
        answer:
          'Sim! Entregamos e instalamos gratuitamente em Itapuã, Piatã, Jaguaribe e Stella Maris na compra da bateria à base de troca.',
      },
      {
        question: 'Qual bateria resiste melhor à maresia de Itapuã e Stella Maris?',
        answer:
          'Moura (liga chumbo-prata) e Heliar (grade PowerFrame anticorrosão) são as mais indicadas para veículos que circulam ou dormem próximos à orla.',
      },
      {
        question: 'Vocês levam a bateria certa para o meu modelo de carro?',
        answer:
          'Sim. Pelo WhatsApp você informa modelo, ano e motorização (ou envia foto da bateria atual) e nossa equipe confirma a amperagem e polaridade exatas antes de sair.',
      },
    ],
  },
  {
    slug: 'rio-vermelho',
    name: 'Rio Vermelho',
    title: 'Bateria no Rio Vermelho, Salvador | Entrega Grátis',
    description:
      'Disk Bateria no Rio Vermelho, Amaralina e Federação com entrega rápida e instalação grátis. Moura, Heliar e Zetta com teste elétrico no local. Peça agora!',
    eta: '20 a 35 minutos',
    distanceFromStiep: 'com acesso rápido pela Orla ou Av. Juracy Magalhães',
    routeDescription:
      'Partindo do STIEP pela Orla ou pela Av. Juracy Magalhães, chegamos ao Rio Vermelho, Amaralina, Federação e Parque Cruz Aguiar com rapidez.',
    nearbyAreas: ['Amaralina', 'Federação', 'Ondina', 'Parque Cruz Aguiar', 'Lucaia'],
    landmarks: [
      'Av. Juracy Magalhães Júnior e Vale do Lucaia',
      'Largo da Mariquita, Largo de Santana e Paciência',
      'Rua João Gomes, Rua Fonte do Boi e Parque Cruz Aguiar',
      'Av. Cardeal da Silva e Federação',
    ],
    localContext:
      'O Rio Vermelho mistura prédios residenciais, polos gastronômicos e vias litorâneas de grande movimento. Se sua bateria falhou em casa, no trabalho ou saindo de um restaurante na região, nosso técnico chega rápido com tudo pronto para resolver na hora.',
    commonScenarios: [
      'Troca rápida na rua ou estacionamento no Rio Vermelho e Lucaia',
      'Condomínios na Rua Fonte do Boi, Parque Cruz Aguiar e Cardeal da Silva',
      'Diagnóstico de partida (bateria vs. arranque) sem custo antes da troca',
    ],
    faqs: [
      {
        question: 'Quanto tempo demora o socorro de bateria no Rio Vermelho?',
        answer:
          'Em média de 20 a 35 minutos saindo da nossa loja no STIEP, variando conforme o fluxo na Orla ou na Av. Juracy Magalhães.',
      },
      {
        question: 'Vocês trocam bateria na rua mesmo se o carro parou fora de casa?',
        answer:
          'Sim. Atendemos onde o veículo estiver parado — garagem, estacionamento ou via pública segura — com instalação rápida e teste elétrico.',
      },
      {
        question: 'Qual a garantia das baterias instaladas no Rio Vermelho?',
        answer:
          'Até 24 meses de garantia oficial de fábrica nas linhas Moura e Heliar e 18 meses na linha Zetta (Grupo Moura), com certificado preenchido na hora.',
      },
    ],
  },
  {
    slug: 'caminho-das-arvores',
    name: 'Caminho das Árvores',
    title: 'Bateria no Caminho das Árvores | Entrega Grátis Salvador',
    description:
      'Disk Bateria no Caminho das Árvores, Iguatemi e Tancredo Neves com saída rápida do STIEP (15 a 25 min). Instalação grátis e teste no local. Peça no WhatsApp!',
    eta: '15 a 25 minutos',
    distanceFromStiep: 'a poucos minutos pela Av. Tancredo Neves',
    routeDescription:
      'Saindo do STIEP diretamente pela Av. Tancredo Neves, atendemos todo o Caminho das Árvores, região do Salvador Shopping, Shopping da Bahia e Itaigara.',
    nearbyAreas: ['Itaigara', 'Iguatemi', 'STIEP', 'Pernambués', 'Pituba'],
    landmarks: [
      'Av. Tancredo Neves e Salvador Shopping',
      'Shopping da Bahia (região do Iguatemi)',
      'Empresariais Mundo Plaza, Salvador Trade e CEO Salvador',
      'Alameda das Espatódeas e Alameda das Samambaias',
    ],
    localContext:
      'O Caminho das Árvores é o coração empresarial de Salvador e fica a poucos minutos da nossa loja no STIEP. Atendemos diariamente carros parados em edifícios-garagem, shoppings, clínicas e condomínios residenciais da região com entrega e instalação grátis.',
    commonScenarios: [
      'Atendimento em estacionamentos de empresariais na Av. Tancredo Neves',
      'Troca rápida no Salvador Shopping, Shopping da Bahia ou Alameda das Espatódeas',
      'Baterias Start-Stop (EFB/AGM) e convencionais com pronta entrega imediata',
    ],
    faqs: [
      {
        question: 'Vocês atendem dentro dos estacionamentos de empresariais na Tancredo Neves?',
        answer:
          'Sim. Atendemos diariamente nos edifícios empresariais, clínicas e shoppings da Av. Tancredo Neves e Caminho das Árvores.',
      },
      {
        question: 'Qual o tempo médio de chegada no Caminho das Árvores?',
        answer:
          'Por estarmos a poucos minutos no STIEP, a média de chegada no Caminho das Árvores é de 15 a 25 minutos.',
      },
      {
        question: 'Vocês emitem nota fiscal para carros de empresa ou frotas?',
        answer:
          'Sim, emitimos nota fiscal e certificado de garantia oficial de fábrica tanto para pessoa física quanto para empresas e frotas.',
      },
    ],
  },
];

export const bairroSlugByName: Record<string, string> = Object.fromEntries(
  bairrosPages.map((b) => [b.name, b.slug])
);

export function getBairroBySlug(slug: string): BairroPageData | undefined {
  return bairrosPages.find((b) => b.slug === slug);
}
