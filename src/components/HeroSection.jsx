import { useRef, useState } from 'react';
import {
  BadgeCheck,
  Check,
  CheckCircle2,
  MapPin,
  PawPrint,
  ShieldCheck,
} from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 'praia',
    shortLabel: 'Praia',
    src: '/images/hero-dog-beach.jpg',
    alt: 'Cão correndo livre na praia da Barra da Lagoa em Florianópolis',
    place: 'Praia da Barra',
    pillTitle: 'Pet Amigável',
    pillSub: '100% Verificado',
    rule: 'Na areia com guia · Ducha na saída',
    flip: true,
  },
  {
    id: 'pousada',
    shortLabel: 'Pousada',
    src: '/images/place-pousada.jpg',
    alt: 'Pousada boutique pet-friendly com piscina e jardim em Florianópolis',
    place: 'Pousada Capharas',
    pillTitle: 'Pet Amigável',
    pillSub: '100% Verificado',
    rule: 'Todos os portes · Jardim cercado',
    flip: false,
  },
  {
    id: 'deck',
    shortLabel: 'Restaurante',
    src: '/images/place-restaurante.jpg',
    alt: 'Restaurante com deck coberto de frente para a lagoa na Barra da Lagoa',
    place: 'Deck da Lagoa',
    pillTitle: 'Pet Amigável',
    pillSub: '100% Verificado',
    rule: 'Mesas cobertas · Sem taxa pet',
    flip: false,
  },
  {
    id: 'creche',
    shortLabel: 'Onde deixar',
    src: '/images/place-hotel-pet.jpg',
    alt: 'Creche e hotel pet com gramado cercado e monitoramento 24h',
    place: 'Recanto Pet Barra',
    pillTitle: 'Creche Segura',
    pillSub: '100% Verificado',
    rule: 'Creche cercada · Fotos a cada 2h',
    flip: false,
  },
];

