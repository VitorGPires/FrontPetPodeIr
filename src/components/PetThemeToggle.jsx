import { useEffect, useRef, useState } from 'react';
import { Cat, Dog } from 'lucide-react';

// Articulated SVG Paw without any wrist cut line so it blends seamlessly with the furry arm behind the card
function PetPawSvg({ pet, className = '' }) {
  const isCat = pet === 'cat';
  const furMain = isCat ? '#D5CFC7' : '#E59A4B';
  const furShade = isCat ? '#B6AEA4' : '#C27034';
  const outline = isCat ? '#4A453F' : '#5B341D';
  const padColor = isCat ? '#E8959E' : '#6B4229';

  return (
    <svg
      viewBox="0 0 36 38"
      className={`w-[32px] h-[34px] drop-shadow-xs ${className}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Seamless wrist extension (no bottom stroke!) */}
      <path
        d="M8 38V18C8 12.5 12 9 18 9C24 9 28 12.5 28 18V38H8Z"
        fill={furMain}
      />
      {/* Side outlines only (open bottom wrist) */}
      <path
        d="M8 38V18C8 12.5 12 9 18 9C24 9 28 12.5 28 18V38"
        stroke={outline}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Three rounded toes at top */}
      <ellipse cx="11.5" cy="9.5" rx="3.4" ry="4.4" fill={furMain} stroke={outline} strokeWidth="1.5" />
      <ellipse cx="18" cy="7.5" rx="3.7" ry="4.8" fill={furMain} stroke={outline} strokeWidth="1.5" />
      <ellipse cx="24.5" cy="9.5" rx="3.4" ry="4.4" fill={furMain} stroke={outline} strokeWidth="1.5" />
      {/* Subtle tabby stripes for cat or warm shading for dog */}
      {isCat ? (
        <path
          d="M12 24H16M20 24H24M14 30H22"
          stroke={furShade}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ) : (
        <ellipse cx="18" cy="25" rx="5.5" ry="3.8" fill="#FCEAD2" opacity="0.65" />
      )}
      {/* Cute toe bean pads */}
      <circle cx="11.5" cy="9.2" r="1.3" fill={padColor} />
      <circle cx="18" cy="7.2" r="1.5" fill={padColor} />
      <circle cx="24.5" cy="9.2" r="1.3" fill={padColor} />
      <ellipse cx="18" cy="14.5" rx="3.4" ry="2.4" fill={padColor} />
    </svg>
  );
}

export default function PetThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [animatingPet, setAnimatingPet] = useState(null); // 'cat' | 'dog' | null
  const [isPressing, setIsPressing] = useState(false);
  const [impactKey, setImpactKey] = useState(0);

  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const applyTheme = (nextDark) => {
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
  };

  const handleToggle = () => {
    if (animatingPet) return;

    const nextDark = !isDark;
    const pet = nextDark ? 'cat' : 'dog'; // Cat activates Dark, Dog activates Light

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      applyTheme(nextDark);
      return;
    }

    setAnimatingPet(pet);

    // At ~240ms (~46% of 520ms): crisp tap moment
    const tPress = window.setTimeout(() => {
      setIsPressing(true);
      setImpactKey((k) => k + 1);
      applyTheme(nextDark);
    }, 240);

    const tRelease = window.setTimeout(() => {
      setIsPressing(false);
    }, 360);

    const tEnd = window.setTimeout(() => {
      setAnimatingPet(null);
    }, 540);

    timersRef.current.push(tPress, tRelease, tEnd);
  };

  // Which pet is poised behind the switch right now
  const activePet = animatingPet || (isDark ? 'dog' : 'cat');
  // Pixel-exact alignment: Dog center = 24px (left 15px), Cat center = 56px (left 47px)
  const pawHorizontalClass = activePet === 'cat' ? 'left-[47px]' : 'left-[15px]';
  const armColor = activePet === 'cat' ? '#D5CFC7' : '#E59A4B';
  const armBorder = activePet === 'cat' ? '#4A453F' : '#5B341D';
  const tooltipText = isDark ? 'Ativar Modo Dia (Cachorro)' : 'Ativar Modo Noite (Gato)';
  const showTooltip = (isHovered || isFocused) && !animatingPet;

  return (
    <div className="relative inline-flex items-center">
      {/* Discreet Tooltip on hover/focus (positioned below so it never clips at top of viewport) */}
      <div
        role="tooltip"
        className={`pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-3 px-2.5 py-1 rounded-[6px] text-[11px] font-medium whitespace-nowrap border shadow-xs transition-all duration-150 z-30 ${
          isDark
            ? 'bg-[#1A2420] border-[#2D3D37] text-[#F4F0E8]'
            : 'bg-[#172B24] border-[#172B24] text-[#FFFFFF]'
        } ${showTooltip ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1'}`}
      >
        {tooltipText}
      </div>

      {/* Hover fingertip peek from below the card (z-0) */}
      {!animatingPet && (
        <div
          className="absolute top-1 left-0 right-0 -bottom-5 z-0 overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          <div
            className={`absolute bottom-[14px] ${pawHorizontalClass} -ml-[7px] transition-all duration-200 ease-out ${
              isHovered ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'
            }`}
          >
            <PetPawSvg pet={activePet} className="scale-y-[-1]" />
          </div>
        </div>
      )}

      {/* Lightweight, crisp paw tap animation (z-20) */}
      {animatingPet && (
        <div
          key={`paw-${animatingPet}`}
          className={`animate-pet-paw absolute bottom-[6px] ${pawHorizontalClass} -ml-[7px] z-20 pointer-events-none`}
          aria-hidden="true"
        >
          <PetPawSvg pet={animatingPet} />
        </div>
      )}

      {/* Card Button (z-10) */}
      <button
        type="button"
        onClick={(e) => {
          e.currentTarget.blur();
          handleToggle();
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={(e) => {
          if (e.currentTarget.matches(':focus-visible')) {
            setIsFocused(true);
          }
        }}
        onBlur={() => setIsFocused(false)}
        aria-pressed={isDark}
        aria-label={tooltipText}
        className={`relative z-10 h-11 px-2 rounded-[10px] border flex items-center justify-center transition-all duration-200 cursor-pointer select-none ${
          isDark
            ? 'bg-[#1A2420] border-[#2D3D37] text-[#F3EFE7] hover:border-[#4B5E56]'
            : 'bg-[#FFFFFF] border-[#E5E0D6] text-[#172B24] hover:border-[#D1C9BC]'
        } ${isPressing ? '-translate-y-[1px] scale-[0.985]' : ''}`}
      >
        {/* Switch Pill (Dog left = Light, Cat right = Dark, elastic sliding thumb) */}
        <span
          className={`relative w-[62px] h-[30px] rounded-full border p-0.5 flex items-center justify-between transition-all duration-200 shrink-0 ${
            isDark
              ? 'bg-[#111815] border-[#2D3D37]'
              : 'bg-[#F3EFE7] border-[#E5E0D6]'
          } ${isPressing ? 'scale-[0.92]' : 'scale-100'}`}
        >
          {/* Impact Pulse Ring at press moment */}
          {impactKey > 0 && isPressing && (
            <span
              key={`ring-${impactKey}`}
              className={`animate-pet-impact absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-2 pointer-events-none ${
                isDark
                  ? 'right-1 border-amber-400/80'
                  : 'left-1 border-[#D9531E]'
              }`}
            />
          )}

          {/* Sliding Thumb with elastic cubic-bezier(0.34, 1.56, 0.64, 1) */}
          <span
            className={`absolute top-[2px] left-[2px] w-[24px] h-[24px] rounded-full shadow-xs transition-transform duration-350 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
              isDark
                ? 'translate-x-[32px] bg-[#2C473D]'
                : 'translate-x-0 bg-[#D9531E]'
            }`}
          />

          {/* Dog Icon (Left = Light Mode) */}
          <span className="relative z-10 w-6 h-6 flex items-center justify-center">
            <Dog
              className={`w-3.5 h-3.5 transition-all duration-200 ${
                !isDark
                  ? 'text-[#FFFFFF] drop-shadow-[0_0_6px_rgba(255,214,170,0.85)]'
                  : 'text-[#A6B5AE]'
              }`}
              strokeWidth={2}
            />
          </span>

          {/* Cat Icon (Right = Dark Mode) */}
          <span className="relative z-10 w-6 h-6 flex items-center justify-center">
            <Cat
              className={`w-3.5 h-3.5 transition-all duration-200 ${
                isDark
                  ? 'text-[#FFFFFF] drop-shadow-[0_0_6px_rgba(251,191,36,0.7)]'
                  : 'text-[#4B5550]'
              }`}
              strokeWidth={2}
            />
          </span>
        </span>
      </button>
    </div>
  );
}
