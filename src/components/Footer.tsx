import { STORE_CONFIG } from '../config/store';
import { buildMapsDirectionsUrl, getActiveChannels } from '../utils/order';

export function Footer() {
  const activeChannels = getActiveChannels(STORE_CONFIG);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#050309] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-xl font-bold tracking-tight text-white">
              {STORE_CONFIG.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#9C92B0]">
              {STORE_CONFIG.address.full}
            </p>
            <p className="mt-1 text-sm tabular-nums text-[#C5BED4]">
              {STORE_CONFIG.contact.phoneDisplay}
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-sm">
            <div>
              <p className="font-medium text-white">Navegação</p>
              <ul className="mt-3 space-y-2 text-[#9C92B0]">
                <li>
                  <a href="#cardapio" className="hover:text-white transition-colors">
                    Cardápio
                  </a>
                </li>
                <li>
                  <a href="#montar" className="hover:text-white transition-colors">
                    Montar pedido
                  </a>
                </li>
                <li>
                  <a href="#avaliacoes" className="hover:text-white transition-colors">
                    Avaliações
                  </a>
                </li>
                <li>
                  <a href="#localizacao" className="hover:text-white transition-colors">
                    Localização
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-medium text-white">Canais</p>
              <ul className="mt-3 space-y-2 text-[#9C92B0]">
                {activeChannels.map((ch) => (
                  <li key={ch.id}>
                    <a
                      href={ch.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      {ch.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={buildMapsDirectionsUrl(STORE_CONFIG)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Como chegar
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-xs text-[#7E7491] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {STORE_CONFIG.name}. Todos os direitos reservados.
          </p>
          <p>
            Estrutura demonstrativa editável · Confirme preços e disponibilidade
            ao pedir.
          </p>
        </div>
      </div>
    </footer>
  );
}
