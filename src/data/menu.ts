import { AddonGroup, MenuCategory, MenuItem } from '../types';

/**
 * CARDÁPIO DEMONSTRATIVO EDITÁVEL — JUNGLE AÇAÍ DELIVERY
 *
 * IMPORTANTE: Como não encontramos uma tabela oficial pública de preços e tamanhos,
 * os itens e valores abaixo estão claramente marcados como exemplos ilustrativos
 * para demonstração da plataforma. Edite este arquivo para publicar o cardápio real.
 *
 * Todos os acompanhamentos listados foram escolhidos a partir dos registros
 * fotográficos e vídeo enviados da própria Jungle Açaí.
 */

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'all', label: 'Todos' },
  { id: 'copos-tigelas', label: 'Copos e tigelas' },
  { id: 'marmitas-barcas', label: 'Marmitas e barcas' },
  { id: 'destaques', label: 'Combinações visuais' },
];

export const ADDON_GROUPS: AddonGroup[] = [
  {
    id: 'cremes',
    title: 'Cremes (exemplo)',
    subtitle: 'Escolha até 2 opções para montar as camadas.',
    maxSelect: 2,
    includedLimit: 2,
    options: [
      { id: 'creme-morango', name: 'Creme de morango', extraPrice: 0 },
      { id: 'creme-branco', name: 'Creme branco', extraPrice: 0 },
      { id: 'creme-ninho', name: 'Creme estilo leite em pó', extraPrice: 0 },
    ],
  },
  {
    id: 'frutas',
    title: 'Frutas frescas (exemplo)',
    subtitle: 'Escolha até 2 frutas vistas nas montagens.',
    maxSelect: 2,
    includedLimit: 2,
    options: [
      { id: 'morango', name: 'Morango fatiado', extraPrice: 0 },
      { id: 'banana', name: 'Banana em rodelas', extraPrice: 0 },
    ],
  },
  {
    id: 'complementos',
    title: 'Complementos (exemplo)',
    subtitle: 'Escolha até 4 opções (extras ilustrativos acima de 4).',
    maxSelect: 6,
    includedLimit: 4,
    options: [
      { id: 'leite-po', name: 'Leite em pó', extraPrice: 0 },
      { id: 'pacoca', name: 'Farofa / paçoca', extraPrice: 0 },
      { id: 'confetes', name: 'Confetes coloridos', extraPrice: 0 },
      { id: 'sucrilhos', name: 'Sucrilhos crocantes', extraPrice: 0 },
      { id: 'chocoball', name: 'Chocoball', extraPrice: 2 },
      { id: 'biscoito-escuro', name: 'Biscoito de chocolate', extraPrice: 2.5 },
      { id: 'chocolate-pedacos', name: 'Chocolate em pedaços', extraPrice: 3 },
      { id: 'jujuba', name: 'Jujubas', extraPrice: 2 },
      { id: 'bombom', name: 'Bombom picado', extraPrice: 3.5 },
    ],
  },
  {
    id: 'cobertura',
    title: 'Finalização (exemplo)',
    subtitle: 'Opcional para finalizar a montagem.',
    maxSelect: 1,
    includedLimit: 1,
    options: [
      { id: 'leite-condensado', name: 'Leite condensado', extraPrice: 0 },
      { id: 'sem-cobertura', name: 'Sem cobertura', extraPrice: 0 },
    ],
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'barca-jungle-demo',
    name: 'Barca Jungle (exemplo)',
    category: 'marmitas-barcas',
    shortDescription:
      'Formato barca inspirado no vídeo oficial de montagem da marca, com faixas de cremes, frutas e complementos.',
    fullDescription:
      'Item demonstrativo editável baseado na montagem real exibida no vídeo da Jungle Açaí: base generosa de açaí cremoso finalizada em faixas de leite em pó, cremes, confetes, morango, banana, bombom picado e cobertura.',
    image: '/assets/aistudio/image_296d6073.png',
    imageAlt: 'Marmita e montagem de açaí com morango, leite em pó, chocolate e confetes da Jungle Açaí',
    videoPreview: '/assets/aistudio/snapinsta-1798559199514_aea3034f.mp4',
    isDemo: true,
    tag: 'Exemplo editável',
    visualNote: 'Referência visual real da marca (vídeo de montagem da barca).',
    sizes: [
      { id: 'barca-media', label: 'Média (exemplo)', price: 42.0, note: 'Valor ilustrativo' },
      { id: 'barca-grande', label: 'Grande (exemplo)', price: 58.0, note: 'Valor ilustrativo' },
    ],
    addonGroupIds: ['cremes', 'frutas', 'complementos', 'cobertura'],
  },
  {
    id: 'marmita-montada-demo',
    name: 'Marmita Especial (exemplo)',
    category: 'marmitas-barcas',
    shortDescription:
      'Embalagem delivery com divisões visuais de leite em pó, creme de morango, chocolate, morango fresco e confetes.',
    fullDescription:
      'Item demonstrativo editável criado a partir da fotografia real de marmita da Jungle Açaí. Ideal para personalizar cremes, frutas e crocantes antes de confirmar o pedido pelo WhatsApp.',
    image: '/assets/aistudio/image_296d6073.png',
    imageAlt: 'Marmita de açaí da Jungle Açaí com leite em pó, creme rosa, chocolate, morango e confetes',
    isDemo: true,
    tag: 'Exemplo editável',
    visualNote: 'Foto real da marmita enviada pelo cliente.',
    sizes: [
      { id: 'marmita-500', label: 'Tamanho P (exemplo)', price: 24.0, note: 'Valor ilustrativo' },
      { id: 'marmita-750', label: 'Tamanho M (exemplo)', price: 32.0, note: 'Valor ilustrativo' },
    ],
    addonGroupIds: ['cremes', 'frutas', 'complementos', 'cobertura'],
  },
  {
    id: 'tigela-completa-demo',
    name: 'Tigela Completa (exemplo)',
    category: 'copos-tigelas',
    shortDescription:
      'Tigela farta com morango, banana, leite em pó, paçoca, biscoito, chocoball e confetes.',
    fullDescription:
      'Item demonstrativo editável inspirado na foto real das tigelas da Jungle Açaí, destacando a fartura de complementos e a apresentação colorida.',
    image: '/assets/aistudio/image_a31282b9.png',
    imageAlt: 'Duas tigelas generosas de açaí com morango, banana, chocoball, confetes, biscoito e leite em pó',
    isDemo: true,
    tag: 'Exemplo editável',
    visualNote: 'Foto real das tigelas enviadas.',
    sizes: [
      { id: 'tigela-m', label: 'Média (exemplo)', price: 22.0, note: 'Valor ilustrativo' },
      { id: 'tigela-g', label: 'Grande (exemplo)', price: 29.0, note: 'Valor ilustrativo' },
    ],
    addonGroupIds: ['cremes', 'frutas', 'complementos', 'cobertura'],
  },
  {
    id: 'copo-camadas-demo',
    name: 'Copo em Camadas (exemplo)',
    category: 'copos-tigelas',
    shortDescription:
      'Copo em camadas alternando açaí e creme claro, finalizado com morango, banana e farofa.',
    fullDescription:
      'Item demonstrativo editável baseado na arte oficial do copo Açaí Jungle ("Proporciona felicidade a cada colherada"). Confirme tamanhos em ml e valores reais ao pedir.',
    image: '/assets/aistudio/image_6eb0e79e.png',
    imageAlt: 'Copo oficial Açaí Jungle em camadas com morango, banana e paçoca',
    isDemo: true,
    tag: 'Exemplo editável',
    visualNote: 'Registro visual oficial do copo Açaí Jungle.',
    sizes: [
      { id: 'copo-p', label: 'Pequeno (exemplo)', price: 15.0, note: 'Valor ilustrativo' },
      { id: 'copo-m', label: 'Médio (exemplo)', price: 19.0, note: 'Valor ilustrativo' },
      { id: 'copo-g', label: 'Grande (exemplo)', price: 25.0, note: 'Valor ilustrativo' },
    ],
    addonGroupIds: ['cremes', 'frutas', 'complementos', 'cobertura'],
  },
  {
    id: 'creme-duo-demo',
    name: 'Tigela Duo Cremes (exemplo)',
    category: 'destaques',
    shortDescription:
      'Combinação cremosa de creme de morango, sucrilhos crocantes e leite em pó sobre açaí gelado.',
    fullDescription:
      'Item demonstrativo editável ilustrado pela fotografia real de finalização com colher de sucrilhos sobre creme rosa e leite em pó.',
    image: '/assets/aistudio/image_ce408bf6.png',
    imageAlt: 'Close-up de tigela com creme rosa, sucrilhos crocantes e leite em pó',
    isDemo: true,
    tag: 'Exemplo editável',
    visualNote: 'Close-up real de preparo enviado.',
    sizes: [
      { id: 'duo-m', label: 'Média (exemplo)', price: 21.0, note: 'Valor ilustrativo' },
      { id: 'duo-g', label: 'Grande (exemplo)', price: 27.0, note: 'Valor ilustrativo' },
    ],
    addonGroupIds: ['cremes', 'frutas', 'complementos', 'cobertura'],
  },
  {
    id: 'combo-duplo-demo',
    name: 'Combo para Dividir (exemplo)',
    category: 'destaques',
    shortDescription:
      'Duas montagens personalizadas inspiradas no par de tigelas da foto real da marca.',
    fullDescription:
      'Item demonstrativo editável para quem pede em dupla. Escolha os acompanhamentos desejados nas observações e confirme disponibilidade e valor real direto no WhatsApp.',
    image: '/assets/aistudio/image_a31282b9.png',
    imageAlt: 'Combo com duas tigelas repletas de frutas e complementos da Jungle Açaí',
    isDemo: true,
    tag: 'Exemplo editável',
    visualNote: 'Foto real das duas tigelas em mãos.',
    sizes: [
      { id: 'combo-2m', label: '2 Médias (exemplo)', price: 39.0, note: 'Valor ilustrativo' },
      { id: 'combo-2g', label: '2 Grandes (exemplo)', price: 52.0, note: 'Valor ilustrativo' },
    ],
    addonGroupIds: ['cremes', 'frutas', 'complementos', 'cobertura'],
  },
];

export const BUILDER_SIZES = [
  { id: 'builder-copo-p', label: 'Copo P (exemplo)', price: 16.0, description: 'Individual leve' },
  { id: 'builder-copo-m', label: 'Copo M (exemplo)', price: 21.0, description: 'Tamanho clássico' },
  { id: 'builder-marmita', label: 'Marmita (exemplo)', price: 29.0, description: 'Camadas generosas' },
  { id: 'builder-barca', label: 'Barca (exemplo)', price: 44.0, description: 'Para compartilhar' },
];
