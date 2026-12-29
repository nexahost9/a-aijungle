import {
  AddonGroup,
  CartItem,
  CustomerOrderForm,
  DeliveryChannel,
  OrderValidationErrors,
  SelectedAddon,
  StoreConfig,
} from '../types';

export function formatBRL(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(safe);
}

export function isValidExternalUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getActiveChannels(config: StoreConfig): DeliveryChannel[] {
  return config.channels.filter((ch) => ch.enabled && isValidExternalUrl(ch.url));
}

export function getPrimaryOrderChannel(config: StoreConfig): DeliveryChannel | null {
  const active = getActiveChannels(config);
  const explicitExternal = active.find(
    (ch) => ch.isPrimaryOrderChannel && ch.id !== 'whatsapp'
  );
  if (explicitExternal) return explicitExternal;
  const whatsapp = active.find((ch) => ch.id === 'whatsapp');
  return whatsapp ?? active[0] ?? null;
}

export function computeExtraAddonsPrice(
  addons: SelectedAddon[],
  groups: AddonGroup[]
): number {
  const groupMap = new Map(groups.map((g) => [g.id, g]));
  const counts = new Map<string, number>();
  let total = 0;

  for (const addon of addons) {
    const group = groupMap.get(addon.groupId);
    const seen = (counts.get(addon.groupId) ?? 0) + 1;
    counts.set(addon.groupId, seen);

    if (addon.extraPrice > 0) {
      total += addon.extraPrice;
    } else if (group?.includedLimit !== undefined && seen > group.includedLimit) {
      // Sem preço oculto: mantém 0 se extraPrice não estiver definido
      total += 0;
    }
  }

  return Number(total.toFixed(2));
}

export function calculateUnitPrice(
  basePrice: number,
  addons: SelectedAddon[],
  groups: AddonGroup[] = []
): number {
  const extras = computeExtraAddonsPrice(addons, groups);
  return Number((Math.max(0, basePrice) + extras).toFixed(2));
}

export function calculateCartSubtotal(items: CartItem[]): number {
  const total = items.reduce(
    (acc, item) => acc + Math.max(0, item.unitPrice) * Math.max(0, item.quantity),
    0
  );
  return Number(total.toFixed(2));
}

export function calculateCartCount(items: CartItem[]): number {
  return items.reduce((acc, item) => acc + Math.max(0, item.quantity), 0);
}

export function buildCartKey(
  productId: string,
  sizeId: string,
  addons: SelectedAddon[],
  notes: string
): string {
  const sortedAddons = addons
    .map((a) => `${a.groupId}:${a.optionId}`)
    .sort()
    .join('|');
  return `${productId}__${sizeId}__${sortedAddons}__${notes.trim().toLowerCase()}`;
}

