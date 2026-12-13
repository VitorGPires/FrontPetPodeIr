import { PawPrint } from 'lucide-react';
import MascotPeek from './mascote/MascotPeek';

const FOOTER_PAWS = [
  { x: 110, y: 185, r: 68, s: 0.9 },
  { x: 195, y: 205, r: 78, s: 0.85 },
  { x: 285, y: 182, r: 72, s: 0.9 },
  { x: 375, y: 204, r: 80, s: 0.85 },
  { x: 465, y: 186, r: 74, s: 0.85 },
  { x: 965, y: 190, r: 70, s: 0.85 },
  { x: 1055, y: 210, r: 78, s: 0.9 },
  { x: 1145, y: 184, r: 72, s: 0.85 },
  { x: 1235, y: 204, r: 80, s: 0.9 },
  { x: 1325, y: 182, r: 72, s: 0.85 },
];

export default function Footer({
  onNavigate,
  onSelectCategory,
  onOpenRegisterPlace,
  onOpenLogin,
}) {
  const goCategory = (catId) => {
    onSelectCategory?.(catId);
    onNavigate?.('explore');
  };

  const linkClass =
    'pet-focus-ring inline-flex items-center min-h-[44px] text-[15px] text-[#4B5550] hover:text-[#BF4616] transition-colors duration-200 rounded-[8px] cursor-pointer';

  return (
    <footer className="relative z-10 mt-24 sm:mt-28 overflow-x-clip">
      {/* Gatinho laranja espiando a borda superior esquerda do footer (somente desktop; no mobile fica apenas o cachorrinho no card) */}
      <div className="relative max-w-[1280px] mx-auto pointer-events-none select-none" aria-hidden="true">
        <div className="hidden md:block absolute left-10 lg:left-16 -top-[87px] w-[160px] z-20">
          <MascotPeek species="cat" state="idle" followCursor={false} />
        </div>
      </div>

      {/* Forma orgânica suave na transição para o chão da cena */}
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="block w-full h-[42px] sm:h-[64px] -mb-px pointer-events-none select-none"
        aria-hidden="true"
      >
        <path
          d="M0 44 C220 4 460 12 720 34 C980 56 1220 10 1440 36 L1440 72 L0 72 Z"
          className="footer-wave-fill"
        />
      </svg>

      {/* Corpo do chão */}
      <div className="footer-ground relative">
        {/* Trilha discreta de patinhas atravessando o chão */}
        <svg
          viewBox="0 0 1440 300"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none select-none absolute inset-0 w-full h-full opacity-55"
          aria-hidden="true"
        >
          <g className="footer-paw-trail">
            {FOOTER_PAWS.map((p, i) => (
              <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r}) scale(${p.s})`}>
                <path d="M-8 4 C-8 -3 8 -3 8 4 C8 9 3 11 0 9 C-3 11 -8 9 -8 4 Z" />
                <circle cx="-9" cy="-4" r="2.6" />
                <circle cx="-3" cy="-8" r="2.6" />
                <circle cx="3.5" cy="-8" r="2.6" />
                <circle cx="9.2" cy="-3.5" r="2.6" />
              </g>
            ))}
          </g>
        </svg>

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-8 pt-12 pb-9">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Esquerda: Marca + frase + Instagram */}
            <div className="lg:col-span-3 space-y-3">
              <a
                href="#explorar"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('explore');
                }}
                className="pet-focus-ring inline-flex items-center gap-3 min-h-[44px] rounded-[12px] group"
              >
                <span className="w-10 h-10 rounded-[12px] bg-[#172B24] text-[#FFFFFF] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-[1.03] motion-reduce:transition-none">
                  <PawPrint className="w-5 h-5" strokeWidth={1.8} />
                </span>
                <span className="font-heading text-[22px] font-bold tracking-[-0.02em] text-[#172B24]">
                  PetPodeIr
                </span>
              </a>

              <p className="font-heading text-[18px] font-bold text-[#172B24] leading-snug">
                Seu pet merece ir junto.
              </p>
              <p className="text-[14.5px] text-[#4B5550] leading-relaxed max-w-[30ch]">
                Regras pet-friendly verificadas em todo o Brasil.
              </p>

              <div className="pt-1">
                <a
                  href="https://www.instagram.com/petpodeir/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram do PetPodeIr"
                  className="pet-focus-ring inline-flex items-center gap-2 min-h-[44px] text-[15px] font-medium text-[#4B5550] hover:text-[#BF4616] transition-colors duration-200 rounded-[8px]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>@petpodeir</span>
                </a>
              </div>
            </div>

            {/* Centro: 3 colunas de links (sem repetir "Cadastrar meu lugar") */}
            <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-6">
              {/* Coluna 1: Explorar */}
              <nav aria-label="Explorar categorias">
                <h3 className="font-heading text-[15px] font-bold text-[#172B24] mb-2">
                  Explorar
                </h3>
                <ul className="space-y-0.5">
                  <li>
                    <button type="button" onClick={() => goCategory('praia')} className={linkClass}>
                      Praias
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => goCategory('hospedagem')} className={linkClass}>
                      Hospedagens
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => goCategory('restaurante')} className={linkClass}>
                      Restaurantes
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => goCategory('passeios')} className={linkClass}>
                      Passeios
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => onNavigate?.('medicos')} className={linkClass}>
                      Médicos Veterinários
                    </button>
                  </li>
                </ul>
              </nav>

              {/* Coluna 2: Para parceiros */}
              <nav aria-label="Para parceiros">
                <h3 className="font-heading text-[15px] font-bold text-[#172B24] mb-2">
                  Para parceiros
                </h3>
                <ul className="space-y-0.5">
                  <li>
                    <button type="button" onClick={() => onNavigate?.('plans')} className={linkClass}>
                      Planos
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => onNavigate?.('vitrine')} className={linkClass}>
                      Vitrine
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={onOpenLogin} className={linkClass}>
                      Entrar
                    </button>
                  </li>
                </ul>
              </nav>

              {/* Coluna 3: Ajuda */}
              <nav aria-label="Ajuda" className="col-span-2 sm:col-span-1">
                <h3 className="font-heading text-[15px] font-bold text-[#172B24] mb-2">
                  Ajuda
                </h3>
                <ul className="space-y-0.5">
                  <li>
                    <button type="button" onClick={() => onNavigate?.('plans')} className={linkClass}>
                      Como funciona
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => goCategory('all')} className={linkClass}>
                      Regras verificadas
                    </button>
                  </li>
                  <li>
                    <a
                      href="https://www.instagram.com/petpodeir/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Fale com a gente
                    </a>
                  </li>
                </ul>
              </nav>
            </div>

            {/* Direita: Card de convite para parceiros com cachorrinho espiando sobre a borda */}
            <div className="lg:col-span-4 relative mt-14 lg:mt-2">
              <div
                className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 bottom-[calc(100%-1px)] w-[142px] sm:w-[154px] z-20"
                aria-hidden="true"
              >
                <MascotPeek species="dog" state="idle" followCursor={false} />
              </div>

              <div className="relative z-10 pet-card p-6 text-left">
                <h3 className="font-heading text-[20px] font-bold text-[#172B24] leading-snug">
                  Tem um local pet-friendly?
                </h3>
                <p className="mt-1.5 text-[14.5px] text-[#4B5550] leading-relaxed">
                  Apareça para milhares de tutores em todo o Brasil.
                </p>

                <button
                  type="button"
                  onClick={onOpenRegisterPlace}
                  className="pet-btn-cta footer-cta-card-radius pet-focus-ring mt-5 w-full inline-flex items-center justify-center min-h-[44px] h-12 px-6 font-sans text-[15px] font-semibold cursor-pointer whitespace-nowrap"
                >
                  <svg
                    viewBox="0 0 220 48"
                    fill="currentColor"
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                  >
                    {[
                      { x: 30, y: 33, rot: '28deg', cls: 'cta-paw cta-paw-1' },
                      { x: 110, y: 15, rot: '38deg', cls: 'cta-paw cta-paw-2' },
                      { x: 186, y: 29, rot: '24deg', cls: 'cta-paw cta-paw-3' },
                    ].map((p, idx) => (
                      <g
                        key={idx}
                        className={p.cls}
                        style={{
                          transformOrigin: `${p.x}px ${p.y}px`,
                          '--paw-rot': p.rot,
                        }}
                      >
                        <g transform={`translate(${p.x} ${p.y}) scale(0.68)`}>
                          <path d="M-8 4 C-8 -3 8 -3 8 4 C8 9 3 11 0 9 C-3 11 -8 9 -8 4 Z" />
                          <circle cx="-9" cy="-4" r="2.7" />
                          <circle cx="-3" cy="-8" r="2.7" />
                          <circle cx="3.5" cy="-8" r="2.7" />
                          <circle cx="9.2" cy="-3.5" r="2.7" />
                        </g>
                      </g>
                    ))}
                  </svg>
                  <span className="relative z-10">Cadastrar meu lugar</span>
                </button>
              </div>
            </div>
          </div>

          {/* Linha final separada por linha fina e quente */}
          <div className="mt-10 pt-6 border-t border-[#E5E0D6] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[14px] text-[#4B5550]">
            <p>© 2026 PetPodeIr · Seu pet merece ir junto.</p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#termos"
                onClick={(e) => e.preventDefault()}
                className="pet-focus-ring inline-flex items-center min-h-[44px] text-[14px] font-medium text-[#4B5550] hover:text-[#BF4616] transition-colors duration-200 rounded-[8px]"
              >
                Termos de uso
              </a>
              <a
                href="#privacidade"
                onClick={(e) => e.preventDefault()}
                className="pet-focus-ring inline-flex items-center min-h-[44px] text-[14px] font-medium text-[#4B5550] hover:text-[#BF4616] transition-colors duration-200 rounded-[8px]"
              >
                Privacidade
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
