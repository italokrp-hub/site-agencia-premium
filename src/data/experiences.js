/**
 * Arquivo auxiliar de metadados de experiências para enriquecer a apresentação visual.
 * IMPORTANTE: Não contém preços. Apenas aponta para os IDs do catalog.js como fonte da verdade.
 */

export const experienceStyles = [
  {
    id: 'aventura',
    label: 'Aventura',
    icon: '🏄',
    description: 'Dunas, buggy, trilhas e adrenalina pura',
    image: '/images/tours/passeio-leste.webp',
    tags: ['buggy', 'quadriciclo', 'utv'],
    relatedCatalogIds: ['tour-leste-private', 'tour-oeste-private', 'tour-utv'],
    color: 'from-amber-600 to-orange-700',
  },
  {
    id: 'relaxamento',
    label: 'Relaxamento',
    icon: '🌅',
    description: 'Lagoas cristalinas, pôr do sol e paz',
    image: '/images/tours/passeio-oeste.webp',
    tags: ['compartilhado', 'jardineira'],
    relatedCatalogIds: ['tour-leste-shared', 'tour-oeste-shared'],
    color: 'from-cyan-600 to-teal-700',
  },
  {
    id: 'exclusividade',
    label: 'Exclusividade',
    icon: '✨',
    description: 'Privativo, conforto total e personalização',
    image: '/images/transfer-4x4-dunas.webp',
    tags: ['sw4', 'hilux', 'privativo'],
    relatedCatalogIds: ['tour-leste-private', 'tour-oeste-private', 'fortaleza', 'cruz'],
    color: 'from-amber-700 to-yellow-600',
  },
  {
    id: 'romance',
    label: 'Romance',
    icon: '🌹',
    description: 'Lua de mel e momentos inesquecíveis a dois',
    image: '/images/hero-dunas.webp',
    tags: ['privativo', 'buggy', 'pordosol'],
    relatedCatalogIds: ['tour-leste-private', 'tour-oeste-private'],
    color: 'from-rose-600 to-pink-700',
  },
  {
    id: 'familia',
    label: 'Família',
    icon: '👨‍👩‍👧',
    description: 'Conforto e segurança para toda a família',
    image: '/images/experiences/familia.webp',
    tags: ['sw4', 'jardineira', 'compartilhado'],
    relatedCatalogIds: ['tour-leste-shared', 'tour-oeste-shared', 'fortaleza', 'jijoca'],
    color: 'from-emerald-600 to-teal-700',
  },
  {
    id: 'premium',
    label: 'Premium',
    icon: '🚁',
    description: 'Helicóptero, UTV e experiências únicas',
    image: '/images/voo-helicoptero-jeri.webp',
    tags: ['helicoptero', 'utv', 'vip'],
    relatedCatalogIds: ['tour-helicoptero', 'tour-utv'],
    color: 'from-slate-700 to-gray-900',
  },
];

export const mapDestinations = [
  {
    id: 'jeri-centro',
    name: 'Jericoacoara',
    description: 'O coração do paraíso. Ruas de areia, dunas e a famosa Pedra Furada.',
    x: 50,
    y: 48,
    relatedCatalogIds: [],
    image: '/images/hero-dunas.webp',
  },
  {
    id: 'lagoa-paraiso',
    name: 'Lagoa do Paraíso',
    description: 'Águas cristalinas esverdeadas cercadas por coqueiros. Uma das mais belas do Ceará.',
    x: 70,
    y: 55,
    relatedCatalogIds: ['tour-leste-private', 'tour-leste-shared'],
    image: '/images/tours/passeio-leste.webp',
  },
  {
    id: 'buraco-azul',
    name: 'Buraco Azul',
    description: 'Fenômeno natural único: uma espécie de "buraco" de águas azuis profundas na lagoa.',
    x: 75,
    y: 45,
    relatedCatalogIds: ['tour-leste-private', 'tour-leste-shared'],
    image: '/images/tours/passeio-leste.webp',
  },
  {
    id: 'lagoa-tatajuba',
    name: 'Lagoa da Tatajuba',
    description: 'Tirolesa, toboágua e esquibunda sobre a lagoa. Aventura e diversão garantidas.',
    x: 25,
    y: 40,
    relatedCatalogIds: ['tour-oeste-private', 'tour-oeste-shared'],
    image: '/images/tours/passeio-oeste.webp',
  },
  {
    id: 'arvore-preguica',
    name: 'Árvore da Preguiça',
    description: 'Icônica árvore inclinada sobre o mar, símbolo de Jericoacoara.',
    x: 60,
    y: 35,
    relatedCatalogIds: ['tour-leste-private', 'tour-leste-shared'],
    image: '/images/tours/passeio-leste.webp',
  },
  {
    id: 'prea',
    name: 'Preá',
    description: 'Vilarejo vizinho famoso pelo kitesurf e paisagens selvagens.',
    x: 82,
    y: 60,
    relatedCatalogIds: ['prea'],
    image: '/images/experiences/familia.webp',
  },
];

export const trustItems = [
  {
    icon: '⏰',
    title: 'Atendimento 24 horas',
    description: 'Suporte via WhatsApp disponível todos os dias da semana, a qualquer hora.',
  },
  {
    icon: '🛡️',
    title: 'Motoristas Credenciados',
    description: 'Equipe de guias e motoristas credenciados, experientes e selecionados.',
  },
  {
    icon: '💎',
    title: 'Experiências Personalizadas',
    description: 'Cada roteiro é pensado para você com segurança e conforto total.',
  },
  {
    icon: '💳',
    title: 'Pagamento Seguro & Flexível',
    description: 'Parcele em até 10x no cartão ou ganhe 5% OFF no PIX com reserva 100% garantida.',
  },
  {
    icon: '📍',
    title: 'Suporte na Viagem',
    description: 'Agência segura acompanhando você do transfer até o último passeio.',
  },
  {
    icon: '✅',
    title: 'Cadastur Regularizado',
    description: 'Agência confiável e regularizada: CNPJ 51.790.615/0001-08.',
  },
];

