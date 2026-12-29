import { useMemo, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { ADDON_GROUPS, BUILDER_SIZES } from '../data/menu';
import { STORE_CONFIG } from '../config/store';
import { CartItem, SelectedAddon } from '../types';
import { buildCartKey, calculateUnitPrice, formatBRL } from '../utils/order';
import { TiltFrame } from './TiltFrame';
import { SafeImage } from './SafeMedia';

interface BuilderSectionProps {
  onAddToCart: (item: CartItem) => void;
}

const SIZE_IMAGES: Record<string, { src: string; alt: string }> = {
  'builder-copo-p': {
    src: '/assets/aistudio/image_6eb0e79e.png',
    alt: 'Copo oficial Açaí Jungle em camadas com morango e banana',
  },
  'builder-copo-m': {
    src: '/assets/aistudio/image_6eb0e79e.png',
    alt: 'Copo oficial Açaí Jungle em camadas com morango e banana',
  },
  'builder-marmita': {
    src: '/assets/aistudio/image_296d6073.png',
    alt: 'Marmita montada da Jungle Açaí com frutas, chocolate e leite em pó',
  },
  'builder-barca': {
    src: '/assets/aistudio/image_a31282b9.png',
    alt: 'Tigela generosa de açaí com frutas e complementos da Jungle Açaí',
  },
};

export function BuilderSection({ onAddToCart }: BuilderSectionProps) {
  const [sizeId, setSizeId] = useState(BUILDER_SIZES[2].id);
  const [selectedAddons, setSelectedAddons] = useState<SelectedAddon[]>([]);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedSize =
    BUILDER_SIZES.find((s) => s.id === sizeId) ?? BUILDER_SIZES[0];

  const unitPrice = useMemo(
    () => calculateUnitPrice(selectedSize.price, selectedAddons, ADDON_GROUPS),
    [selectedSize.price, selectedAddons]
  );

  const previewImage = SIZE_IMAGES[sizeId] ?? SIZE_IMAGES['builder-marmita'];

  const toggleOption = (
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
      if (inGroup.length >= maxSelect) return prev;
      return [...prev, { groupId, groupTitle, optionId, name, extraPrice }];
    });
  };

  const handleAddBuilt = () => {
    const cartKey = buildCartKey(
      'montado-custom-demo',
      selectedSize.id,
      selectedAddons,
      ''
    );
    onAddToCart({
      cartKey,
      productId: 'montado-custom-demo',
      productName: 'Açaí Montado (exemplo)',
      image: previewImage.src,
      sizeId: selectedSize.id,
      sizeLabel: selectedSize.label,
      basePrice: selectedSize.price,
      addons: selectedAddons,
      quantity: 1,
      notes: '',
      unitPrice,
      isDemo: true,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <section
      id="montar"
      className="border-y border-white/[0.07] bg-[#0B0714]/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#C084FC]">
            Montador interativo
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Monte sua combinação antes de chamar no WhatsApp
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#B9B1CA]">
            Selecione o formato e os acompanhamentos inspirados nas montagens
            reais da Jungle Açaí. Os nomes e preços abaixo são exemplos
            demonstrativos editáveis.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Interactive step selector */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                01. Formato e tamanho
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {BUILDER_SIZES.map((size) => {
                  const active = size.id === sizeId;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSizeId(size.id)}
                      className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] ${
                        active
                          ? 'border-[#A855F7] bg-[#9333EA]/22 text-white'
                          : 'border-white/10 bg-white/[0.03] text-[#D8D0E8] hover:border-white/25'
                      }`}
                    >
                      <p className="text-sm font-semibold leading-snug">
                        {size.label}
                      </p>
                      <p className="mt-1 text-xs text-[#A79FB8]">
                        {size.description}
                      </p>
                      <p className="mt-2 text-sm font-semibold tabular-nums text-[#E9D5FF]">
                        {formatBRL(size.price)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {ADDON_GROUPS.map((group, idx) => {
              const countInGroup = selectedAddons.filter(
                (a) => a.groupId === group.id
              ).length;
              return (
                <div
                  key={group.id}
                  className="border-t border-white/[0.08] pt-5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-white">
                      0{idx + 2}. {group.title}
                    </h3>
                    <span className="text-xs text-[#A79FB8] tabular-nums">
                      {countInGroup}/{group.maxSelect}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.options.map((opt) => {
                      const active = selectedAddons.some(
                        (a) => a.groupId === group.id && a.optionId === opt.id
                      );
                      const disabled =
                        !active &&
                        group.maxSelect > 1 &&
                        countInGroup >= group.maxSelect;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={disabled}
                          onClick={() =>
                            toggleOption(
                              group.id,
                              group.title,
                              group.maxSelect,
                              opt.id,
                              opt.name,
                              opt.extraPrice
                            )
                          }
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] ${
                            active
                              ? 'border-[#C084FC] bg-[#9333EA] text-white cursor-pointer'
                              : disabled
                                ? 'border-white/5 bg-white/[0.01] text-white/30 cursor-not-allowed'
                                : 'border-white/12 bg-white/[0.03] text-[#D8D0E8] hover:border-[#A855F7]/50 cursor-pointer'
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                          <span>{opt.name}</span>
                          {opt.extraPrice > 0 && (
                            <span className="tabular-nums text-[11px] opacity-80">
                              +{formatBRL(opt.extraPrice)}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live 3D summary card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <TiltFrame
              maxTilt={4}
              className="glass-panel-strong overflow-hidden rounded-3xl shadow-[0_24px_64px_-24px_rgba(147,51,234,0.45)]"
            >
              <div className="relative h-56 w-full overflow-hidden bg-[#120C20]">
                {sizeId === 'builder-barca' ? (
                  <video
                    src="/assets/aistudio/snapinsta-1798559199514_aea3034f.mp4"
                    poster={previewImage.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-label="Vídeo real de montagem da Barca Jungle"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <SafeImage
                    src={previewImage.src}
                    alt={previewImage.alt}
                    className="h-full w-full object-cover"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0A1A] via-[#0F0A1A]/35 to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="text-xs text-[#D8B4FE]">
                    {STORE_CONFIG.demoNotice.priceTag}
                  </p>
                  <p className="font-display text-2xl font-bold text-white">
                    {selectedSize.label}
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-white/[0.08]">
                  <span className="text-sm text-[#B9B1CA]">Total ilustrativo</span>
                  <span className="font-display text-2xl font-bold text-white tabular-nums">
                    {formatBRL(unitPrice)}
                  </span>
                </div>

                <div className="mt-4 min-h-[5.5rem]">
                  <p className="text-xs text-[#A79FB8]">Resumo selecionado</p>
                  {selectedAddons.length === 0 ? (
                    <p className="mt-2 text-sm text-[#8F86A3]">
                      Escolha cremes, frutas ou complementos ao lado para montar
                      seu pedido.
                    </p>
                  ) : (
                    <p className="mt-2 text-sm leading-relaxed text-[#E9E4F5]">
                      {selectedAddons.map((a) => a.name).join(' · ')}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={handleAddBuilt}
                    className="electric-cta inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="h-4.5 w-4.5" aria-hidden="true" />
                        <span>Adicionado ao pedido</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4.5 w-4.5" aria-hidden="true" />
                        <span>Adicionar combinação ao pedido</span>
                      </>
                    )}
                  </button>
                  {selectedAddons.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedAddons([])}
                      className="rounded-xl border border-white/10 px-4 py-2 text-xs font-medium text-[#B9B1CA] hover:bg-white/[0.05] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
                    >
                      Limpar seleção
                    </button>
                  )}
                </div>
              </div>
            </TiltFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
