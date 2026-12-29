import { useRef, useState } from 'react';
import {
  ArrowRight,
  Clock,
  MapPin,
  Pause,
  Play,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { getStoreOpenStatus } from '../utils/order';
import { TiltFrame } from './TiltFrame';
import { SafeImage } from './SafeMedia';

interface HeroProps {
  onStartOrder: () => void;
}

export function Hero({ onStartOrder }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const openStatus = getStoreOpenStatus(new Date(), STORE_CONFIG);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-white/[0.07] pt-8 pb-10 sm:pt-10 sm:pb-12 lg:pt-10 lg:pb-12"
    >
      {/* Atmospheric electric purple lighting behind showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-[#9333EA]/22 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-8rem] left-[-6%] h-[24rem] w-[24rem] rounded-full bg-[#6D28D9]/18 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Clear editorial pitch + 1 primary CTA */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="mb-4 flex flex-col gap-1 text-sm text-[#C4B5FD] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2.5">
              <span>Bom Jardim, Ipatinga - MG</span>
              <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                ·
              </span>
              <span className="inline-flex items-center gap-1 tabular-nums text-[#FDE68A]">
                <Star className="h-3.5 w-3.5 fill-[#F5B942] text-[#F5B942]" aria-hidden="true" />
                {STORE_CONFIG.rating.value.toFixed(1).replace('.', ',')} ({STORE_CONFIG.rating.count}{' '}
                {STORE_CONFIG.rating.sourceLabel})
              </span>
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white">
              O açaí de Ipatinga em uma nova experiência digital.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#B9B1CA] sm:text-lg">
              {STORE_CONFIG.slogan} Sabor cremoso, ingredientes selecionados,
              complementos generosos e entrega rápida — monte seu pedido online e
              envie direto pelo WhatsApp.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartOrder}
                className="electric-cta inline-flex items-center gap-2.5 rounded-xl px-7 py-3.5 text-base font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07050C]"
              >
                <span>Pedir agora</span>
                <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
              </button>

              <a
                href="#cardapio"
                className="inline-flex items-center gap-2 rounded-xl border border-white/14 bg-white/[0.03] px-6 py-3.5 text-base font-medium text-[#E9E4F5] transition-colors hover:border-[#A855F7]/50 hover:bg-white/[0.07] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
              >
                Ver cardápio
              </a>
            </div>

            <p className="mt-5 text-xs text-[#958BA9] leading-relaxed max-w-lg">
              {openStatus.label} · {STORE_CONFIG.contact.phoneDisplay} · Cardápio
              demonstrativo editável integrado ao WhatsApp.
            </p>
          </div>

          {/* Right column: 3D Tilt Stage showcasing real Jungle Açaí media */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[336px]">
              {/* Primary real Jungle Açaí Barca video */}
              <TiltFrame
                maxTilt={5}
                className="overflow-hidden rounded-3xl border border-[#C084FC]/25 bg-[#120C20] shadow-[0_28px_80px_-20px_rgba(147,51,234,0.45)]"
              >
                <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#0E091A]">
                  <video
                    ref={videoRef}
                    src="/assets/aistudio/snapinsta-1798559199514_aea3034f.mp4"
                    poster="/assets/aistudio/image_296d6073.png"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-label="Vídeo real de montagem de barca na Jungle Açaí Delivery"
                    className="h-full w-full object-cover"
                  />
                  {/* Scrim for guaranteed legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07050C]/92 via-[#07050C]/45 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                    <div>
                      <p className="text-xs font-medium text-[#D8B4FE]">
                        Registro real da marca
                      </p>
                      <p className="font-display text-base font-semibold text-white leading-tight">
                        Montagem da Barca Jungle
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo'}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md hover:bg-black/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                      >
                        {isPlaying ? (
                          <Pause className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Play className="h-4 w-4 ml-0.5" aria-hidden="true" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={isMuted ? 'Ativar som do vídeo' : 'Silenciar vídeo'}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md hover:bg-black/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                      >
                        {isMuted ? (
                          <VolumeX className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Volume2 className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </TiltFrame>

              {/* Real secondary product preview anchored cleanly beside frame */}
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {[
                  {
                    src: '/assets/aistudio/image_a31282b9.png',
                    alt: 'Tigelas reais de açaí com frutas e complementos',
                  },
                  {
                    src: '/assets/aistudio/image_296d6073.png',
                    alt: 'Marmita real de açaí da Jungle com morango e chocolate',
                  },
                  {
                    src: '/assets/aistudio/image_ce408bf6.png',
                    alt: 'Close-up real de creme de morango, sucrilhos e leite em pó',
                  },
                ].map((thumb) => (
                  <div
                    key={thumb.src}
                    className="overflow-hidden rounded-xl border border-white/10 bg-[#120C20] aspect-[4/3]"
                  >
                    <SafeImage
                      src={thumb.src}
                      alt={thumb.alt}
                      loading="eager"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column confirmed factual strip below hero split */}
        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-[#0D0817]/95 px-5 py-4">
            <p className="text-xs text-[#A79FB8]">Avaliação pública</p>
            <p className="mt-1 font-display text-xl font-semibold text-white tabular-nums">
              5,0 estrelas
            </p>
            <p className="mt-0.5 text-xs text-[#B9B1CA] tabular-nums">
              {STORE_CONFIG.rating.count} avaliações registradas
            </p>
          </div>
          <div className="bg-[#0D0817]/95 px-5 py-4">
            <p className="flex items-center gap-1.5 text-xs text-[#A79FB8]">
              <Clock className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
              Funcionamento
            </p>
            <p className="mt-1 font-display text-xl font-semibold text-white">
              Tarde e noite
            </p>
            <p className="mt-0.5 text-xs text-[#B9B1CA]">
              Terça a Domingo até 00h00
            </p>
          </div>
          <div className="bg-[#0D0817]/95 px-5 py-4">
            <p className="flex items-center gap-1.5 text-xs text-[#A79FB8]">
              <MapPin className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
              Endereço
            </p>
            <p className="mt-1 font-display text-xl font-semibold text-white">
              Bom Jardim
            </p>
            <p className="mt-0.5 text-xs text-[#B9B1CA]">
              Rua Avenca, 1264 · Ipatinga
            </p>
          </div>
          <div className="bg-[#0D0817]/95 px-5 py-4">
            <p className="text-xs text-[#A79FB8]">Canal de pedidos</p>
            <p className="mt-1 font-display text-xl font-semibold text-white tabular-nums">
              {STORE_CONFIG.contact.phoneDisplay}
            </p>
            <p className="mt-0.5 text-xs text-[#B9B1CA]">
              WhatsApp público encontrado
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
