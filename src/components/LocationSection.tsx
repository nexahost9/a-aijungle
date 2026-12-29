import { useState } from 'react';
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Search,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import {
  buildMapsDirectionsUrl,
  checkDeliveryArea,
  getActiveChannels,
} from '../utils/order';

export function LocationSection() {
  const [neighborhoodInput, setNeighborhoodInput] = useState('');
  const [areaResult, setAreaResult] = useState<{
    matched: boolean;
    message: string;
  } | null>(null);

  const activeChannels = getActiveChannels(STORE_CONFIG);
  const directionsUrl = buildMapsDirectionsUrl(STORE_CONFIG);

  const handleCheckArea = (e: React.FormEvent) => {
    e.preventDefault();
    setAreaResult(checkDeliveryArea(neighborhoodInput, STORE_CONFIG));
  };

  return (
    <section
      id="localizacao"
      className="border-t border-white/[0.07] bg-[#0B0714]/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#C084FC]">
            Localização e canais
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Bom Jardim, Ipatinga - MG
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#B9B1CA]">
            Atendimento focado em delivery no período da tarde e noite. Confira o
            endereço, trace a rota ou fale direto pelo canal ativo.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Static Google Maps iframe (zero API key required for Netlify) */}
          <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-white/12 bg-[#120C20] min-h-[340px]">
            <iframe
              title={`Mapa — ${STORE_CONFIG.address.full}`}
              src={STORE_CONFIG.address.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[340px] w-full border-0"
              style={{
                filter: 'grayscale(0.35) invert(0.92) contrast(0.92) hue-rotate(205deg)',
              }}
            />
          </div>

          {/* Confirmed info + active channels + delivery area check */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="glass-panel rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#C084FC]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    Endereço
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#C5BED4]">
                    {STORE_CONFIG.address.street}
                    <br />
                    {STORE_CONFIG.address.neighborhood}, {STORE_CONFIG.address.city}{' '}
                    - {STORE_CONFIG.address.state}
                    <br />
                    CEP <span className="tabular-nums">{STORE_CONFIG.address.postalCode}</span>
                  </p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#A855F7]/45 bg-[#9333EA]/18 px-4 py-2 text-sm font-medium text-[#F3E8FF] transition-colors hover:bg-[#9333EA] hover:text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    <span>Como chegar</span>
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/[0.08] pt-5">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#C084FC]"
                  aria-hidden="true"
                />
                <div className="w-full">
                  <h3 className="font-display text-base font-semibold text-white">
                    Horário de funcionamento
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {STORE_CONFIG.hours.map((row) => (
                      <li
                        key={row.days}
                        className="flex items-center justify-between gap-4 text-[#C5BED4]"
                      >
                        <span>{row.days}</span>
                        <span className="tabular-nums text-white font-medium">
                          {row.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/[0.08] pt-5">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#C084FC]"
                  aria-hidden="true"
                />
                <div className="w-full">
                  <h3 className="font-display text-base font-semibold text-white">
                    Canais ativos
                  </h3>
                  <p className="mt-1 text-sm tabular-nums text-[#E9E4F5]">
                    {STORE_CONFIG.contact.phoneDisplay}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeChannels.map((ch) => (
                      <a
                        key={ch.id}
                        href={ch.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/14 bg-white/[0.05] px-4 py-2 text-sm font-medium text-white hover:border-[#A855F7]/60 hover:bg-[#9333EA]/25 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#C084FC]" aria-hidden="true" />
                        <span>{ch.label}</span>
                        <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#9C92B0]">
                    Outros canais (iFood, Instagram, 99Food, Keeta) permanecem
                    ocultos até que os links oficiais sejam confirmados na
                    configuração do site.
                  </p>
                </div>
              </div>
            </div>

            {/* Configurable Delivery Neighborhood Checker */}
            <div className="glass-panel rounded-2xl p-6">
              <h3 className="font-display text-base font-semibold text-white">
                Consultar área de entrega
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#A79FB8]">
                Lista configurável pelo estabelecimento.
              </p>
              <form onSubmit={handleCheckArea} className="mt-3 flex gap-2">
                <label htmlFor="neighborhood-search" className="sr-only">
                  Nome do bairro
                </label>
                <input
                  id="neighborhood-search"
                  type="text"
                  value={neighborhoodInput}
                  onChange={(e) => setNeighborhoodInput(e.target.value)}
                  placeholder="Digite seu bairro (ex.: Bom Jardim)"
                  className="min-w-0 flex-1 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-[#827897] focus:border-[#A855F7] focus:outline-none focus:ring-2 focus:ring-[#A855F7]/30"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#A855F7]/45 bg-[#9333EA]/25 px-4 py-2.5 text-sm font-medium text-white hover:bg-[#9333EA] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  <span>Consultar</span>
                </button>
              </form>
              {areaResult && (
                <p
                  role="status"
                  className={`mt-3 text-xs leading-relaxed ${
                    areaResult.matched ? 'text-[#D8B4FE]' : 'text-[#C5BED4]'
                  }`}
                >
                  {areaResult.message}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
