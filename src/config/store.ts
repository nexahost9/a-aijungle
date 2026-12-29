import { StoreConfig } from '../types';

/**
 * CONFIGURAÇÃO CENTRALIZADA — JUNGLE AÇAÍ DELIVERY
 *
 * Para atualizar links oficiais, horários, bairros atendidos ou confirmar
 * canais de delivery antes da publicação na Netlify, edite apenas este arquivo.
 *
 * Canais com enabled: false ou url vazia ("") permanecem ocultos na interface.
 */
export const STORE_CONFIG: StoreConfig = {
  name: 'Jungle Açaí Delivery',
  shortName: 'Jungle Açaí',
  slogan: 'Proporciona felicidade a cada colherada.',
  address: {
    street: 'Rua Avenca, 1264',
    neighborhood: 'Bom Jardim',
    city: 'Ipatinga',
    state: 'MG',
    postalCode: '35162-239',
    full: 'Rua Avenca, 1264 — Bom Jardim, Ipatinga - MG, CEP 35162-239',
    mapsQuery: 'Rua Avenca, 1264, Bom Jardim, Ipatinga - MG, 35162-239',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Rua%20Avenca%2C%201264%2C%20Bom%20Jardim%2C%20Ipatinga%20-%20MG%2C%2035162-239&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  contact: {
    phoneDisplay: '(31) 98873-9787',
    whatsappDigits: '5531988739787',
    whatsappConfirmedNote:
      'Número público encontrado para pedidos. Confirme a disponibilidade do cardápio ao iniciar a conversa.',
  },
  rating: {
    value: 5.0,
    count: 49,
    sourceLabel: 'avaliações públicas',
  },
  hoursSummary: 'Tarde e noite · até 00h em diversos dias',
  hours: [
    {
      days: 'Terça a Domingo',
      hours: '15h00 às 00h00',
      dayIndexes: [0, 2, 3, 4, 5, 6],
      openMinutes: 15 * 60,
      closeMinutes: 24 * 60,
    },
    {
      days: 'Segunda-feira',
      hours: 'Fechado',
      dayIndexes: [1],
      closed: true,
    },
  ],
  praiseHighlights: [
    {
      id: 'sabor',
      title: 'Sabor do açaí',
      detail: 'Textura cremosa e marcante destacada com frequência pelos clientes.',
    },
    {
      id: 'qualidade',
      title: 'Qualidade dos ingredientes',
      detail: 'Frutas frescas, cremes e complementos selecionados em cada preparo.',
    },
    {
      id: 'quantidade',
      title: 'Quantidade dos complementos',
      detail: 'Montagem caprichada e generosa nas camadas e coberturas.',
    },
    {
      id: 'rapidez',
      title: 'Rapidez na entrega',
      detail: 'Agilidade reconhecida no atendimento em Ipatinga.',
    },
    {
      id: 'atendimento',
      title: 'Atendimento',
      detail: 'Cuidado próximo na hora de confirmar cada detalhe do pedido.',
    },
  ],
  channels: [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      description: 'Envie o resumo montado direto para o número público encontrado.',
      url: 'https://wa.me/5531988739787',
      enabled: true,
      isPrimaryOrderChannel: true,
    },
    {
      id: 'ifood',
      label: 'iFood',
      description: 'Link oficial ainda não confirmado. Cole a URL aqui para ativar.',
      url: '',
      enabled: false,
      isPrimaryOrderChannel: false,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      description: 'Link oficial ainda não confirmado. Cole a URL aqui para ativar.',
      url: '',
      enabled: false,
    },
    {
      id: '99food',
      label: '99Food',
      description: 'Link oficial ainda não confirmado. Cole a URL aqui para ativar.',
      url: '',
      enabled: false,
    },
    {
      id: 'keeta',
      label: 'Keeta',
      description: 'Link oficial ainda não confirmado. Cole a URL aqui para ativar.',
      url: '',
      enabled: false,
    },
    {
      id: 'aiqfome',
      label: 'aiqfome',
      description: 'Link oficial ainda não confirmado. Cole a URL aqui para ativar.',
      url: '',
      enabled: false,
    },
  ],
  deliveryAreas: [
    {
      neighborhood: 'Bom Jardim',
      feeNote: 'Bairro sede · consulte taxa e tempo no WhatsApp',
    },
    {
      neighborhood: 'Demais bairros de Ipatinga',
      feeNote: 'Área editável · confirme cobertura no WhatsApp',
    },
  ],
  demoNotice: {
    menuBanner:
      'Cardápio demonstrativo editável: os formatos, nomes e preços abaixo são exemplos ilustrativos baseados nos registros visuais da marca. Confirme tamanhos, adicionais e valores reais pelo WhatsApp.',
    priceTag: 'Exemplo ilustrativo',
    checkoutNote:
      'Valores exibidos apenas como demonstração editável. O valor final e a taxa de entrega são confirmados pela equipe no WhatsApp.',
  },
};
