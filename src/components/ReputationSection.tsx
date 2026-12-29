import { Star } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';

export function ReputationSection() {
  return (
    <section id="avaliacoes" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Confirmed Rating Showcase */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#C084FC]">
              Reputação pública
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Nota máxima entre quem já pediu
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B9B1CA]">
              Resumo dos principais pontos elogiados nas avaliações públicas
              confirmadas da Jungle Açaí Delivery em Ipatinga.
            </p>

            <div className="mt-8 glass-panel rounded-2xl p-6">
              <div className="flex items-end gap-4">
                <span className="font-display text-5xl font-bold tracking-tight text-white tabular-nums">
                  {STORE_CONFIG.rating.value.toFixed(1).replace('.', ',')}
                </span>
                <div className="pb-1.5">
                  <div
                    className="flex items-center gap-1"
                    aria-label="5 de 5 estrelas"
                  >
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star
                        key={i}
                        className="h-4.5 w-4.5 fill-[#F5B942] text-[#F5B942]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-sm text-[#C5BED4] tabular-nums">
                    {STORE_CONFIG.rating.count} {STORE_CONFIG.rating.sourceLabel}
                  </p>
                </div>
              </div>
              <p className="mt-4 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-[#9C92B0]">
                Exibimos apenas a média pública e os temas recorrentes
                confirmados — sem depoimentos fictícios.
              </p>
            </div>
          </div>

          {/* 5 Confirmed Praise Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {STORE_CONFIG.praiseHighlights.map((item, index) => (
              <article
                key={item.id}
                className={`glass-panel rounded-2xl p-5 sm:p-6 ${
                  index === 0 ? 'sm:col-span-2' : ''
                }`}
              >
                <p className="text-xs font-medium text-[#C084FC] tabular-nums">
                  0{index + 1}. Destaque dos clientes
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B9B1CA]">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
