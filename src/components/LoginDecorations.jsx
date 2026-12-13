import { Check, CheckCircle2, Droplets, MapPin, Trees } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

const PAW_TRAIL = [
  { x: 90, y: 790, r: 42, s: 0.9 },
  { x: 155, y: 745, r: 48, s: 0.85 },
  { x: 215, y: 690, r: 40, s: 0.9 },
  { x: 280, y: 645, r: 46, s: 0.85 },
  { x: 342, y: 590, r: 38, s: 0.9 },
  { x: 408, y: 545, r: 44, s: 0.85 },
  { x: 472, y: 492, r: 40, s: 0.85 },
  { x: 1125, y: 375, r: 42, s: 0.85 },
  { x: 1192, y: 325, r: 46, s: 0.9 },
  { x: 1255, y: 270, r: 40, s: 0.85 },
  { x: 1322, y: 222, r: 46, s: 0.9 },
  { x: 1388, y: 168, r: 42, s: 0.85 },
  { x: 1455, y: 122, r: 46, s: 0.9 },
];

export default function LoginDecorations() {
  const reduced = useReducedMotion() ?? false;

  return (
    <div
      className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Brilho quente suave atrás do card central */}
      <div
        className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full opacity-45 dark:opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(242, 166, 118, 0.34) 0%, rgba(250, 240, 225, 0.14) 48%, transparent 72%)',
        }}
      />

      {/* Trilha diagonal de patinhas + elementos com profundidade (foco e desfoque) */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
      >
        <defs>
          <filter id="login-depth-blur-sm" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
          <filter id="login-depth-blur-md" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.8" />
          </filter>
        </defs>

        {/* Trilha diagonal guiando o olhar até o card */}
        <g className="login-deco-trail">
          {PAW_TRAIL.map((p, i) => (
            <g
              key={i}
              transform={`translate(${p.x} ${p.y}) rotate(${p.r}) scale(${p.s})`}
              opacity={i % 2 === 0 ? 0.55 : 0.42}
            >
              <path d="M-8 4 C-8 -3 8 -3 8 4 C8 9 3 11 0 9 C-3 11 -8 9 -8 4 Z" />
              <ellipse cx="-10" cy="-5" rx="2.8" ry="3.8" transform="rotate(-18 -10 -5)" />
              <ellipse cx="-3.5" cy="-9" rx="2.8" ry="4" transform="rotate(-6 -3.5 -9)" />
              <ellipse cx="3.8" cy="-9" rx="2.8" ry="4" transform="rotate(6 3.8 -9)" />
              <ellipse cx="10.2" cy="-4.5" rx="2.8" ry="3.8" transform="rotate(18 10.2 -4.5)" />
            </g>
          ))}
        </g>

        {/* Elementos desfocados ao fundo (profundidade) */}
        <g filter="url(#login-depth-blur-md)" className="login-deco-accent" opacity="0.52">
          <g transform="translate(230 150) rotate(-18) scale(2.1)">
            <path d="M-10 4 C-10 -4 10 -4 10 4 C10 11 4 13 0 11 C-4 13 -10 11 -10 4 Z" />
            <ellipse cx="-12" cy="-6" rx="3.4" ry="4.4" transform="rotate(-18 -12 -6)" />
            <ellipse cx="-4.2" cy="-11" rx="3.4" ry="4.6" transform="rotate(-6 -4.2 -11)" />
            <ellipse cx="4.5" cy="-11" rx="3.4" ry="4.6" transform="rotate(6 4.5 -11)" />
            <ellipse cx="12.2" cy="-5.5" rx="3.4" ry="4.4" transform="rotate(18 12.2 -5.5)" />
          </g>
          <g transform="translate(1350 760) rotate(24) scale(1.9)" className="login-deco-bone" strokeWidth="2.2">
            <path d="M-18 -5 C-23 -11 -30 -7 -27 0 C-30 7 -23 11 -18 5 L18 5 C23 11 30 7 27 0 C30 -7 23 -11 18 -5 Z" />
          </g>
        </g>

        {/* Elementos em plano médio (leve desfoque) */}
        <g filter="url(#login-depth-blur-sm)" opacity="0.68">
          <g transform="translate(1150 135) scale(1.25)" fill="none" className="login-deco-yarn" strokeWidth="2.1" strokeLinecap="round">
            <circle cx="0" cy="0" r="20" className="login-deco-yarn-fill" />
            <path d="M-15 -7 Q-2 -14 14 -6 M-18 1 Q0 -6 17 3 M-14 10 Q2 3 13 12 M-8 -16 Q-2 0 -10 15" />
            <path d="M13 13 Q26 14 28 24 Q29 29 22 30" />
          </g>
          <g transform="translate(130 470) rotate(-28) scale(1.3)" className="login-deco-bone" strokeWidth="2.2">
            <path d="M-18 -5 C-23 -11 -30 -7 -27 0 C-30 7 -23 11 -18 5 L18 5 C23 11 30 7 27 0 C30 -7 23 -11 18 -5 Z" />
          </g>
        </g>

        {/* Elementos nítidos em primeiro plano */}
        <g opacity="0.82">
          <g transform="translate(1455 445) rotate(14) scale(1.4)" className="login-deco-accent">
            <path d="M-10 4 C-10 -4 10 -4 10 4 C10 11 4 13 0 11 C-4 13 -10 11 -10 4 Z" />
            <ellipse cx="-12" cy="-6" rx="3.4" ry="4.4" transform="rotate(-18 -12 -6)" />
            <ellipse cx="-4.2" cy="-11" rx="3.4" ry="4.6" transform="rotate(-6 -4.2 -11)" />
            <ellipse cx="4.5" cy="-11" rx="3.4" ry="4.6" transform="rotate(6 4.5 -11)" />
            <ellipse cx="12.2" cy="-5.5" rx="3.4" ry="4.4" transform="rotate(18 12.2 -5.5)" />
          </g>
          <g transform="translate(275 815) scale(1.35)" fill="none" className="login-deco-yarn" strokeWidth="2.1" strokeLinecap="round">
            <circle cx="0" cy="0" r="19" className="login-deco-yarn-fill" />
            <path d="M-15 -7 Q-2 -14 14 -6 M-18 1 Q0 -6 17 3 M-14 10 Q2 3 13 12 M-8 -16 Q-2 0 -10 15" />
            <path d="M13 13 Q26 14 28 24 Q29 29 22 30" />
          </g>
          <g transform="translate(420 140) rotate(18) scale(1.15)" className="login-deco-bone" strokeWidth="2.2">
            <path d="M-18 -5 C-23 -11 -30 -7 -27 0 C-30 7 -23 11 -18 5 L18 5 C23 11 30 7 27 0 C30 -7 23 -11 18 -5 Z" />
          </g>
          <g className="login-deco-sparkle">
            <path d="M350 725 L354 736 L365 740 L354 744 L350 755 L346 744 L335 740 L346 736 Z" />
            <path d="M1245 585 L1248 593 L1256 596 L1248 599 L1245 607 L1242 599 L1234 596 L1242 593 Z" />
          </g>
        </g>
      </svg>

      {/* Âncora central alinhada ao card de 488px: os dois elementos orbitam a ~44–54px das bordas do formulário */}
      <div className="hidden min-[1100px]:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-[488px]">
        {/* ESQUERDA (acima do meio): Mini-card de lugar real da home */}
        <motion.div
          animate={reduced ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pet-card absolute right-[calc(100%+36px)] xl:right-[calc(100%+52px)] top-[27%] w-[252px] xl:w-[276px] p-3.5 -rotate-3"
        >
          <div className="relative h-[138px] xl:h-[148px] rounded-[14px] overflow-hidden border border-[#E5E0D6]">
            <img
              src="/images/hero-dog-beach.jpg"
              alt=""
              className="w-full h-full object-cover"
              draggable={false}
            />
            <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#DCF5E8] border border-[#B8E6CE] text-[#2E7D5B] text-[12px] font-bold shadow-xs">
              Pet Amigável ✓
            </span>
          </div>

          <div className="mt-3 px-0.5">
            <p className="font-heading text-[16px] xl:text-[17px] font-bold text-[#172B24] leading-snug flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#BF4616] shrink-0" strokeWidth={2} />
              Praia da Barra
            </p>
            <p className="mt-1 text-[13px] text-[#4B5550] leading-snug flex items-center gap-1.5">
              <Droplets className="w-3.5 h-3.5 text-[#66706B] shrink-0" strokeWidth={1.8} />
              Na areia com guia · Ducha na saída
            </p>
          </div>
        </motion.div>

        {/* DIREITA (abaixo do meio): Mini-card de regra verificada no estilo dos selos do site */}
        <motion.div
          animate={reduced ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 7.5, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
          className="pet-card absolute left-[calc(100%+36px)] xl:left-[calc(100%+52px)] top-[53%] w-[252px] xl:w-[276px] p-5 rotate-3"
        >
          <div className="flex items-start gap-3">
            <span className="w-11 h-11 rounded-[14px] bg-[#DCF5E8] border border-[#B8E6CE] text-[#2E7D5B] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" strokeWidth={2.1} />
            </span>
            <div className="min-w-0">
              <span className="pet-badge inline-block px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.06em]">
                Verificado
              </span>
              <p className="mt-1 font-heading text-[16px] xl:text-[17px] font-bold text-[#172B24] leading-tight">
                Regras 100% claras
              </p>
            </div>
          </div>

          <div className="mt-3.5 pt-3 border-t border-[#E5E0D6] flex flex-wrap gap-1.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full pet-surface-soft text-[12.5px] font-medium text-[#172B24]">
              <Check className="w-3.5 h-3.5 text-[#2E7D5B] shrink-0" strokeWidth={2.2} />
              Aceita cães grandes
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full pet-surface-soft text-[12.5px] font-medium text-[#172B24]">
              <Trees className="w-3.5 h-3.5 text-[#4B5550] shrink-0" strokeWidth={1.8} />
              Área externa
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
