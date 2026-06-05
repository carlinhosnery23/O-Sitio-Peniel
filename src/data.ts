import { GalleryImage, Review, LandingSettings, VideoSettings } from './types';

export const DEFAULT_SETTINGS: LandingSettings = {
  instagramUrl: 'https://www.instagram.com/sitiopeniel_ni',
  googleReviewUrl: 'https://g.page/r/CTaXWXmitRXwEAE/review',
  whatsappNumber: '5521979499598', // Direct WhatsApp line
  googleRatingStars: 4.9,
  googleReviewCount: 142,
};

export const DEFAULT_VIDEOS: VideoSettings = {
  // Real high-quality representation links or templates
  videoHorizontalUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder
  videoVerticalUrl: 'https://www.instagram.com/reel/C8C8a2DoxXx/embed/', // Embed vertical sample style
  horizontalType: 'url',
  verticalType: 'url'
};

export const DEFAULT_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Roberta Silva',
    role: 'Casamento Realizado',
    rating: 5,
    text: 'Realizei meu casamento no Sítio Peniel e foi simplesmente mágico! O espaço para a cerimônia ao ar livre é belíssimo, e o salão de festas abrigou todos os convidados com muito conforto. A piscina valorizou muito as fotos. Super recomendo para casamentos no RJ!',
    date: 'Maio de 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face&q=80',
  },
  {
    id: 'rev-2',
    author: 'Pr. Marcos Oliveira',
    role: 'Retiro de Igreja',
    rating: 5,
    text: 'Sítio excelente para retiros espirituais e eventos de igreja. Quartos limpos, cozinha industrial completa e excelente infraestrutura. O campo de futebol e a área verde enorme garantiram gincanas incríveis. Voltaremos com certeza!',
    date: 'Abril de 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face&q=80',
  },
  {
    id: 'rev-3',
    author: 'Thiago Nery',
    role: 'Aniversário de 30 anos',
    rating: 5,
    text: 'Se você busca aluguel de sítio em Nova Iguaçu com piscina espetacular e área de churrasqueira completa, esse é o lugar ideal! Meus convidados amaram os jogos, a piscina limpíssima e a segurança do local. O acesso é muito fácil e o preço excelente.',
    date: 'Março de 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face&q=80',
  },
  {
    id: 'rev-4',
    author: 'Carla Vasconcellos',
    role: 'Festa em Família',
    rating: 5,
    text: 'Lugar limpo, contato direto com a natureza e com ótima segurança para as crianças brincarem. Alugamos para o fim de semana no RJ e foi inesquecível. O playground é muito bem cuidado e as suites são super confortáveis!',
    date: 'Fevereiro de 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face&q=80',
  }
];

export const DEFAULT_GALLERY: GalleryImage[] = [
  {
    id: 'img-1',
    url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1000&auto=format&fit=crop&q=80',
    caption: 'Piscina principal com toboágua e chafariz - Diversão garantida e águas sempre cristalinas',
    alt: 'sítio com piscina e toboágua em Nova Iguaçu',
    category: 'presentation'
  },
  {
    id: 'img-2',
    url: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1000&auto=format&fit=crop&q=80',
    caption: 'Conectando ambientes - Varanda coberta integrada à sala de estar e portas de correr em madeira rústica',
    alt: 'aluguel de sítio Nova Iguaçu varanda aconchegante',
    category: 'presentation'
  },
  {
    id: 'img-3',
    url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1000&auto=format&fit=crop&q=80',
    caption: 'Espaço Gourmet rústico - Churrasqueira de tijolos, forno de pizza e mesas prontas para receber seus convidados',
    alt: 'área gourmet de churrasco Sítio Peniel',
    category: 'presentation'
  },
  {
    id: 'img-4',
    url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1000&auto=format&fit=crop&q=80',
    caption: 'Cozinha de apoio equipada - Armários planejados, bancadas em granito e pias em aço inox para buffet de alto padrão',
    alt: 'cozinha de apoio para buffet de eventos',
    category: 'presentation'
  },
  {
    id: 'img-5',
    url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1000&auto=format&fit=crop&q=80',
    caption: 'Salão social decorado - Piso em mármore polido, ambiente espaçoso com buffet e TV montada na parede',
    alt: 'salão de festas amplo no Rio de Janeiro',
    category: 'presentation'
  },
  {
    id: 'img-6',
    url: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=1000&auto=format&fit=crop&q=80',
    caption: 'Piscina em formato L - Cercada de segurança contra acidentes e rodeada por charmosas palmeiras',
    alt: 'sítio com piscina cercada infantil Nova Iguaçu',
    category: 'presentation'
  },
  {
    id: 'img-7',
    url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1000&auto=format&fit=crop&q=80',
    caption: 'Campo de futebol impecável - Gramado muito plano com traves marcadas para gincanas e torneios esportivos',
    alt: 'campo de futebol gramado sítio de eventos',
    category: 'presentation'
  },
  {
    id: 'img-8',
    url: 'https://images.unsplash.com/photo-1518063319789-7217e6706b04?w=1000&auto=format&fit=crop&q=80',
    caption: 'Trave profissional - Infraestrutura completa para churrascos de futebol e finais de semana corporativos',
    alt: 'aluguel de sítio com futebol e lazer',
    category: 'presentation'
  },
  {
    id: 'img-9',
    url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1000&auto=format&fit=crop&q=80',
    caption: 'Casarão imponente no topo da colina - Vista panorâmica privilegiada e belíssimo pôr do sol',
    alt: 'casarão colonial Sítio Peniel RJ',
    category: 'presentation'
  },
  {
    id: 'img-10',
    url: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=1000&auto=format&fit=crop&q=80',
    caption: 'Entrada do sítio - Portão de madeira rústica e vegetação exuberante acolhendo os visitantes',
    alt: 'entrada arborizada sítio Peniel Nova Iguaçu',
    category: 'presentation'
  },
  {
    id: 'recent-1',
    url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1000&auto=format&fit=crop&q=80',
    caption: 'Cerimônia de casamento inesquecível ao pôr do sol no gramado principal',
    alt: 'casamento ao ar livre no sitio peniel',
    category: 'recent_event'
  },
  {
    id: 'recent-2',
    url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1000&auto=format&fit=crop&q=80',
    caption: 'Culto de celebração e louvor durante retiro de jovens realizado neste feriado',
    alt: 'retiro de igreja de jovens no sitio rj',
    category: 'recent_event'
  },
  {
    id: 'recent-3',
    url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1000&auto=format&fit=crop&q=80',
    caption: 'Parabéns super animado na linda área gourmet decorada rústica',
    alt: 'festa de aniversario de 15 anos ou adulto no sitio',
    category: 'recent_event'
  },
  {
    id: 'recent-4',
    url: 'https://images.unsplash.com/photo-1473177104440-ffee2f376098?w=1000&auto=format&fit=crop&q=80',
    caption: 'Churrasco corporativo e gincanas com toda a equipe no final de semana',
    alt: 'confraternizacao de empresa em Nova Iguaçu sitio',
    category: 'recent_event'
  },
  {
    id: 'recent-5',
    url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1000&auto=format&fit=crop&q=80',
    caption: 'Luau à noite na área da fogueira com iluminação romântica e violão',
    alt: 'luau de jovens e amigos no sitio peniel a noite',
    category: 'recent_event'
  },
  {
    id: 'recent-6',
    url: 'https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?w=1000&auto=format&fit=crop&q=80',
    caption: 'Banquete de casamento pronto para receber os convidados na varanda panorâmica',
    alt: 'jantar de casamento decorado no sitio',
    category: 'recent_event'
  }
];
