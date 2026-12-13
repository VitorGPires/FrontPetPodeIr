import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MapPinPlus, Menu, PawPrint, User, X } from 'lucide-react';
import PetThemeToggle from './PetThemeToggle';

const NAV_ITEMS = [
  { id: 'explore', label: 'Explorar', href: '#explorar' },
  { id: 'plans', label: 'Planos', href: '#planos' },
  { id: 'vitrine', label: 'Vitrine', href: '#vitrine' },
  { id: 'medicos', label: 'Médicos Veterinários', href: '#medicos' },
];

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BF4616]';

export default function Header({
  currentPage = 'explore',
  authMode = 'login',
  onNavigate,
  onOpenRegisterModal,
  onOpenLogin,
}) {
  const reduced = useReducedMotion() ?? false;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full px-3 sm:px-6 pt-3 pb-1 pointer-events-none">
      <div className="max-w-[1280px] mx-auto pointer-events-auto">
        {/* Pílula flutuante em vidro creme */}
        <div
          className={`nav-pill rounded-[22px] border backdrop-blur-md transition-all duration-200 motion-reduce:transition-none flex items-center justify-between gap-2 sm:gap-3 ${
            scrolled
              ? 'nav-pill-scrolled h-[60px] px-3 sm:px-4 md:px-6'
              : 'h-[68px] px-3 sm:px-5 md:px-7'
          }`}
        >
          {/* Esquerda: Logo PetPodeIr */}
          <a
            href="#explorar"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigate?.('explore');
            }}
            className={`inline-flex items-center gap-3 min-h-[44px] pr-2 rounded-[14px] shrink-0 group ${FOCUS_RING}`}
          >
            <span className="w-10 h-10 rounded-[12px] bg-[#172B24] text-[#FFFFFF] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-[1.03] motion-reduce:transition-none">
              <PawPrint className="w-5 h-5" strokeWidth={1.8} />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-heading text-[20px] font-bold tracking-[-0.02em] text-[#172B24]">
                PetPodeIr
              </span>
              <span className="text-[13px] text-[#4B5550] hidden sm:block">
                Viaje com seu pet
              </span>
            </span>
          </a>

          {/* Centro: Navegação principal */}
          <nav
            className="hidden lg:flex items-center gap-2 xl:gap-4"
            aria-label="Navegação principal"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.(item.id);
                  }}
                  className={`relative inline-flex items-center min-h-[44px] px-3 rounded-[10px] font-sans text-[15px] transition-colors duration-200 motion-reduce:transition-none ${FOCUS_RING} ${
                    isActive
                      ? 'text-[#BF4616] font-semibold'
                      : 'text-[#172B24] font-medium hover:text-[#BF4616]'
                  }`}
                >
                  <span className="relative inline-block pb-0.5">
                    {item.label}
                    {isActive && (
                      <motion.svg
                        layoutId={reduced ? undefined : 'nav-active-scribble'}
                        viewBox="0 0 220 18"
                        fill="none"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute -bottom-1.5 left-0 w-full h-[8px] text-[#D9531E] pointer-events-none"
                      >
                        <path
                          d="M4 11.5C68 5.5 148 4.2 216 7.5"
                          stroke="currentColor"
                          strokeWidth="6"
                          strokeLinecap="round"
                        />
                        <path
                          d="M68 15C120 12.2 172 11.8 206 13"
                          stroke="currentColor"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                      </motion.svg>
                    )}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Direita: tema discreto + link "Entrar" + botão principal "Cadastrar meu lugar" */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden sm:flex items-center nav-toggle-subtle">
              <PetThemeToggle />
            </div>

            {/* Botão secundário "Entrar" em formato pílula com ícone de pessoa */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenLogin) onOpenLogin();
                else onNavigate?.('login');
              }}
              aria-current={currentPage === 'login' && authMode === 'login' ? 'page' : undefined}
              className={`hidden sm:inline-flex items-center justify-center gap-2 min-h-[44px] h-11 px-4 rounded-full border font-sans text-[15px] transition-all duration-200 cursor-pointer whitespace-nowrap ${FOCUS_RING} ${
                currentPage === 'login' && authMode === 'login'
                  ? 'border-[#BF4616] bg-[#FFF0E5] text-[#BF4616] font-semibold ring-2 ring-[#BF4616]/25'
                  : 'border-[#D1C9BC] bg-transparent text-[#172B24] font-medium hover:border-[#BF4616] hover:text-[#BF4616] hover:bg-[#FFF0E5]/70'
              }`}
            >
              <User className="w-4 h-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
              <span>Entrar</span>
            </button>

            {/* Botão principal "Cadastrar meu lugar" em pílula, com MapPinPlus + trilha de 3 patinhas no hover */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRegisterModal?.();
              }}
              aria-current={currentPage === 'login' && authMode === 'register' ? 'page' : undefined}
              className={`pet-btn-cta inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] h-11 px-3 sm:px-5 font-sans text-[13px] sm:text-[15px] font-semibold cursor-pointer whitespace-nowrap ${FOCUS_RING} ${
                currentPage === 'login' && authMode === 'register'
                  ? 'ring-2 ring-[#BF4616]/45 ring-offset-2 ring-offset-[#FAF8F5] dark:ring-offset-[#18221E]'
                  : ''
              }`}
            >
              <svg
                viewBox="0 0 180 44"
                fill="currentColor"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                {[
                  { x: 24, y: 31, rot: '28deg', cls: 'cta-paw cta-paw-1' },
                  { x: 88, y: 14, rot: '38deg', cls: 'cta-paw cta-paw-2' },
                  { x: 152, y: 27, rot: '24deg', cls: 'cta-paw cta-paw-3' },
                ].map((p, idx) => (
                  <g
                    key={idx}
                    className={p.cls}
                    style={{
                      transformOrigin: `${p.x}px ${p.y}px`,
                      '--paw-rot': p.rot,
                    }}
                  >
                    <g transform={`translate(${p.x} ${p.y}) scale(0.65)`}>
                      <path d="M-8 4 C-8 -3 8 -3 8 4 C8 9 3 11 0 9 C-3 11 -8 9 -8 4 Z" />
                      <circle cx="-9" cy="-4" r="2.7" />
                      <circle cx="-3" cy="-8" r="2.7" />
                      <circle cx="3.5" cy="-8" r="2.7" />
                      <circle cx="9.2" cy="-3.5" r="2.7" />
                    </g>
                  </g>
                ))}
              </svg>
              <MapPinPlus className="relative z-10 w-4 h-4 shrink-0" strokeWidth={2.1} aria-hidden="true" />
              <span className="relative z-10 sm:hidden">Cadastrar lugar</span>
              <span className="relative z-10 hidden sm:inline">Cadastrar meu lugar</span>
            </button>

            {/* Menu hambúrguer (mobile/tablet) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              className={`lg:hidden inline-flex w-11 h-11 rounded-[12px] items-center justify-center text-[#172B24] hover:text-[#BF4616] hover:bg-[#FFF0E5] transition-colors duration-200 cursor-pointer ${FOCUS_RING}`}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.9} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.9} />
              )}
            </button>
          </div>
        </div>

        {/* Painel flutuante creme no celular */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 nav-pill rounded-[20px] border backdrop-blur-md p-3 shadow-lg">
            <nav className="flex flex-col gap-1" aria-label="Navegação mobile">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center min-h-[48px] px-4 rounded-[12px] text-[16px] transition-colors duration-150 ${FOCUS_RING} ${
                      isActive
                        ? 'text-[#BF4616] font-semibold'
                        : 'text-[#172B24] font-medium hover:text-[#BF4616]'
                    }`}
                  >
                    <span className="relative inline-block pb-0.5">
                      {item.label}
                      {isActive && (
                        <svg
                          viewBox="0 0 220 18"
                          fill="none"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className="absolute -bottom-1 left-0 w-full h-[7px] text-[#D9531E] pointer-events-none"
                        >
                          <path
                            d="M4 11.5C68 5.5 148 4.2 216 7.5"
                            stroke="currentColor"
                            strokeWidth="6"
                            strokeLinecap="round"
                          />
                          <path
                            d="M68 15C120 12.2 172 11.8 206 13"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}
                    </span>
                  </a>
                );
              })}

              <div className="sm:hidden mt-2 pt-2 border-t border-[#E5E0D6] flex items-center justify-between px-1">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onOpenLogin) onOpenLogin();
                    else onNavigate?.('login');
                  }}
                  className={`inline-flex items-center min-h-[44px] px-3 rounded-[10px] text-[15px] font-medium text-[#4B5550] hover:text-[#BF4616] transition-colors cursor-pointer ${FOCUS_RING}`}
                >
                  Entrar
                </button>
                <div className="nav-toggle-subtle">
                  <PetThemeToggle />
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