export function buildMapsDirectionsUrl(config: StoreConfig): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    config.address.mapsQuery
  )}`;
}

export function checkDeliveryArea(
  neighborhoodInput: string,
  config: StoreConfig
): { matched: boolean; message: string } {
  const normalized = neighborhoodInput.trim().toLowerCase();
  if (!normalized) {
    return {
      matched: false,
      message: 'Digite o nome do bairro para consultar a área configurada.',
    };
  }

  const exact = config.deliveryAreas.find((area) => {
    const label = area.neighborhood.toLowerCase();
    return label === normalized || (label !== 'demais bairros de ipatinga' && label.includes(normalized));
  });

  if (exact) {
    return {
      matched: true,
      message: `${exact.neighborhood}: ${exact.feeNote}.`,
    };
  }

  return {
    matched: false,
    message: `Cobertura para "${neighborhoodInput.trim()}" sujeita à confirmação no WhatsApp ${config.contact.phoneDisplay}.`,
  };
}

export function validateOrderForm(form: CustomerOrderForm): OrderValidationErrors {
  const errors: OrderValidationErrors = {};

  if (!form.customerName.trim()) {
    errors.customerName = 'Informe seu nome para identificar o pedido.';
  }

  if (form.fulfillment === 'delivery') {
    if (!form.street.trim()) {
      errors.street = 'Informe a rua ou avenida para entrega.';
    }
    if (!form.number.trim()) {
      errors.number = 'Informe o número.';
    }
    if (!form.neighborhood.trim()) {
      errors.neighborhood = 'Informe o bairro.';
    }
  }

  if (form.paymentMethod === 'dinheiro' && form.cashChangeFor.trim()) {
    const parsed = Number(
      form.cashChangeFor.replace(/[^\d.,]/g, '').replace(',', '.')
    );
    if (!Number.isFinite(parsed) || parsed <= 0) {
      errors.cashChangeFor = 'Informe um valor válido para troco.';
    }
  }

  return errors;
}

const PAYMENT_LABELS: Record<CustomerOrderForm['paymentMethod'], string> = {
  pix: 'Pix',
  cartao: 'Cartão na entrega/retirada',
  dinheiro: 'Dinheiro',
};

export function buildWhatsAppMessage(
  items: CartItem[],
  form: CustomerOrderForm,
  config: StoreConfig
): string {
  const lines: string[] = [];
  const hasDemoItems = items.some((item) => item.isDemo);
  const subtotal = calculateCartSubtotal(items);

  lines.push(`Olá, *${config.name}*! Gostaria de confirmar um pedido:`);
  lines.push('');

  items.forEach((item, index) => {
    const lineTotal = item.unitPrice * item.quantity;
    lines.push(
      `*${index + 1}. ${item.quantity}x ${item.productName}* (${item.sizeLabel}) — ${formatBRL(lineTotal)}`
    );
    if (item.addons.length > 0) {
      lines.push(`   • Opções: ${item.addons.map((a) => a.name).join(', ')}`);
    }
    if (item.notes.trim()) {
      lines.push(`   • Obs.: ${item.notes.trim()}`);
    }
  });

  lines.push('');
  lines.push(
    `*Subtotal${hasDemoItems ? ' (ilustrativo)' : ''}:* ${formatBRL(subtotal)}`
  );
  if (hasDemoItems) {
    lines.push(
      '_Obs.: Montado no cardápio demonstrativo do site. Por favor, confirme disponibilidade, tamanhos e valor final com entrega._'
    );
  }

  lines.push('');
  lines.push(`*Cliente:* ${form.customerName.trim() || 'Não informado'}`);
  lines.push(
    `*Recebimento:* ${form.fulfillment === 'delivery' ? 'Entrega (Delivery)' : 'Retirada no local'}`
  );

  if (form.fulfillment === 'delivery') {
    const addressLine = [
      form.street.trim(),
      form.number.trim() ? `nº ${form.number.trim()}` : '',
      form.neighborhood.trim(),
    ]
      .filter(Boolean)
      .join(', ');
    if (addressLine) {
      lines.push(`*Endereço:* ${addressLine}`);
    }
    if (form.reference.trim()) {
      lines.push(`*Referência:* ${form.reference.trim()}`);
    }
  } else {
    lines.push(`*Local de retirada:* ${config.address.full}`);
  }

  let paymentText = PAYMENT_LABELS[form.paymentMethod];
  if (form.paymentMethod === 'dinheiro' && form.cashChangeFor.trim()) {
    paymentText += ` (troco para ${form.cashChangeFor.trim()})`;
  }
  lines.push(`*Pagamento:* ${paymentText}`);

  if (form.generalNotes.trim()) {
    lines.push(`*Observações gerais:* ${form.generalNotes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  message: string,
  config: StoreConfig
): string {
  const digits = config.contact.whatsappDigits.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getStoreOpenStatus(
  now: Date,
  config: StoreConfig
): { isOpen: boolean; label: string } {
  // Converte para horário de Brasília (America/Sao_Paulo)
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const dayIndex = weekdayMap[weekdayStr] ?? 1;
  const minutesNow = (hour === 24 ? 0 : hour) * 60 + minute;

  const todayRule = config.hours.find((h) => h.dayIndexes.includes(dayIndex));
  if (!todayRule || todayRule.closed || todayRule.openMinutes === undefined || todayRule.closeMinutes === undefined) {
    return { isOpen: false, label: 'Fechado hoje · Consulte horários' };
  }

  const isOpen = minutesNow >= todayRule.openMinutes && minutesNow < todayRule.closeMinutes;
  return isOpen
    ? { isOpen: true, label: 'Aberto agora · até 00h00' }
    : { isOpen: false, label: `Abre hoje às 15h00` };
}
