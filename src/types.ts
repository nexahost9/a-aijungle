export type DeliveryChannelId =
  | 'whatsapp'
  | 'ifood'
  | 'instagram'
  | '99food'
  | 'keeta'
  | 'aiqfome';

export interface DeliveryChannel {
  id: DeliveryChannelId;
  label: string;
  description: string;
  /** Deixe vazio ("") enquanto o link oficial não estiver confirmado. */
  url: string;
  /** Só será exibido no site quando enabled === true e houver url válida. */
  enabled: boolean;
  /** Define se é o canal prioritário de pedido externo. */
  isPrimaryOrderChannel?: boolean;
}

export interface OperatingHour {
  days: string;
  hours: string;
  /** 0 = Domingo, 1 = Segunda, ..., 6 = Sábado */
  dayIndexes: number[];
  openMinutes?: number;
  closeMinutes?: number;
  closed?: boolean;
}

export interface PraiseHighlight {
  id: string;
  title: string;
  detail: string;
}

export interface DeliveryArea {
  neighborhood: string;
  /** Taxa ilustrativa opcional; null indica "consultar no WhatsApp". */
  feeNote: string;
}

export interface StoreConfig {
  name: string;
  shortName: string;
  slogan: string;
  address: {
    street: string;
    neighborhood: string;
    city: string;
    state: string;
    postalCode: string;
    full: string;
    mapsQuery: string;
    mapsEmbedUrl: string;
  };
  contact: {
    /** Número público confirmado em registros abertos. */
    phoneDisplay: string;
    /** Formato internacional apenas dígitos para wa.me */
    whatsappDigits: string;
    whatsappConfirmedNote: string;
  };
  rating: {
    value: number;
    count: number;
    sourceLabel: string;
  };
  hoursSummary: string;
  hours: OperatingHour[];
  praiseHighlights: PraiseHighlight[];
  channels: DeliveryChannel[];
  /** Lista editável de bairros atendidos */
  deliveryAreas: DeliveryArea[];
  demoNotice: {
    menuBanner: string;
    priceTag: string;
    checkoutNote: string;
  };
}

export type MenuCategoryId = 'all' | 'copos-tigelas' | 'marmitas-barcas' | 'destaques';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
}

export interface ProductSize {
  id: string;
  label: string;
  /** Preço ilustrativo demonstrativo em BRL */
  price: number;
  note?: string;
}

export interface AddonOption {
  id: string;
  name: string;
  /** 0 quando incluso no exemplo */
  extraPrice: number;
}

export interface AddonGroup {
  id: string;
  title: string;
  subtitle: string;
  maxSelect: number;
  includedLimit?: number;
  options: AddonOption[];
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  videoPreview?: string;
  isDemo: true;
  /** Tag única e discreta, nunca excesso de badges */
  tag?: string;
  sizes: ProductSize[];
  addonGroupIds: string[];
  /** Base visual exibida para referência */
  visualNote: string;
}

export interface SelectedAddon {
  groupId: string;
  groupTitle: string;
  optionId: string;
  name: string;
  extraPrice: number;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  productName: string;
  image: string;
  sizeId: string;
  sizeLabel: string;
  basePrice: number;
  addons: SelectedAddon[];
  quantity: number;
  notes: string;
  unitPrice: number;
  isDemo: boolean;
}

export type FulfillmentType = 'delivery' | 'pickup';
export type PaymentMethod = 'pix' | 'cartao' | 'dinheiro';

export interface CustomerOrderForm {
  customerName: string;
  fulfillment: FulfillmentType;
  street: string;
  number: string;
  neighborhood: string;
  reference: string;
  paymentMethod: PaymentMethod;
  cashChangeFor: string;
  generalNotes: string;
}

export interface OrderValidationErrors {
  customerName?: string;
  street?: string;
  number?: string;
  neighborhood?: string;
  cashChangeFor?: string;
}
