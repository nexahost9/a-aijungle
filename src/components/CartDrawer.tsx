import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import {
  CartItem,
  CustomerOrderForm,
  OrderValidationErrors,
} from '../types';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateCartSubtotal,
  formatBRL,
  validateOrderForm,
} from '../utils/order';
import { SafeImage } from './SafeMedia';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

const INITIAL_FORM: CustomerOrderForm = {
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

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [form, setForm] = useState<CustomerOrderForm>(INITIAL_FORM);
  const [errors, setErrors] = useState<OrderValidationErrors>({});
  const [submittedReady, setSubmittedReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const summaryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (submittedReady) {
      summaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [submittedReady]);

  const subtotal = useMemo(() => calculateCartSubtotal(items), [items]);
  const whatsappMessage = useMemo(
    () => buildWhatsAppMessage(items, form, STORE_CONFIG),
    [items, form]
  );
  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(whatsappMessage, STORE_CONFIG),
    [whatsappMessage]
  );

  if (!open) return null;

  const updateField = <K extends keyof CustomerOrderForm>(
    key: K,
    value: CustomerOrderForm[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setSubmittedReady(false);
  };

  const handleReviewAndSend = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateOrderForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setSubmittedReady(false);
      return;
    }
    setErrors({});
    setSubmittedReady(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="glass-panel-strong flex h-full w-full max-w-lg flex-col border-l border-white/12 shadow-2xl">
        {/* Drawer header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#C084FC]" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="font-display text-xl font-bold text-white"
            >
              Seu pedido
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar pedido"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#E5E0F0] hover:bg-white/[0.1] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
                <ShoppingBag className="h-6 w-6 text-[#C084FC]" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">
                Seu pedido está vazio
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#A79FB8]">
                Escolha um formato no cardápio ou use o montador para preparar
                seu resumo antes de enviar no WhatsApp.
              </p>
              <a
                href="#cardapio"
                onClick={onClose}
                className="electric-cta mt-6 inline-flex items-center rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
              >
                Explorar cardápio
              </a>
            </div>
          ) : (
            <>
              {/* Items list */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-[#A79FB8]">
                    Itens selecionados ({items.length})
                  </p>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs text-[#B9B1CA] hover:text-white underline-offset-4 hover:underline cursor-pointer"
                  >
                    Limpar tudo
                  </button>
                </div>

                {items.map((item) => (
                  <div
                    key={item.cartKey}
                    className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.productName}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-semibold text-white">
                            {item.productName}
                          </h3>
                          <p className="text-xs text-[#A79FB8]">
                            {item.sizeLabel}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartKey)}
                          aria-label={`Remover ${item.productName}`}
                          className="p-1 text-[#9C92B0] hover:text-rose-300 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      {item.addons.length > 0 && (
                        <p className="mt-1 text-xs leading-relaxed text-[#C5BED4]">
                          {item.addons.map((a) => a.name).join(', ')}
                        </p>
                      )}
                      {item.notes && (
                        <p className="mt-1 text-xs text-[#A79FB8]">
                          Obs.: {item.notes}
                        </p>
                      )}

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-lg border border-white/12 bg-black/30">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, -1)}
                            aria-label={`Diminuir quantidade de ${item.productName}`}
                            className="inline-flex h-7 w-7 items-center justify-center text-[#E5E0F0] hover:bg-white/[0.08] rounded-l-lg cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-[1.75rem] text-center text-xs font-semibold tabular-nums text-white">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, 1)}
                            aria-label={`Aumentar quantidade de ${item.productName}`}
                            className="inline-flex h-7 w-7 items-center justify-center text-[#E5E0F0] hover:bg-white/[0.08] rounded-r-lg cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="text-sm font-semibold tabular-nums text-white">
                          {formatBRL(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order form */}
              <form
                id="checkout-form"
                onSubmit={handleReviewAndSend}
                noValidate
                className="space-y-4 border-t border-white/[0.08] pt-5"
              >
                <h3 className="font-display text-base font-semibold text-white">
                  Dados para enviar no WhatsApp
                </h3>

                <div>
                  <label
                    htmlFor="order-name"
                    className="block text-xs font-medium text-[#C5BED4]"
                  >
                    Seu nome *
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={form.customerName}
                    onChange={(e) => updateField('customerName', e.target.value)}
                    placeholder="Ex.: Maria Silva"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-[#827897] focus:border-[#A855F7] focus:outline-none focus:ring-2 focus:ring-[#A855F7]/30"
                  />
                  {errors.customerName && (
                    <p role="alert" className="mt-1 text-xs text-rose-300">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                {/* Fulfillment toggle */}
                <div>
                  <span className="block text-xs font-medium text-[#C5BED4]">
                    Como deseja receber?
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {[
                      { id: 'delivery' as const, label: 'Entrega' },
                      { id: 'pickup' as const, label: 'Retirada no local' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateField('fulfillment', opt.id)}
                        className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                          form.fulfillment === opt.id
                            ? 'border-[#A855F7] bg-[#9333EA]/22 text-white'
                            : 'border-white/10 bg-white/[0.03] text-[#B9B1CA] hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {form.fulfillment === 'delivery' ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="order-street"
                          className="block text-xs font-medium text-[#C5BED4]"
                        >
                          Rua / Avenida *
                        </label>
                        <input
                          id="order-street"
                          type="text"
                          required
                          value={form.street}
                          onChange={(e) => updateField('street', e.target.value)}
                          placeholder="Ex.: Rua Avenca"
                          className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-[#827897] focus:border-[#A855F7] focus:outline-none focus:ring-2 focus:ring-[#A855F7]/30"
                        />
                        {errors.street && (
                          <p role="alert" className="mt-1 text-xs text-rose-300">
                            {errors.street}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="order-number"
                          className="block text-xs font-medium text-[#C5BED4]"
                        >
                          Número *
                        </label>
                        <input
                          id="order-number"
                          type="text"
                          required
                          value={form.number}
                          onChange={(e) => updateField('number', e.target.value)}
                          placeholder="Ex.: 120"
                          className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-[#827897] focus:border-[#A855F7] focus:outline-none focus:ring-2 focus:ring-[#A855F7]/30"
                        />
                        {errors.number && (
                          <p role="alert" className="mt-1 text-xs text-rose-300">
                            {errors.number}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="order-neighborhood"
                          className="block text-xs font-medium text-[#C5BED4]"
                        >
                          Bairro *
                        </label>
                        <input
                          id="order-neighborhood"
                          type="text"
                          required
                          value={form.neighborhood}
                          onChange={(e) =>
                            updateField('neighborhood', e.target.value)
                          }
                          placeholder="Ex.: Bom Jardim"
                          className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-[#827897] focus:border-[#A855F7] focus:outline-none focus:ring-2 focus:ring-[#A855F7]/30"
                        />
                        {errors.neighborhood && (
                          <p role="alert" className="mt-1 text-xs text-rose-300">
                            {errors.neighborhood}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="order-reference"
                          className="block text-xs font-medium text-[#C5BED4]"
                        >
                          Referência
                        </label>
                        <input
                          id="order-reference"
                          type="text"
                          value={form.reference}
                          onChange={(e) =>
                            updateField('reference', e.target.value)
                          }
                          placeholder="Ex.: próx. à praça"
                          className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-[#827897] focus:border-[#A855F7] focus:outline-none focus:ring-2 focus:ring-[#A855F7]/30"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs leading-relaxed text-[#C5BED4]">
                    Retirada em: {STORE_CONFIG.address.full}
                  </p>
                )}

                {/* Payment */}
                <div>
                  <span className="block text-xs font-medium text-[#C5BED4]">
                    Forma de pagamento
                  </span>
                  <div className="mt-1.5 grid grid-cols-3 gap-2">
                    {[
                      { id: 'pix' as const, label: 'Pix' },
                      { id: 'cartao' as const, label: 'Cartão' },
                      { id: 'dinheiro' as const, label: 'Dinheiro' },
                    ].map((pay) => (
                      <button
                        key={pay.id}
                        type="button"
                        onClick={() => updateField('paymentMethod', pay.id)}
                        className={`rounded-xl border px-3 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                          form.paymentMethod === pay.id
                            ? 'border-[#A855F7] bg-[#9333EA]/22 text-white'
                            : 'border-white/10 bg-white/[0.03] text-[#B9B1CA] hover:text-white'
                        }`}
                      >
                        {pay.label}
                      </button>
                    ))}
                  </div>
                </div>

                {form.paymentMethod === 'dinheiro' && (
                  <div>
                    <label
                      htmlFor="order-change"
                      className="block text-xs font-medium text-[#C5BED4]"
                    >
                      Troco para quanto? (opcional)
                    </label>
                    <input
                      id="order-change"
                      type="text"
                      value={form.cashChangeFor}
                      onChange={(e) =>
                        updateField('cashChangeFor', e.target.value)
                      }
                      placeholder="Ex.: R$ 50,00"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-[#827897] focus:border-[#A855F7] focus:outline-none focus:ring-2 focus:ring-[#A855F7]/30"
                    />
                    {errors.cashChangeFor && (
                      <p role="alert" className="mt-1 text-xs text-rose-300">
                        {errors.cashChangeFor}
                      </p>
                    )}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="order-general-notes"
                    className="block text-xs font-medium text-[#C5BED4]"
                  >
                    Observações gerais (opcional)
                  </label>
                  <textarea
                    id="order-general-notes"
                    rows={2}
                    value={form.generalNotes}
                    onChange={(e) =>
                      updateField('generalNotes', e.target.value)
                    }
                    placeholder="Algum detalhe adicional para o atendimento..."
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-sm text-white placeholder:text-[#827897] focus:border-[#A855F7] focus:outline-none focus:ring-2 focus:ring-[#A855F7]/30"
                  />
                </div>
              </form>

              {submittedReady && (
                <div
                  ref={summaryRef}
                  className="rounded-2xl border border-[#A855F7]/40 bg-[#1B1130] p-4 space-y-3"
                >
                  <p className="text-sm font-semibold text-white">
                    Resumo pronto para envio
                  </p>
                  <pre className="max-h-40 overflow-y-auto whitespace-pre-wrap rounded-xl bg-black/40 p-3 font-sans text-xs leading-relaxed text-[#E9E4F5]">
                    {whatsappMessage}
                  </pre>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="electric-cta flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Abrir WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-white hover:bg-white/[0.12] whitespace-nowrap cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#C084FC]" aria-hidden="true" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copiar resumo</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Sticky footer total + action */}
        {items.length > 0 && (
          <div className="shrink-0 border-t border-white/[0.09] bg-[#0A0612] px-5 py-4 space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-[#B9B1CA]">
                Subtotal (ilustrativo)
              </span>
              <span className="font-display text-xl font-bold text-white tabular-nums">
                {formatBRL(subtotal)}
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-[#9C92B0]">
              {STORE_CONFIG.demoNotice.checkoutNote}
            </p>
            <button
              type="submit"
              form="checkout-form"
              className="electric-cta flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
            >
              <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
              <span>Revisar e enviar pelo WhatsApp</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
