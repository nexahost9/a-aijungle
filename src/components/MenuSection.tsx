import { useState } from 'react';
import { Info, Plus } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import { STORE_CONFIG } from '../config/store';
import { MenuCategoryId, MenuItem } from '../types';
import { formatBRL } from '../utils/order';
import { SafeImage } from './SafeMedia';

interface MenuSectionProps {
  onSelectProduct: (item: MenuItem) => void;
}

export function MenuSection({ onSelectProduct }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');

  const filteredItems =
    activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="cardapio" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-[#C084FC]">
              Estrutura de cardápio
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Explore os formatos e personalize
            </h2>
          </div>

          {/* Interactive segmented filter tabs */}
          <div
            role="tablist"
            aria-label="Filtrar categorias do cardápio"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#110B1F] p-1"
          >
            {MENU_CATEGORIES.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] ${
                    active
                      ? 'bg-[#9333EA] text-white shadow-sm'
                      : 'text-[#B9B1CA] hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clear honest disclosure about editable demo items */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#C084FC]/20 bg-[#160F28]/80 px-4 py-3 text-sm text-[#D8D0E8]">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#C084FC]"
            aria-hidden="true"
          />
          <p className="leading-relaxed">{STORE_CONFIG.demoNotice.menuBanner}</p>
        </div>

        {/* Uniform 3-column desktop / 2-column tablet / 1-column mobile grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filteredItems.map((item) => {
            const minPrice = Math.min(...item.sizes.map((s) => s.price));
            return (
              <article
                key={item.id}
                className="group glass-panel flex flex-col overflow-hidden rounded-2xl transition-transform duration-200 ease-out hover:-translate-y-1 hover:border-[#A855F7]/40"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#120C20]">
                  {item.videoPreview ? (
                    <video
                      src={item.videoPreview}
                      poster={item.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={item.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackLabel={item.name}
                      className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                        item.id === 'combo-duplo-demo' ? 'object-top' : 'object-center'
                      }`}
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#120D1E]/90 to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-[#A79FB8]">
                    {STORE_CONFIG.demoNotice.priceTag}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white leading-snug">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B9B1CA] flex-1">
                    {item.shortDescription}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <div>
                      <p className="text-xs text-[#9C92B0]">A partir de</p>
                      <p className="font-display text-lg font-semibold text-white tabular-nums">
                        {formatBRL(minPrice)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      aria-label={`Personalizar ${item.name}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#A855F7]/45 bg-[#9333EA]/20 px-4 py-2 text-sm font-medium text-[#F3E8FF] transition-colors hover:bg-[#9333EA] hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Personalizar</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
