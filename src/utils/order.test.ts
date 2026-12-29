import test from 'node:test';
import assert from 'node:assert/strict';
import { STORE_CONFIG } from '../config/store';
import { ADDON_GROUPS } from '../data/menu';
import {
  buildCartKey,
  buildMapsDirectionsUrl,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateCartCount,
  calculateCartSubtotal,
  calculateUnitPrice,
  checkDeliveryArea,
  formatBRL,
  getActiveChannels,
  getPrimaryOrderChannel,
  getStoreOpenStatus,
  validateOrderForm,
} from './order';
import { CartItem, CustomerOrderForm } from '../types';

test('formatBRL formats values in Brazilian Real', () => {
  const formatted = formatBRL(29.5);
  assert.match(formatted, /R\$/);
  assert.match(formatted, /29,50/);
});

test('getActiveChannels hides unconfirmed delivery channels without URL', () => {
  const active = getActiveChannels(STORE_CONFIG);
  assert.equal(active.length, 1);
  assert.equal(active[0].id, 'whatsapp');
});

test('getPrimaryOrderChannel falls back to WhatsApp when no external app is active', () => {
  const primary = getPrimaryOrderChannel(STORE_CONFIG);
  assert.equal(primary?.id, 'whatsapp');
});

test('calculateUnitPrice adds paid addons accurately', () => {
  const unit = calculateUnitPrice(
    22,
    [
      {
        groupId: 'complementos',
        groupTitle: 'Complementos',
        optionId: 'morango',
        name: 'Morango',
        extraPrice: 0,
      },
      {
        groupId: 'complementos',
        groupTitle: 'Complementos',
        optionId: 'bombom',
        name: 'Bombom picado',
        extraPrice: 3.5,
      },
    ],
    ADDON_GROUPS
  );
  assert.equal(unit, 25.5);
});

test('cart subtotal and count sum quantities properly', () => {
  const items: CartItem[] = [
    {
      cartKey: 'a',
      productId: 'p1',
      productName: 'Tigela',
      image: '/a.png',
      sizeId: 'm',
      sizeLabel: 'Média',
      basePrice: 20,
      addons: [],
      quantity: 2,
      notes: '',
      unitPrice: 22.5,
      isDemo: true,
    },
    {
      cartKey: 'b',
      productId: 'p2',
      productName: 'Copo',
      image: '/b.png',
      sizeId: 'p',
      sizeLabel: 'Pequeno',
      basePrice: 15,
      addons: [],
      quantity: 1,
      notes: '',
      unitPrice: 15,
      isDemo: true,
    },
  ];
  assert.equal(calculateCartSubtotal(items), 60);
  assert.equal(calculateCartCount(items), 3);
});

test('buildCartKey is order-independent for selected addons', () => {
  const k1 = buildCartKey(
    'p1',
    'm',
    [
      { groupId: 'g1', groupTitle: 'G', optionId: 'b', name: 'B', extraPrice: 0 },
      { groupId: 'g1', groupTitle: 'G', optionId: 'a', name: 'A', extraPrice: 0 },
    ],
    ' Sem granola '
  );
  const k2 = buildCartKey(
    'p1',
    'm',
    [
      { groupId: 'g1', groupTitle: 'G', optionId: 'a', name: 'A', extraPrice: 0 },
      { groupId: 'g1', groupTitle: 'G', optionId: 'b', name: 'B', extraPrice: 0 },
    ],
    'sem granola'
  );
  assert.equal(k1, k2);
});

test('checkDeliveryArea matches Bom Jardim and prompts WhatsApp for unknown area', () => {
  const known = checkDeliveryArea('bom jardim', STORE_CONFIG);
  assert.equal(known.matched, true);
  assert.match(known.message, /Bom Jardim/);

  const other = checkDeliveryArea('Centro', STORE_CONFIG);
  assert.equal(other.matched, false);
  assert.match(other.message, /98873-9787/);
});

test('validateOrderForm enforces name and address on delivery', () => {
  const emptyDelivery: CustomerOrderForm = {
    customerName: '',
    fulfillment: 'delivery',
    street: '',
    number: '',
    neighborhood: '',
    reference: '',
    paymentMethod: 'pix',
    cashChangeFor: '',
    generalNotes: '',
  };
  const errors = validateOrderForm(emptyDelivery);
  assert.ok(errors.customerName);
  assert.ok(errors.street);
  assert.ok(errors.number);
  assert.ok(errors.neighborhood);

  const pickupValid = validateOrderForm({
    ...emptyDelivery,
    customerName: 'Ana',
    fulfillment: 'pickup',
  });
  assert.equal(Object.keys(pickupValid).length, 0);
});

test('buildWhatsAppMessage and URL contain confirmed phone and demo disclosure', () => {
  const items: CartItem[] = [
    {
      cartKey: 'a',
      productId: 'p1',
      productName: 'Barca Jungle (exemplo)',
      image: '/a.png',
      sizeId: 'barca-media',
      sizeLabel: 'Média (exemplo)',
      basePrice: 42,
      addons: [
        {
          groupId: 'frutas',
          groupTitle: 'Frutas',
          optionId: 'morango',
          name: 'Morango fatiado',
          extraPrice: 0,
        },
      ],
      quantity: 1,
      notes: 'Pouco leite condensado',
      unitPrice: 42,
      isDemo: true,
    },
  ];
  const form: CustomerOrderForm = {
    customerName: 'Carlos',
    fulfillment: 'delivery',
    street: 'Rua Exemplo',
    number: '100',
    neighborhood: 'Bom Jardim',
    reference: '',
    paymentMethod: 'dinheiro',
    cashChangeFor: 'R$ 50,00',
    generalNotes: '',
  };
  const message = buildWhatsAppMessage(items, form, STORE_CONFIG);
  assert.match(message, /Jungle Açaí Delivery/);
  assert.match(message, /Barca Jungle/);
  assert.match(message, /Morango fatiado/);
  assert.match(message, /ilustrativo/);
  assert.match(message, /Carlos/);
  assert.match(message, /troco para R\$ 50,00/);

  const url = buildWhatsAppUrl(message, STORE_CONFIG);
  assert.ok(url.startsWith('https://wa.me/5531988739787?text='));
});

test('buildMapsDirectionsUrl encodes store address', () => {
  const url = buildMapsDirectionsUrl(STORE_CONFIG);
  assert.ok(url.includes('google.com/maps/dir/'));
  assert.ok(url.includes('Avenca'));
});

test('getStoreOpenStatus respects Tuesday-Sunday 15h-00h BRT hours', () => {
  // 2026-12-29 is Tuesday; 21:00 UTC = 18:00 BRT (open)
  const openTime = new Date('2026-12-29T21:00:00Z');
  assert.equal(getStoreOpenStatus(openTime, STORE_CONFIG).isOpen, true);

  // 2026-12-28 is Monday (closed)
  const closedDay = new Date('2026-12-28T21:00:00Z');
  assert.equal(getStoreOpenStatus(closedDay, STORE_CONFIG).isOpen, false);
});