export const faqItems = [
  {
    question: 'Qual o transfer mais barato para Jericoacoara?',
    answer: 'O transfer mais barato para Jericoacoara é a opção compartilhada de ônibus/van regular (a partir de R$ 175,00 por pessoa de Fortaleza) ou a jardineira compartilhada saindo de Jijoca (a partir de R$ 60,00 por pessoa). É a alternativa mais econômica com total segurança, ar-condicionado e suporte 24h.',
  },
  {
    question: 'Como funciona o transfer compartilhado mais econômico?',
    answer: 'No transfer compartilhado mais econômico, você viaja em veículos modernos (vans, ônibus ou 4x4 de apoio) dividindo o trajeto com outros viajantes. Garantimos a opção de melhor custo-benefício com motoristas credenciados, pontualidade e desembarque seguro na vila de Jeri.',
  },
  {
    question: 'É seguro e confiável reservar passeios e transfer com antecedência?',
    answer: 'Sim, é 100% seguro e muito recomendado! Nossa agência é cadastrada no Cadastur (CNPJ 51.790.615/0001-08), com mais de milhares de clientes atendidos. Sua reserva é 100% garantida, com motoristas credenciados, suporte via WhatsApp antes e durante a viagem, além de pagamentos protegidos.',
  },
  {
    question: 'Como funciona a reserva?',
    answer: 'É simples! Escolha o serviço, preencha o formulário com seus dados, data e horário, e escolha a forma de pagamento. Você pode pagar um sinal de 50% online e o restante no embarque, ou pagar 100% com 5% de desconto no PIX.',
  },
  {
    question: 'Posso pagar via PIX?',
    answer: 'Sim! Aceitamos PIX com geração de QR Code direto pelo site. É a forma mais rápida e com desconto especial de 5% sobre o valor total.',
  },
  {
    question: 'Existe desconto no PIX?',
    answer: 'Sim! Oferecemos 5% de desconto para pagamentos realizados via PIX. O desconto é aplicado automaticamente no checkout.',
  },
  {
    question: 'Os passeios são compartilhados ou privativos?',
    answer: 'Oferecemos as duas modalidades! Os passeios compartilhados (Jardineira) são a opção mais econômica e com excelente custo-benefício. Os privativos garantem exclusividade, com opções de Buggy, Quadriciclo, SW4 e Jardineira.',
  },
  {
    question: 'O transfer busca no aeroporto?',
    answer: 'Sim! Realizamos transfer do Aeroporto de Fortaleza, do Aeroporto Regional de Cruz (SBJE) e de Jijoca diretamente para Jericoacoara. Também fazemos o trajeto inverso.',
  },
  {
    question: 'Posso personalizar meu roteiro?',
    answer: 'Com certeza! Além dos passeios pré-definidos, oferecemos roteiros personalizados. Entre em contato pelo WhatsApp e nossos especialistas montarão a experiência ideal para você com a melhor relação custo-benefício.',
  },
  {
    question: 'Como funciona o pagamento do sinal?',
    answer: 'Você pode optar por pagar 50% do valor como sinal online (via PIX ou cartão de crédito em até 10x) e o restante de 50% diretamente ao motorista credenciado no dia do embarque.',
  },
  {
    question: 'O passeio de Helicóptero pode ser reservado online?',
    answer: 'O passeio de Helicóptero e o de UTV são experiências premium que devem ser consultadas diretamente via WhatsApp para verificar disponibilidade e condições especiais com o melhor preço.',
  },
  {
    question: 'Crianças e bebês podem viajar no colo no transporte?',
    answer: 'Não. Em cumprimento às normas do CONTRAN/CTB e órgãos fiscalizadores, é estritamente proibido o transporte de crianças ou bebês no colo. Toda criança, independentemente da idade, ocupa um assento individual no veículo e deve utilizar o dispositivo de retenção adequado (bebê conforto, cadeirinha ou assento de elevação), disponibilizado mediante solicitação prévia no ato da reserva.',
  },
  {
    question: 'Como funcionam as isenções nos Beach Clubs e atrativos (Lagun Beach, Buraco Azul e Alchymist)?',
    answer: 'As isenções aplicam-se exclusivamente aos ingressos de entrada em atrativos específicos (não ao transporte): Lagun Beach e Buraco Azul (Caiçara - Cruz/CE) oferecem isenção de entrada para crianças (geralmente até 10 anos), idosos acima de 60 anos e PCD, mediante comprovação. Já o Alchymist Beach Club (Lagoa do Paraíso) NÃO possui isenção de entrada e cobra ingresso conforme tabela própria.',
  },
  {
    question: 'Qual o valor da Taxa de Turismo Sustentável (TTS) e quem tem direito à isenção?',
    answer: 'O valor padrão da TTS da Vila de Jericoacoara é de R$ 41,50 por pessoa (válido por até 10 dias). Têm direito à isenção pela legislação municipal de Jijoca: crianças até 12 anos, idosos acima de 60 anos, PCD (com laudo médico), moradores de Jijoca e familiares diretos, trabalhadores/prestadores de serviço com vínculo comprovado e proprietários de imóveis/estabelecimentos na vila. O pagamento ou solicitação de isenção (com documento oficial com foto e comprovantes) deve ser feito no site oficial da Prefeitura de Jijoca ou nos postos fiscais de entrada.',
  },
];
