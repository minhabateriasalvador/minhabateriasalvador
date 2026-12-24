export type BairroPageData = {
  slug: string;
  name: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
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
    slug: 'stiep',
    name: 'STIEP',
    title: 'Bateria no STIEP, Salvador | Loja Física e Entrega Grátis',
    description:
      'Loja física de baterias no STIEP (Rua Arthur Fraga, 218, Loja 01) com troca na hora ou entrega grátis em 10 a 20 min. Moura, Heliar e Zetta com teste grátis!',
    image: '/images/bairros/stiep.webp',
    imageAlt: 'Atendimento e loja física de baterias automotivas no STIEP em Salvador',
    eta: '10 a 20 minutos',
    distanceFromStiep: 'onde fica nossa loja física (Rua Arthur Fraga, 218, Loja 01)',
    routeDescription:
      'Estamos sediados no próprio STIEP — você pode vir diretamente à nossa loja para testar sua bateria na hora ou pedir entrega gratuita no seu endereço.',
    nearbyAreas: ['Costa Azul', 'Imbuí', 'Caminho das Árvores', 'Armação', 'Boca do Rio'],
    landmarks: [
      'Rua Arthur Fraga, 218, Loja 01 (nossa sede física)',
      'Centro de Convenções e entorno da Av. Tancredo Neves',
      'Condomínios residenciais e empresariais do STIEP',
      'Acesso direto à Orla, Paralela e Costa Azul',
    ],
    localContext:
      'O STIEP é a casa da Minha Bateria Salvador. Seja para passar na nossa loja física e fazer o diagnóstico gratuito em minutos ou para receber nosso técnico na sua garagem no bairro, o atendimento é o mais rápido de toda a cidade.',
    commonScenarios: [
      'Teste gratuito de bateria e alternador presencial na loja da Rua Arthur Fraga',
      'Troca expressa em condomínios residenciais e empresariais do STIEP',
      'Instalação imediata de baterias Moura, Heliar, Zetta e Start-Stop (EFB/AGM)',
    ],
    faqs: [
      {
        question: 'Qual o endereço da loja Minha Bateria no STIEP?',
        answer:
          'Nossa loja física fica na Rua Arthur Fraga, 218, Loja 01 — STIEP, Salvador - BA (CEP 41770-095), com teste gratuito e instalação na hora.',
      },
      {
        question: 'Vocês também entregam a domicílio dentro do próprio STIEP?',
        answer:
          'Sim! Se o carro não ligar na sua garagem ou trabalho no STIEP, enviamos um técnico gratuitamente em cerca de 10 a 20 minutos.',
      },
      {
        question: 'Posso fazer o teste do alternador na loja sem compromisso?',
        answer:
          'Sim. Realizamos o teste computadorizado da bateria e do alternador sem custo para confirmar se realmente precisa trocar.',
      },
    ],
  },
  {
    slug: 'pituba',
    name: 'Pituba',
    title: 'Bateria na Pituba, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria na Pituba com saída rápida do STIEP (15 a 30 min). Entrega e instalação grátis de Moura, Heliar e Zetta com teste elétrico no local. Peça no WhatsApp!',
    image: '/images/bairros/pituba.webp',
    imageAlt: 'Orla da Pituba em Salvador atendida com entrega rápida de baterias automotivas',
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
    slug: 'itaigara',
    name: 'Itaigara',
    title: 'Bateria no Itaigara, Salvador | Entrega Grátis',
    description:
      'Disk Bateria no Itaigara com saída rápida do STIEP (15 a 25 min). Entrega e instalação grátis de Moura, Heliar e Zetta com teste no local. Peça no WhatsApp!',
    image: '/images/bairros/caminho-das-arvores.webp',
    imageAlt: 'Região do Itaigara e Caminho das Árvores em Salvador atendida pela Minha Bateria',
    eta: '15 a 25 minutos',
    distanceFromStiep: 'a poucos minutos pela Av. ACM ou Parque da Cidade',
    routeDescription:
      'Saindo do STIEP pela Av. Tancredo Neves e Av. ACM, chegamos rapidamente aos condomínios, clínicas e shoppings do Itaigara.',
    nearbyAreas: ['Pituba', 'Caminho das Árvores', 'Parque da Cidade', 'Brotas'],
    landmarks: [
      'Shopping Itaigara e Shopping Paseo',
      'Parque da Cidade e Av. Antônio Carlos Magalhães (ACM)',
      'Condomínios residenciais da Av. Paulo VI e Rua Altino Serbeto',
      'Clínicas médicas e centros comerciais do Itaigara',
    ],
    localContext:
      'O Itaigara reúne condomínios residenciais de alto padrão, shoppings e polos médicos a poucos minutos da nossa base no STIEP. Levamos baterias convencionais e Start-Stop (EFB/AGM) com instalação segura na garagem ou estacionamento.',
    commonScenarios: [
      'Troca silenciosa e limpa em garagens de condomínios do Itaigara',
      'Atendimento rápido nos estacionamentos do Shopping Paseo e Shopping Itaigara',
      'Baterias EFB e AGM para SUVs e veículos importados sem perda de configuração',
    ],
    faqs: [
      {
        question: 'Qual o prazo médio para entrega de bateria no Itaigara?',
        answer:
          'Em média de 15 a 25 minutos saindo da nossa loja no STIEP, confirmando a previsão exata pelo WhatsApp antes da saída.',
      },
      {
        question: 'Vocês atendem em estacionamento de shopping e clínica no Itaigara?',
        answer:
          'Sim. Atendemos frequentemente no Shopping Itaigara, Shopping Paseo e clínicas médicas da região com instalação gratuita no local.',
      },
      {
        question: 'A troca preserva o multimídia e o computador de bordo do carro?',
        answer:
          'Sim. Nossos técnicos realizam a substituição com procedimento seguro de preservação dos parâmetros eletrônicos do veículo.',
      },
    ],
  },
  {
    slug: 'brotas',
    name: 'Brotas',
    title: 'Bateria em Brotas, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria em Brotas, Horto Florestal e Acupe com entrega rápida e instalação grátis. Baterias Moura, Heliar e Zetta com teste no local. Chame no WhatsApp!',
    image: '/images/bairros/brotas.webp',
    imageAlt: 'Avenida arborizada em Brotas, Salvador, com atendimento de disk bateria',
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
      'Troca agendada ou emergencial em condomínios de Brotas e Cidade Jardim',
      'Carro parado em garagem ou comércio na Av. Dom João VI',
      'Verificação de fuga de corrente em veículos que ficam parados vários dias',
    ],
    faqs: [
      {
        question: 'Qual o tempo médio de entrega em Brotas e Acupe?',
        answer:
          'Em média de 20 a 35 minutos saindo da nossa loja no STIEP, confirmando sempre a previsão exata no WhatsApp antes da saída do técnico.',
      },
      {
        question: 'Vocês têm bateria Start-Stop para SUVs em Brotas?',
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
    slug: 'caminho-das-arvores',
    name: 'Caminho das Árvores',
    title: 'Bateria no Caminho das Árvores | Entrega Grátis Salvador',
    description:
      'Disk Bateria no Caminho das Árvores, Iguatemi e Tancredo Neves com saída rápida do STIEP (15 a 25 min). Instalação grátis e teste no local. Peça no WhatsApp!',
    image: '/images/bairros/caminho-das-arvores.webp',
    imageAlt: 'Av. Tancredo Neves e empresariais no Caminho das Árvores em Salvador',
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
  {
    slug: 'costa-azul',
    name: 'Costa Azul',
    title: 'Bateria no Costa Azul, Salvador | Entrega Grátis',
    description:
      'Disk Bateria no Costa Azul ao lado da nossa loja no STIEP (10 a 20 min). Entrega e instalação grátis de Moura, Heliar e Zetta com teste elétrico. Peça agora!',
    image: '/images/bairros/costa-azul.webp',
    imageAlt: 'Bairro do Costa Azul em Salvador com parque e prédios residenciais',
    eta: '10 a 20 minutos',
    distanceFromStiep: 'vizinho imediato da nossa loja no STIEP (menos de 1,5 km)',
    routeDescription:
      'O Costa Azul faz divisa direta com o STIEP — chegamos em poucos minutos ao Parque Costa Azul, Rua Arthur de Azevedo Machado e toda a orla.',
    nearbyAreas: ['STIEP', 'Armação', 'Pituba', 'Jardim Armação', 'Boca do Rio'],
    landmarks: [
      'Parque Costa Azul e Av. Octávio Mangabeira',
      'Rua Arthur de Azevedo Machado e Rua Adelaide Fernandes da Costa',
      'Condomínios residenciais próximos ao mar',
      'Acesso imediato ao STIEP e Pituba',
    ],
    localContext:
      'Vizinho imediato da nossa loja física no STIEP, o Costa Azul conta com chegada expressa e cobertura completa para carros, SUVs e picapes. A proximidade da orla exige cuidado especial com oxidação nos terminais — fazemos a limpeza técnica e o teste de alternador na hora.',
    commonScenarios: [
      'Chegada expressa em condomínios residenciais ao redor do Parque Costa Azul',
      'Limpeza de zinabre e troca preventiva em carros expostos à maresia',
      'Retirada ou teste presencial a 3 minutos na nossa loja no STIEP',
    ],
    faqs: [
      {
        question: 'Quanto tempo leva para entregar bateria no Costa Azul?',
        answer:
          'Como o Costa Azul é vizinho da nossa loja no STIEP, o técnico chega em média entre 10 e 20 minutos.',
      },
      {
        question: 'A entrega e instalação no Costa Azul têm custo?',
        answer:
          'Não! Entrega, instalação e teste do sistema elétrico são 100% gratuitos na compra da bateria à base de troca.',
      },
      {
        question: 'Qual bateria dura mais perto da praia no Costa Azul?',
        answer:
          'Recomendamos Moura (liga chumbo-prata) ou Heliar (tecnologia PowerFrame anticorrosão), ambas com até 24 meses de garantia oficial.',
      },
    ],
  },
  {
    slug: 'armacao',
    name: 'Armação',
    title: 'Bateria em Armação, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria em Armação e Jardim Armação saindo do STIEP em 10 a 25 min. Entrega e instalação grátis de Moura, Heliar e Zetta com teste no local!',
    image: '/images/bairros/armacao.webp',
    imageAlt: 'Orla de Armação em Salvador atendida com disk bateria e instalação grátis',
    eta: '10 a 25 minutos',
    distanceFromStiep: 'a cerca de 2 km da nossa loja física no STIEP',
    routeDescription:
      'Saindo do STIEP pela Av. Simon Bolívar e Av. Octávio Mangabeira, atendemos Armação e Jardim Armação com rapidez e zero taxa de entrega.',
    nearbyAreas: ['Jardim Armação', 'Costa Azul', 'STIEP', 'Boca do Rio'],
    landmarks: [
      'Av. Octávio Mangabeira e Orla de Armação',
      'Av. Simon Bolívar e condomínios do Jardim Armação',
      'Entorno do Centro de Convenções e clubes da orla',
      'Comércios, restaurantes e estacionamentos de Armação',
    ],
    localContext:
      'Armação e Jardim Armação ficam a poucos minutos da nossa base no STIEP. Atendemos diariamente moradores de condomínios na Av. Simon Bolívar e motoristas na orla com estoque pronto de baterias Moura, Heliar, Zetta e Start-Stop.',
    commonScenarios: [
      'Atendimento rápido nos condomínios do Jardim Armação e Av. Simon Bolívar',
      'Socorro imediato na orla de Armação sem precisar de guincho',
      'Teste gratuito do alternador antes de confirmar a substituição da bateria',
    ],
    faqs: [
      {
        question: 'Vocês atendem também o Jardim Armação?',
        answer:
          'Sim! Atendemos todo o Jardim Armação e a orla de Armação com chegada média de 10 a 25 minutos saindo do STIEP.',
      },
      {
        question: 'Posso pagar no cartão parcelado na entrega em Armação?',
        answer:
          'Sim. Levamos a maquininha até você e o pagamento é feito somente após a instalação e o teste aprovado.',
      },
      {
        question: 'Vocês aceitam minha bateria usada na troca?',
        answer:
          'Sim, trabalhamos com condições especiais à base de troca (devolução da bateria usada/casco), com descarte ambientalmente correto.',
      },
    ],
  },
  {
    slug: 'boca-do-rio',
    name: 'Boca do Rio',
    title: 'Bateria na Boca do Rio, Salvador | Entrega Grátis',
    description:
      'Disk Bateria na Boca do Rio saindo do STIEP em 10 a 25 min. Entrega e instalação grátis de Moura, Heliar e Zetta com teste elétrico no local. Peça agora!',
    image: '/images/bairros/boca-do-rio.webp',
    imageAlt: 'Orla da Boca do Rio em Salvador com ciclovia e coqueiros',
    eta: '10 a 25 minutos',
    distanceFromStiep: 'vizinha ao STIEP pela Av. Jorge Amado e Orla',
    routeDescription:
      'Saindo do STIEP pela Av. Jorge Amado ou pela Orla, chegamos rapidamente a toda a Boca do Rio, Centro de Convenções e Av. Octávio Mangabeira.',
    nearbyAreas: ['Imbuí', 'STIEP', 'Armação', 'Marback', 'Patamares'],
    landmarks: [
      'Centro de Convenções Salvador (Boca do Rio)',
      'Av. Jorge Amado e Rua Abelardo Andrade de Carvalho',
      'Orla da Boca do Rio e Av. Octávio Mangabeira',
      'Condomínios do Marback e entorno da Paralela',
    ],
    localContext:
      'A Boca do Rio fica colada ao STIEP e ao Imbuí, garantindo um dos atendimentos mais ágeis da Minha Bateria Salvador. Seja na garagem de casa, na Av. Jorge Amado ou saindo de um evento no Centro de Convenções, levamos a bateria certa até você.',
    commonScenarios: [
      'Socorro rápido no estacionamento do Centro de Convenções e restaurantes da orla',
      'Troca de bateria em domicílio na Av. Jorge Amado e Marback',
      'Atendimento para carros de passeio, aplicativos, SUVs e utilitários',
    ],
    faqs: [
      {
        question: 'Quanto tempo demora o disk bateria na Boca do Rio?',
        answer:
          'Em média de 10 a 25 minutos saindo da nossa loja física no STIEP, bem ao lado da Boca do Rio.',
      },
      {
        question: 'Vocês atendem motoristas de aplicativo na Boca do Rio?',
        answer:
          'Sim! Temos opções de ótimo custo-benefício como Zetta (Grupo Moura) e linhas reforçadas Moura e Heliar com troca super rápida para você voltar a rodar.',
      },
      {
        question: 'A instalação é gratuita mesmo se o carro estiver na rua?',
        answer:
          'Sim, entregamos e instalamos gratuitamente onde seu veículo estiver estacionado com segurança na Boca do Rio.',
      },
    ],
  },
  {
    slug: 'imbui',
    name: 'Imbuí',
    title: 'Bateria no Imbuí, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria no Imbuí com saída expressa do STIEP (10 a 25 min). Entrega e instalação grátis de Moura, Heliar e Zetta com teste elétrico no local. Peça agora!',
    image: '/images/bairros/imbui.webp',
    imageAlt: 'Avenida arborizada no bairro do Imbuí em Salvador com torres residenciais',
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
          'Trabalhamos com Moura, Heliar, Zetta (2ª linha Moura), Onbat e Kondor para carros, SUVs, utilitários e veículos Start-Stop.',
      },
    ],
  },
  {
    slug: 'patamares',
    name: 'Patamares',
    title: 'Bateria em Patamares, Salvador | Entrega Grátis',
    description:
      'Disk Bateria em Patamares e Pinto de Aguiar com entrega rápida e instalação grátis. Baterias Moura, Heliar e Zetta com teste no local. Peça no WhatsApp!',
    image: '/images/bairros/patamares.webp',
    imageAlt: 'Avenida arborizada e condomínios em Patamares, Salvador',
    eta: '15 a 30 minutos',
    distanceFromStiep: 'com acesso direto pela Av. Paralela ou Orla',
    routeDescription:
      'Saindo do STIEP pela Av. Paralela (saída Pinto de Aguiar) ou pela Orla, chegamos rapidamente aos condomínios residenciais e faculdades de Patamares.',
    nearbyAreas: ['Piatã', 'Paralela', 'Boca do Rio', 'Jaguaribe', 'Alphaville Salvador'],
    landmarks: [
      'Av. Pinto de Aguiar e Parque de Pituaçu',
      'Condomínios horizontais e torres residenciais de Patamares',
      'Orla de Patamares e Av. Octávio Mangabeira',
      'Faculdades e centros comerciais ao longo da Pinto de Aguiar',
    ],
    localContext:
      'Patamares combina condomínios fechados cercados de área verde e acesso direto à Orla e à Paralela. Nossa equipe atende na sua garagem com agendamento ou urgência, levando baterias convencionais e Start-Stop (EFB/AGM) com instalação gratuita.',
    commonScenarios: [
      'Atendimento em condomínios fechados ao longo da Av. Pinto de Aguiar',
      'Troca de bateria EFB e AGM em SUVs e carros automáticos',
      'Teste completo de bateria e alternador antes da troca',
    ],
    faqs: [
      {
        question: 'Vocês entram em condomínios fechados em Patamares?',
        answer:
          'Sim! Enviamos o nome e dados do técnico pelo WhatsApp para você liberar na portaria e realizamos a instalação na sua garagem.',
      },
      {
        question: 'Quanto tempo leva a entrega em Patamares?',
        answer:
          'Em média de 15 a 30 minutos saindo da nossa loja no STIEP pela Paralela ou Orla.',
      },
      {
        question: 'A entrega e instalação em Patamares são realmente grátis?',
        answer:
          'Sim, sem nenhuma taxa extra de deslocamento na compra da bateria à base de troca.',
      },
    ],
  },
  {
    slug: 'piata',
    name: 'Piatã',
    title: 'Bateria em Piatã, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria em Piatã, Jaguaribe e Av. Orlando Gomes com entrega rápida e instalação grátis. Moura, Heliar e Zetta com garantia oficial. Peça agora!',
    image: '/images/bairros/itapua.webp',
    imageAlt: 'Orla norte de Piatã e Itapuã em Salvador atendida pela Minha Bateria',
    eta: '20 a 40 minutos',
    distanceFromStiep: 'pela Av. Paralela (Orlando Gomes) ou Orla',
    routeDescription:
      'Acessamos Piatã rapidamente pela Av. Paralela (via Av. Orlando Gomes) ou pela Av. Octávio Mangabeira, atendendo condomínios, orla e comércios locais.',
    nearbyAreas: ['Jaguaribe', 'Patamares', 'Itapuã', 'Bairro da Paz', 'Paralela'],
    landmarks: [
      'Av. Orlando Gomes e Av. Octávio Mangabeira',
      'Praia de Piatã e Praia de Jaguaribe',
      'Condomínios residenciais e centros universitários da região',
      'Acesso direto à Av. Paralela',
    ],
    localContext:
      'Em Piatã e Jaguaribe, a maresia constante e o calor litorâneo aceleram o desgaste natural das baterias. Levamos até o seu condomínio ou local de parada baterias lacradas de fábrica com alta resistência à corrosão e teste elétrico incluso.',
    commonScenarios: [
      'Troca em condomínios ao longo da Av. Orlando Gomes e orla de Piatã',
      'Carro que não dá partida após ficar estacionado próximo à praia',
      'Substituição preventiva com limpeza de terminais e teste de carga',
    ],
    faqs: [
      {
        question: 'Vocês entregam grátis em Piatã e Jaguaribe?',
        answer:
          'Sim! Entregamos e instalamos gratuitamente em Piatã, Jaguaribe e toda a extensão da Av. Orlando Gomes.',
      },
      {
        question: 'Qual o tempo médio de chegada em Piatã?',
        answer:
          'Em média de 20 a 40 minutos saindo da nossa base no STIEP pela Paralela ou pela Orla.',
      },
      {
        question: 'Quais marcas vocês levam para Piatã?',
        answer:
          'Levamos Moura, Heliar, Zetta, Onbat e Kondor, confirmando antes no WhatsApp a amperagem exata do seu veículo.',
      },
    ],
  },
  {
    slug: 'itapua',
    name: 'Itapuã',
    title: 'Bateria em Itapuã, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria em Itapuã, Piatã e Stella Maris com entrega rápida e instalação grátis. Baterias Moura, Heliar e Zetta com garantia oficial. Peça no WhatsApp!',
    image: '/images/bairros/itapua.webp',
    imageAlt: 'Farol de Itapuã e orla em Salvador com atendimento de entrega de baterias',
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
        question: 'Qual bateria resiste melhor à maresia de Itapuã?',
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
    slug: 'barra',
    name: 'Barra',
    title: 'Bateria na Barra, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria na Barra, Graça, Vitória e Ondina com entrega rápida e instalação grátis. Moura, Heliar e Zetta com teste elétrico no local. Peça pelo WhatsApp!',
    image: '/images/bairros/barra.webp',
    imageAlt: 'Farol da Barra e Av. Oceânica em Salvador atendidos pela Minha Bateria',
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
    slug: 'graca',
    name: 'Graça',
    title: 'Bateria na Graça, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria na Graça, Canela e Corredor da Vitória com entrega rápida e instalação grátis. Moura, Heliar e Zetta com teste no local. Chame no WhatsApp!',
    image: '/images/bairros/rio-vermelho.webp',
    imageAlt: 'Atendimento de entrega de baterias automotivas na Graça e região em Salvador',
    eta: '25 a 40 minutos',
    distanceFromStiep: 'pela Av. ACM, Vasco da Gama ou Garibaldi',
    routeDescription:
      'Chegamos à Graça rapidamente pela Av. Vasco da Gama ou Av. Anita Garibaldi, atendendo prédios residenciais, clínicas e vias tradicionais do bairro.',
    nearbyAreas: ['Barra', 'Vitória', 'Canela', 'Federação', 'Ondina'],
    landmarks: [
      'Av. Princesa Leopoldina e Rua da Graça',
      'Largo da Graça e entorno da Av. Euclydes da Cunha',
      'Clínicas, hospitais e universidades do Canela',
      'Acesso imediato à Barra e ao Corredor da Vitória',
    ],
    localContext:
      'A Graça é um dos bairros residenciais mais tradicionais de Salvador, com muitos edifícios com garagens cobertas e veículos que muitas vezes rodam trajetos curtos durante a semana — cenário típico em que a bateria perde carga mais rápido.',
    commonScenarios: [
      'Veículo que roda poucos quilômetros por semana e não dá partida na garagem',
      'Troca de bateria em prédios residenciais da Rua da Graça e Princesa Leopoldina',
      'Instalação de baterias Start-Stop (EFB/AGM) com preservação de memória',
    ],
    faqs: [
      {
        question: 'Vocês atendem dentro das garagens de prédios na Graça?',
        answer:
          'Sim! Nosso técnico vai até a sua vaga no prédio, testa a bateria e o alternador e faz a troca limpa no próprio local.',
      },
      {
        question: 'Quanto tempo demora a entrega na Graça?',
        answer:
          'Em média de 25 a 40 minutos saindo da nossa loja no STIEP, sempre confirmando o horário pelo WhatsApp.',
      },
      {
        question: 'Se o problema não for a bateria, pago pelo teste?',
        answer:
          'Realizamos o diagnóstico com analisador digital antes da troca para garantir que você só troque a bateria se ela realmente estiver sem carga útil.',
      },
    ],
  },
  {
    slug: 'vitoria',
    name: 'Vitória',
    title: 'Bateria no Corredor da Vitória | Entrega Grátis Salvador',
    description:
      'Disk Bateria no Corredor da Vitória e Campo Grande com entrega rápida e instalação grátis. Baterias Moura, Heliar e Start-Stop com teste no local!',
    image: '/images/bairros/brotas.webp',
    imageAlt: 'Avenida arborizada no Corredor da Vitória em Salvador',
    eta: '25 a 45 minutos',
    distanceFromStiep: 'com rota via Av. ACM / Vasco da Gama / Canela',
    routeDescription:
      'Atendemos todo o Corredor da Vitória, Largo da Vitória, Campo Grande e Canela com equipe técnica preparada para veículos nacionais e importados.',
    nearbyAreas: ['Graça', 'Barra', 'Canela', 'Campo Grande', 'Garcia'],
    landmarks: [
      'Av. Sete de Setembro (Corredor da Vitória)',
      'Largo da Vitória e entorno da Baía de Todos-os-Santos',
      'Edifícios residenciais de alto padrão e museus da Vitória',
      'Praça do Campo Grande e Canela',
    ],
    localContext:
      'O Corredor da Vitória concentra edifícios de alto padrão e uma frota grande de SUVs e veículos premium importados com tecnologia Start-Stop (AGM e EFB). Nossa equipe realiza a troca no subsolo do prédio mantendo todas as configurações eletrônicas intactas.',
    commonScenarios: [
      'Troca especializada de baterias AGM e EFB para veículos importados e SUVs',
      'Atendimento discreto e pontual em garagens do Corredor da Vitória',
      'Teste digital de sistema elétrico e alternador inteligente no local',
    ],
    faqs: [
      {
        question: 'Vocês trabalham com baterias AGM para carros importados na Vitória?',
        answer:
          'Sim! Temos baterias Moura e Heliar AGM e EFB de alta performance (60Ah, 70Ah, 72Ah, 80Ah e 92Ah) sob consulta para BMW, Mercedes, Audi, Volvo, Jeep e outros.',
      },
      {
        question: 'A entrega e instalação no Corredor da Vitória têm taxa?',
        answer:
          'Não. A entrega, o teste elétrico e a instalação técnica são gratuitos na compra da bateria à base de troca.',
      },
      {
        question: 'Emitem nota fiscal e certificado de garantia oficial?',
        answer:
          'Sim, todas as baterias acompanham nota fiscal e certificado de garantia nacional de fábrica de até 24 meses.',
      },
    ],
  },
  {
    slug: 'ondina',
    name: 'Ondina',
    title: 'Bateria em Ondina, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria em Ondina, Av. Oceânica e Garibaldi com entrega rápida e instalação grátis. Moura, Heliar e Zetta com teste no local. Peça no WhatsApp!',
    image: '/images/bairros/barra.webp',
    imageAlt: 'Orla de Ondina e Barra em Salvador com atendimento de troca de bateria',
    eta: '25 a 40 minutos',
    distanceFromStiep: 'pela Orla (Rio Vermelho) ou Av. Anita Garibaldi',
    routeDescription:
      'Chegamos a Ondina rapidamente pela Orla ou pela Av. Anita Garibaldi, atendendo hotéis, condomínios, campus da UFBA e entorno da Av. Oceânica.',
    nearbyAreas: ['Barra', 'Rio Vermelho', 'Federação', 'Graça', 'Garibaldi'],
    landmarks: [
      'Av. Oceânica e orla de Ondina',
      'Campus UFBA Ondina e Av. Adhemar de Barros',
      'Av. Anita Garibaldi e clínicas da região',
      'Hotéis, flats e condomínios beira-mar de Ondina',
    ],
    localContext:
      'Em Ondina, atendemos desde moradores e estudantes na região da UFBA até hóspedes e carros de locadora parados em hotéis na Av. Oceânica. Levamos a bateria correta e fazemos a instalação completa sem custo de deslocamento.',
    commonScenarios: [
      'Socorro rápido no Campus da UFBA ou estacionamentos da Av. Adhemar de Barros',
      'Troca de bateria em condomínios, flats e hotéis na Av. Oceânica',
      'Proteção contra maresia com limpeza de polos e marcas de primeira linha',
    ],
    faqs: [
      {
        question: 'Vocês atendem no Campus da UFBA em Ondina?',
        answer:
          'Sim! Atendemos frequentemente carros parados nos estacionamentos da UFBA Ondina e ruas próximas com entrega e instalação gratuitas.',
      },
      {
        question: 'Qual o tempo médio de chegada em Ondina?',
        answer:
          'Em média de 25 a 40 minutos saindo da nossa loja no STIEP, conforme o fluxo na Orla ou Garibaldi.',
      },
      {
        question: 'Posso pagar via Pix na hora da entrega em Ondina?',
        answer:
          'Sim, aceitamos Pix, cartão de crédito parcelado, débito e dinheiro somente após a bateria instalada e testada.',
      },
    ],
  },
  {
    slug: 'rio-vermelho',
    name: 'Rio Vermelho',
    title: 'Bateria no Rio Vermelho, Salvador | Entrega Grátis',
    description:
      'Disk Bateria no Rio Vermelho, Amaralina e Federação com entrega rápida e instalação grátis. Moura, Heliar e Zetta com teste elétrico no local. Peça agora!',
    image: '/images/bairros/rio-vermelho.webp',
    imageAlt: 'Orla do Rio Vermelho em Salvador atendida com disk bateria e instalação grátis',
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
    slug: 'cabula',
    name: 'Cabula',
    title: 'Bateria no Cabula, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria no Cabula, Silveira Martins e Narandiba com entrega rápida saindo do STIEP (15 a 30 min). Instalação grátis e teste no local. Peça agora!',
    image: '/images/bairros/imbui.webp',
    imageAlt: 'Corredor urbano do Cabula e Imbuí em Salvador atendido pela Minha Bateria',
    eta: '15 a 30 minutos',
    distanceFromStiep: 'a poucos minutos pela Paralela / Av. Silveira Martins',
    routeDescription:
      'Saindo do STIEP pela Paralela e Av. Edgar Santos ou Av. Silveira Martins, chegamos rapidamente ao Cabula, Resgate, Doron, Narandiba e Saboeiro.',
    nearbyAreas: ['Resgate', 'Narandiba', 'Doron', 'Saboeiro', 'Imbuí'],
    landmarks: [
      'Rua Silveira Martins e Shopping Bela Vista',
      'Hospital Roberto Santos e UNEB (Cabula)',
      'Condomínios do Resgate, Saboeiro e Cabula VI',
      'Acesso rápido pela Av. Paralela e Rótula do Abacaxi',
    ],
    localContext:
      'O Cabula fica muito próximo da nossa loja no STIEP, facilitando entregas rápidas tanto nos condomínios da Rua Silveira Martins e Resgate quanto no entorno do Shopping Bela Vista, UNEB e Hospital Roberto Santos.',
    commonScenarios: [
      'Atendimento ágil em condomínios do Cabula, Resgate e Saboeiro',
      'Socorro rápido no Shopping Bela Vista e entorno da Rua Silveira Martins',
      'Opções econômicas (Zetta) e primeira linha (Moura e Heliar) à pronta entrega',
    ],
    faqs: [
      {
        question: 'Quanto tempo leva para entregar bateria no Cabula?',
        answer:
          'Por estarmos próximos no STIEP, o tempo médio de chegada no Cabula é de 15 a 30 minutos.',
      },
      {
        question: 'Vocês atendem Resgate, Saboeiro e Shopping Bela Vista?',
        answer:
          'Sim! Cobrimos todo o Cabula, Resgate, Saboeiro, Narandiba, Doron e Shopping Bela Vista com entrega e instalação gratuitas.',
      },
      {
        question: 'Vocês têm opções mais econômicas com garantia para carros 60Ah?',
        answer:
          'Sim. Além da Moura e Heliar, trabalhamos com Zetta (2ª linha Moura com 18 meses de garantia), Onbat e Kondor à base de troca.',
      },
    ],
  },
  {
    slug: 'horto-florestal',
    name: 'Horto Florestal',
    title: 'Bateria no Horto Florestal | Entrega Grátis Salvador',
    description:
      'Disk Bateria no Horto Florestal, Salvador com entrega rápida e instalação grátis. Especialistas em baterias Start-Stop (EFB/AGM), Moura e Heliar!',
    image: '/images/bairros/patamares.webp',
    imageAlt: 'Condomínios residenciais cercados de área verde no Horto Florestal em Salvador',
    eta: '20 a 35 minutos',
    distanceFromStiep: 'via Av. ACM e Av. Waldemar Falcão',
    routeDescription:
      'Saindo do STIEP pela Av. ACM e Av. Juracy Magalhães / Waldemar Falcão, atendemos todos os condomínios residenciais do Horto Florestal e Cidade Jardim.',
    nearbyAreas: ['Brotas', 'Cidade Jardim', 'Candeal', 'Rio Vermelho', 'Itaigara'],
    landmarks: [
      'Av. Santa Luzia e Rua Waldemar Falcão',
      'Condomínios residenciais de alto padrão do Horto Florestal',
      'Entorno da Cidade Jardim e Candeal',
      'Acesso pela Av. Juracy Magalhães Júnior',
    ],
    localContext:
      'O Horto Florestal concentra veículos modernos, SUVs e importados com alta demanda elétrica e sistema Start-Stop. Nossa equipe realiza a troca limpa na garagem do seu condomínio com baterias originais EFB e AGM e teste eletrônico completo.',
    commonScenarios: [
      'Troca especializada de baterias Start-Stop (Moura/Heliar EFB e AGM)',
      'Atendimento agendado ou imediato na garagem do condomínio no Horto',
      'Preservação total da central eletrônica, multimídia e módulos do veículo',
    ],
    faqs: [
      {
        question: 'Vocês têm baterias EFB e AGM para SUVs e importados no Horto Florestal?',
        answer:
          'Sim! Mantemos pronta entrega de baterias Moura e Heliar EFB e AGM para Jeep, Volvo, BMW, Mercedes, Audi, Toyota, VW e outros modelos.',
      },
      {
        question: 'Como funciona a entrada do técnico nos condomínios do Horto?',
        answer:
          'Antes da saída enviamos nome completo, documento e placa do veículo de atendimento pelo WhatsApp para facilitar sua liberação na portaria.',
      },
      {
        question: 'A entrega e instalação no Horto Florestal são gratuitas?',
        answer:
          'Sim, 100% gratuitas na compra da bateria à base de troca, incluindo teste computadorizado de bateria e alternador.',
      },
    ],
  },
  {
    slug: 'paralela',
    name: 'Paralela',
    title: 'Bateria na Paralela, Salvador | Entrega e Instalação Grátis',
    description:
      'Disk Bateria na Av. Paralela, Alphaville, Patamares e Trobogy com entrega rápida e instalação grátis. Moura, Heliar e Zetta com teste no local. Peça no WhatsApp!',
    image: '/images/bairros/paralela.webp',
    imageAlt: 'Avenida Paralela em Salvador com área verde e torres empresariais',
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
    slug: 'stella-maris',
    name: 'Stella Maris',
    title: 'Bateria em Stella Maris, Salvador | Entrega Grátis',
    description:
      'Disk Bateria em Stella Maris e Praia do Flamengo com entrega rápida e instalação grátis. Baterias Moura, Heliar e Zetta com garantia oficial. Peça agora!',
    image: '/images/bairros/armacao.webp',
    imageAlt: 'Orla de Stella Maris e litoral norte de Salvador atendidos pela Minha Bateria',
    eta: '25 a 45 minutos',
    distanceFromStiep: 'com acesso direto pela Av. Paralela / Aeroporto',
    routeDescription:
      'Seguindo pela Av. Paralela até o acesso de Stella Maris e Alameda Dilson Jatahy Fonseca, atendemos toda a região de Stella Maris e Praia do Flamengo.',
    nearbyAreas: ['Praia do Flamengo', 'Itapuã', 'Aeroporto', 'Piatã'],
    landmarks: [
      'Alameda Dilson Jatahy Fonseca e Praia de Stella Maris',
      'Condomínios fechados de casas e apartamentos de Stella Maris',
      'Praia do Flamengo e entorno do Aeroporto de Salvador',
      'Hotéis, resorts e restaurantes da região litorânea',
    ],
    localContext:
      'Stella Maris e Praia do Flamengo são bairros litorâneos com forte incidência de maresia e vento salino. Nossa equipe entrega e instala baterias resistentes de primeira linha diretamente no seu condomínio, com limpeza dos terminais e teste de alternador incluso.',
    commonScenarios: [
      'Troca de bateria em condomínios fechados de Stella Maris e Praia do Flamengo',
      'Carros que ficam parados no fim de semana ou próximos à praia',
      'Atendimento rápido próximo ao Aeroporto de Salvador',
    ],
    faqs: [
      {
        question: 'Vocês entregam gratuitamente em Stella Maris e Praia do Flamengo?',
        answer:
          'Sim! Stella Maris e Praia do Flamengo estão dentro da nossa área de entrega e instalação gratuita em Salvador.',
      },
      {
        question: 'Qual o tempo médio de chegada em Stella Maris?',
        answer:
          'Em média de 25 a 45 minutos saindo da nossa loja no STIEP pela Av. Paralela, confirmando a previsão antes da saída.',
      },
      {
        question: 'Qual bateria vocês indicam para quem mora em Stella Maris?',
        answer:
          'Pela maresia intensa da região, indicamos Moura ou Heliar (com grade PowerFrame anticorrosão), ambas com até 24 meses de garantia oficial.',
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
