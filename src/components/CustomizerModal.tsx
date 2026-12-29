import { useEffect, useMemo, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { ADDON_GROUPS } from '../data/menu';
import { STORE_CONFIG } from '../config/store';
import { CartItem, MenuItem, SelectedAddon } from '../types';
import { buildCartKey, calculateUnitPrice, formatBRL } from '../utils/order';
import { SafeImage } from './SafeMedia';

interface CustomizerModalProps {
  product: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

export function CustomizerModal({
  product,
  onClose,
  onAddToCart,
}: CustomizerModalProps) {
  const [selectedSizeId, setSelectedSizeId] = useState('');
  const [selectedAddons, setSelectedAddons] = useState<SelectedAddon[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!product) return;
    setSelectedSizeId(product.sizes[0]?.id ?? '');
    setSelectedAddons([]);
    setQuantity(1);
    setNotes('');
  }, [product]);

  useEffect(() => {
    if (!product) return;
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
  }, [product, onClose]);

  const groups = useMemo(() => {
    if (!product) return [];
    return ADDON_GROUPS.filter((g) => product.addonGroupIds.includes(g.id));
  }, [product]);

  if (!product) return null;

  const currentSize =
    product.sizes.find((s) => s.id === selectedSizeId) ?? product.sizes[0];
  const unitPrice = calculateUnitPrice(
    currentSize?.price ?? 0,
    selectedAddons,
    groups
  );
  const totalPrice = unitPrice * quantity;

  const toggleAddon = (
    groupId: string,
    groupTitle: string,
    maxSelect: number,
    optionId: string,
    name: string,
    extraPrice: number
  ) => {
    setSelectedAddons((prev) => {
      const exists = prev.some(
        (a) => a.groupId === groupId && a.optionId === optionId
      );
      if (exists) {
        return prev.filter(
          (a) => !(a.groupId === groupId && a.optionId === optionId)
        );
      }
      const inGroup = prev.filter((a) => a.groupId === groupId);
      if (maxSelect === 1) {
        return [
          ...prev.filter((a) => a.groupId !== groupId),
          { groupId, groupTitle, optionId, name, extraPrice },
        ];
      }
      if (inGroup.length >= maxSelect) {
        return prev;
      }
      return [...prev, { groupId, groupTitle, optionId, name, extraPrice }];
    });
  };

  const handleConfirm = () => {
    if (!currentSize) return;
    const cartKey = buildCartKey(
      product.id,
      currentSize.id,
      selectedAddons,
      notes
    );
    onAddToCart({
      cartKey,
      productId: product.id,
      productName: product.name,
      image: product.image,
      sizeId: currentSize.id,
      sizeLabel: currentSize.label,
      basePrice: currentSize.price,
      addons: selectedAddons,
      quantity,
      notes: notes.trim(),
      unitPrice,
      isDemo: product.isDemo,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-panel-strong flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl shadow-2xl">
        {/* Top image + close */}
        <div className="relative h-48 sm:h-56 w-full shrink-0 overflow-hidden bg-[#120C20]">
          <SafeImage
            src={product.image}
            alt={product.imageAlt}
            loading="eager"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0A1A] via-[#0F0A1A]/40 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar personalização"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md hover:bg-black/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="absolute bottom-4 left-5 right-5">
            <p className="text-xs font-medium text-[#D8B4FE]">
              {STORE_CONFIG.demoNotice.priceTag} · {product.visualNote}
            </p>
            <h2
              id="customizer-title"
              className="mt-1 font-display text-2xl font-bold text-white"
            >
              {product.name}
            </h2>
          </div>
        </div>

        {/* Scrollable customization body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          <p className="text-sm leading-relaxed text-[#C5BED4]">
            {product.fullDescription}
          </p>

          {/* Size selection */}
          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Escolha o tamanho
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {product.sizes.map((size) => {
                const selected = size.id === currentSize?.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSizeId(size.id)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] ${
                      selected
                        ? 'border-[#A855F7] bg-[#9333EA]/20 text-white'
                        : 'border-white/10 bg-white/[0.03] text-[#D8D0E8] hover:border-white/25'
                    }`}
                  >
                    <span className="text-sm font-medium">{size.label}</span>
                    <span className="text-sm font-semibold tabular-nums text-[#E9D5FF]">
                      {formatBRL(size.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Addon groups */}
          {groups.map((group) => {
            const countInGroup = selectedAddons.filter(
              (a) => a.groupId === group.id
            ).length;
            return (
              <div key={group.id} className="border-t border-white/[0.08] pt-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-white">
                    {group.title}
                  </h3>
                  <span className="text-xs text-[#A79FB8] tabular-nums">
                    {countInGroup}/{group.maxSelect} selecionadas
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#A79FB8]">{group.subtitle}</p>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {group.options.map((opt) => {
                    const checked = selectedAddons.some(
                      (a) => a.groupId === group.id && a.optionId === opt.id
                    );
                    const disabled =
                      !checked &&
                      group.maxSelect > 1 &&
                      countInGroup >= group.maxSelect;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={disabled}
                        onClick={() =>
                          toggleAddon(
                            group.id,
                            group.title,
                            group.maxSelect,
                            opt.id,
                            opt.name,
                            opt.extraPrice
                          )
                        }
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] ${
                          checked
                            ? 'border-[#A855F7] bg-[#9333EA]/20 text-white cursor-pointer'
                            : disabled
                              ? 'border-white/5 bg-white/[0.01] text-white/35 cursor-not-allowed'
                              : 'border-white/10 bg-white/[0.03] text-[#D8D0E8] hover:border-white/25 cursor-pointer'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border ${
                              checked
                                ? 'border-[#C084FC] bg-[#9333EA] text-white'
                                : 'border-white/25'
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                          </span>
                          <span className="truncate">{opt.name}</span>
                        </span>
                        <span className="text-xs tabular-nums text-[#C4B5FD] shrink-0">
                          {opt.extraPrice > 0 ? `+ ${formatBRL(opt.extraPrice)}` : 'Incluso'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Notes */}
          <div className="border-t border-white/[0.08] pt-5">
            <label
              htmlFor="item-notes"
              className="block font-display text-base font-semibold text-white"
            >
              Observações do item
            </label>
            <textarea
              id="item-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex.: mandar colher separada, pouco leite condensado, confirmar sabores disponíveis..."
              className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-[#827897] focus:border-[#A855F7] focus:outline-none focus:ring-2 focus:ring-[#A855F7]/30"
            />
          </div>
        </div>

        {/* Sticky footer actions */}
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.09] bg-[#0B0714] px-5 py-4">
          <div className="inline-flex items-center rounded-xl border border-white/12 bg-white/[0.04]">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Diminuir quantidade"
              className="inline-flex h-10 w-10 items-center justify-center text-[#E5E0F0] hover:bg-white/[0.06] rounded-l-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span
              className="min-w-[2.25rem] text-center text-sm font-semibold tabular-nums text-white"
              aria-live="polite"
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Aumentar quantidade"
              className="inline-flex h-10 w-10 items-center justify-center text-[#E5E0F0] hover:bg-white/[0.06] rounded-r-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            className="electric-cta flex-1 sm:flex-initial inline-flex items-center justify-center gap-3 rounded-xl px-6 py-3 text-sm font-semibold text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
          >
            <span>Adicionar ao pedido</span>
            <span className="tabular-nums text-[#F3E8FF]">
              {formatBRL(totalPrice)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