const TRUST_BADGES = [
  { icon: CheckCircle2, label: '100% Verificado', enterDelay: '180ms' },
  { icon: ShieldCheck, label: 'Regras Claras', enterDelay: '280ms' },
  { icon: MapPin, label: 'Mais de 1.200 locais', enterDelay: '380ms' },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoveringDeck, setIsHoveringDeck] = useState(false);
  const touchStartX = useRef(null);

  const total = HERO_SLIDES.length;

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 36) {
      if (deltaX > 0) goPrev();
      else goNext();
    }
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  // Computes the relative stack position (0 = front, 1 = next, 2 = third, 3 = departing/back)
  const getStackStyle = (idx) => {
    const offset = (idx - activeIndex + total) % total;
    const hoverSpread = isHoveringDeck ? 1 : 0;

    if (offset === 0) {
      return {
        zIndex: 4,
        opacity: 1,
        transform: 'translate3d(0px, 0px, 0) scale(1) rotate(0deg)',
        filter: 'brightness(1)',
        pointerEvents: 'auto',
      };
    }

    if (offset === 1) {
      const tx = 22 + hoverSpread * 10;
      const ty = 12 + hoverSpread * 3;
      const rot = 2.2 + hoverSpread * 1.1;
      return {
        zIndex: 3,
        opacity: 0.94,
        transform: `translate3d(${tx}px, ${ty}px, 0) scale(0.95) rotate(${rot}deg)`,
        filter: 'brightness(0.94)',
        pointerEvents: 'auto',
      };
    }

    if (offset === 2) {
      const tx = 40 + hoverSpread * 16;
      const ty = 22 + hoverSpread * 6;
      const rot = 4.2 + hoverSpread * 1.6;
      return {
        zIndex: 2,
        opacity: 0.72,
        transform: `translate3d(${tx}px, ${ty}px, 0) scale(0.90) rotate(${rot}deg)`,
        filter: 'brightness(0.88)',
        pointerEvents: 'auto',
      };
    }

    // Card that just left the front glides back smoothly behind the deck
    return {
      zIndex: 1,
      opacity: 0,
      transform: 'translate3d(-32px, -10px, 0) scale(0.92) rotate(-3deg)',
      filter: 'brightness(0.85)',
      pointerEvents: 'none',
    };
  };

  return (
    <section id="explorar" className="pt-8 md:pt-12 pb-8 md:pb-12">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Copy Column — 6 cols */}
          <div className="lg:col-span-6 min-w-0">
            <h1
              className="animate-hero-fade-up font-heading text-[28px] sm:text-[40px] lg:text-[56px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#172B24]"
              style={{ animationDelay: '0ms' }}
            >
              Onde seu{' '}
              <span className="relative inline-block whitespace-nowrap">
                pet pode
                {/* Hand-drawn terracotta underline */}
                <svg
                  viewBox="0 0 220 18"
                  className="absolute -bottom-1.5 left-0 w-full h-[12px] md:h-[16px] pointer-events-none"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 11.5C68 5.5 148 4.2 216 7.5"
                    stroke="#D9531E"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M68 15C120 12.2 172 11.8 206 13"
                    stroke="#D9531E"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
                {/* Three little editorial accent rays at top-right of "pode" */}
                <svg
                  viewBox="0 0 24 24"
                  className="absolute -top-3 -right-5 w-5 h-5 md:w-6 md:h-6 pointer-events-none"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 10L7 3M10 13L17 8M12 18L20 17"
                    stroke="#D9531E"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              entrar,
              <span className="block text-[#D9531E] mt-1">
                e onde ele fica quando não pode.
              </span>
            </h1>

            <p
              className="animate-hero-fade-up mt-4 md:mt-6 text-[16px] md:text-[20px] leading-[1.48] text-[#4B5550] max-w-[540px]"
              style={{ animationDelay: '120ms' }}
            >
              Hospedagens, restaurantes, praias e passeios com regras pet-friendly
              100% claras e atualizadas.
            </p>

            {/* Trust badges neatly aligned as a crisp horizontal strip under the copy */}
            <div
              className="animate-hero-fade-up mt-6 flex flex-wrap items-center gap-2"
              style={{ animationDelay: '200ms' }}
            >
              {TRUST_BADGES.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-[8px] bg-[#FFFFFF] border border-[#E5E0D6] text-[14px] font-semibold text-[#172B24]"
                >
                  <Icon className="w-4 h-4 text-[#172B24] shrink-0" strokeWidth={1.75} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Signature Stacked Photo-Deck Carousel — 6 cols */}
          <div className="lg:col-span-6 min-w-0">
            <div
              className="relative pr-6 sm:pr-12 pb-6 select-none"
              onMouseEnter={() => setIsHoveringDeck(true)}
              onMouseLeave={() => setIsHoveringDeck(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Layered 3D Card Stack Stage */}
              <div className="relative isolate aspect-[16/10] w-full">
                {HERO_SLIDES.map((slide, idx) => {
                  const isFront = idx === activeIndex;
                  const stackStyle = getStackStyle(idx);

                  return (
                    <div
                      key={slide.id}
                      onClick={() => {
                        if (!isFront) setActiveIndex(idx);
                        else goNext();
                      }}
                      role="button"
                      tabIndex={isFront ? 0 : -1}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') goNext();
                        if (e.key === 'ArrowLeft') goPrev();
                      }}
                      aria-label={
                        isFront
                          ? `${slide.place} — clique para ver o próximo local`
                          : `Trazer ${slide.place} para frente`
                      }
                      style={{
                        ...stackStyle,
                        transition:
                          'transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 480ms ease, filter 480ms ease',
                        willChange: 'transform, opacity',
                      }}
                      className={`absolute inset-0 rounded-[8px] overflow-hidden border bg-[#F3EFE7] cursor-pointer ${
                        isFront ? 'border-[#172B24]' : 'border-[#D1C9BC]'
                      }`}
                    >
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        draggable={false}
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out"
                        style={{
                          transform: `${slide.flip ? 'scaleX(-1) ' : ''}scale(${
                            isFront ? 1 : 1.06
                          })`,
                        }}
                      />

                      {/* Top Pill Badges (all slides) + Counter & Slim Bottom Caption */}
                      {isFront && (
                        <>
                          <div className="absolute top-3 left-3 z-10 pointer-events-none">
                            <span className="px-2 py-1 rounded-[8px] bg-[#172B24]/75 backdrop-blur-sm text-[#FFFFFF] text-[14px] font-medium leading-none tabular-nums">
                              0{activeIndex + 1}/0{total}
                            </span>
                          </div>

                          <div className="absolute top-3 right-3 z-10 flex flex-col items-end gap-1.5 pointer-events-none">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#DCF5E8] border border-[#B8E6CE] text-[#172B24] text-[14px] font-medium leading-none shadow-xs">
                              <PawPrint className="w-4 h-4 text-[#349B6B] fill-[#349B6B] shrink-0" strokeWidth={1.75} />
                              <span>{slide.pillTitle}</span>
                              <Check className="w-4 h-4 text-[#349B6B] shrink-0" strokeWidth={2.25} />
                            </span>
                            <span className="mr-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FCECC8] border border-[#F4D99B] text-[#172B24] text-[14px] font-medium leading-none shadow-xs">
                              <BadgeCheck className="w-4 h-4 text-[#FFFFFF] fill-[#E36544] shrink-0" strokeWidth={1.75} />
                              <span>{slide.pillSub}</span>
                            </span>
                          </div>

                          <div
                            key={`caption-${slide.id}`}
                            className="animate-deck-caption absolute bottom-3 left-3 right-3 rounded-[8px] bg-[#FFFFFF]/92 backdrop-blur-sm border border-[#E5E0D6] px-3 py-2 flex items-center justify-between gap-3"
                          >
                            <p className="text-[14px] leading-tight truncate">
                              <span className="font-heading font-bold text-[#172B24]">
                                {slide.place}
                              </span>
                              <span className="text-[#4B5550]"> — {slide.rule}</span>
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Deck Selector Tabs below stack */}
            <div className="mt-2 pr-0 sm:pr-12 flex flex-wrap items-center gap-1.5">
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="tablist"
                aria-label="Selecionar destaque do carrossel"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-9 px-3 rounded-[8px] border text-[14px] font-medium transition-all duration-200 active:scale-[0.97] cursor-pointer ${
                        isActive
                          ? 'bg-[#172B24] border-[#172B24] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] border-[#E5E0D6] text-[#4B5550] hover:border-[#172B24] hover:text-[#172B24]'
                      }`}
                    >
                      {slide.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
