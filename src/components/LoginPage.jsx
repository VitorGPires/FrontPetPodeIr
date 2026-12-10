import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Lock, Mail, PawPrint } from 'lucide-react';

const MASCOT_FRAMES = {
  center: '/mascot/dog-center.png',
  left: '/mascot/dog-left.png',
  right: '/mascot/dog-right.png',
  down: '/mascot/dog-down.png',
  'down-left': '/mascot/dog-down-left.png',
  'up-left': '/mascot/dog-up-left.png',
  'up-right': '/mascot/dog-up-right.png',
  hide: '/mascot/dog-hide.png',
  peek: '/mascot/dog-peek.png',
};

export default function LoginPage({ onBackToExplore }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [focusedField, setFocusedField] = useState(null); // 'email' | 'password' | null
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [gazeFrame, setGazeFrame] = useState('center');

  const mascotRef = useRef(null);
  const passwordInputRef = useRef(null);
  const lastFrameRef = useRef('center');
  const lastSwitchTimeRef = useRef(0);

  // Preload and eagerly decode all 9 mascot frames into GPU memory
  useEffect(() => {
    Object.values(MASCOT_FRAMES).forEach((src) => {
      const img = new Image();
      img.src = src;
      if (img.decode) {
        img.decode().catch(() => {});
      }
    });
  }, []);

  // Track mouse smoothly with debounced sprite switching (paws stay planted firmly on card border)
  useEffect(() => {
    if (submitted || showPassword || focusedField === 'password') {
      return;
    }

    let rafId = null;
    const handleMouseMove = (e) => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const el = mascotRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height * 0.5;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);

        let nextFrame = 'center';
        if (dist >= 75) {
          const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
          if (deg >= -155 && deg < -90) {
            nextFrame = 'up-left';
          } else if (deg >= -90 && deg < -25) {
            nextFrame = 'up-right';
          } else if (deg >= -25 && deg < 45) {
            nextFrame = 'right';
          } else if (deg >= 45 && deg < 105) {
            nextFrame = 'down';
          } else if (deg >= 105 && deg < 150) {
            nextFrame = 'down-left';
          } else {
            nextFrame = 'left';
          }
        }

        // Prevent rapid flickering across angle boundaries
        const now = performance.now();
        if (nextFrame !== lastFrameRef.current && now - lastSwitchTimeRef.current > 55) {
          lastFrameRef.current = nextFrame;
          lastSwitchTimeRef.current = now;
          setGazeFrame(nextFrame);
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [submitted, showPassword, focusedField]);

  // Compute active frame based on form interaction priority
  let activeFrame = gazeFrame;
  if (submitted) {
    activeFrame = 'center';
  } else if (showPassword) {
    activeFrame = 'peek';
  } else if (focusedField === 'password') {
    activeFrame = 'hide';
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-transparent flex flex-col items-center justify-center px-4 py-12 transition-colors">
      {/* Mascot + Card Container */}
      <div className="relative w-full max-w-[420px] mt-32">
        {/* 9-frame Sprite Mascot planted firmly (80.2% of 220px = 176px) on the card's top border */}
        <div
          ref={mascotRef}
          className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 -top-[176px] w-[220px] h-[220px] z-20"
          aria-hidden="true"
        >
          {Object.entries(MASCOT_FRAMES).map(([key, src]) => (
            <img
              key={key}
              src={src}
              alt=""
              decoding="sync"
              className="absolute inset-0 w-full h-full object-contain"
              style={{
                opacity: activeFrame === key ? 1 : 0,
                visibility: activeFrame === key ? 'visible' : 'hidden',
              }}
              draggable={false}
            />
          ))}
        </div>

        {/* Cream Centered Login Card (#FAF8F5, z-10) */}
        <div className="relative z-10 rounded-[16px] bg-[#FAF8F5] border border-[#E5E0D6] shadow-lg px-6 sm:px-8 pt-10 pb-8">
          {/* Brand Title */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-8 h-8 rounded-[8px] bg-[#172B24] text-[#FFFFFF] flex items-center justify-center">
                <PawPrint className="w-4 h-4" strokeWidth={1.85} />
              </span>
              <span className="font-heading text-[22px] font-bold tracking-[-0.02em] text-[#172B24]">
                PetPodeIr
              </span>
            </div>
            <h1 className="font-heading text-[24px] font-bold text-[#172B24] leading-tight">
              {submitted ? 'Login realizado!' : 'Acesse sua conta'}
            </h1>
            <p className="text-[14px] text-[#66706B] mt-1">
              {submitted
                ? 'Seu painel de parceiro já está pronto.'
                : 'Área exclusiva para lugares, clínicas e lojas parceiras.'}
            </p>
          </div>

          {submitted ? (
            <div className="text-center py-3 animate-modal-in">
              <div className="w-12 h-12 rounded-full bg-[#DCF5E8] text-[#2E7D5B] flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <p className="text-[14px] text-[#4B5550] mb-5">
                Conectado como <strong className="text-[#172B24]">{email}</strong>
              </p>
              <button
                type="button"
                onClick={onBackToExplore}
                className="w-full h-11 rounded-[10px] bg-[#172B24] hover:bg-[#233E34] text-[#FFFFFF] text-[14px] font-semibold transition-colors cursor-pointer"
              >
                Ir para o PetPodeIr
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setShowPassword(false);
                  setPassword('');
                }}
                className="mt-2.5 w-full h-10 rounded-[10px] border border-[#E5E0D6] text-[#4B5550] hover:text-[#172B24] text-[13px] font-medium transition-colors cursor-pointer"
              >
                Entrar com outra conta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-[13px] font-semibold text-[#172B24] mb-1.5"
                >
                  E-mail
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#66706B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="voce@suaempresa.com.br"
                    autoComplete="email"
                    className="w-full h-11 pl-10 pr-3.5 rounded-[10px] bg-[#FFFFFF] border border-[#E5E0D6] text-[14px] text-[#172B24] placeholder:text-[#8FA098] focus:outline-none focus:border-[#D9531E] transition-colors"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label
                  htmlFor="login-password"
                  className="block text-[13px] font-semibold text-[#172B24] mb-1.5"
                >
                  Senha
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#66706B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={passwordInputRef}
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full h-11 pl-10 pr-11 rounded-[10px] bg-[#FFFFFF] border border-[#E5E0D6] text-[14px] text-[#172B24] placeholder:text-[#8FA098] focus:outline-none focus:border-[#D9531E] transition-colors"
                  />
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setShowPassword((prev) => !prev);
                      setFocusedField('password');
                      passwordInputRef.current?.focus();
                    }}
                    aria-label={showPassword ? 'Ocultar senha' : 'Visualizar senha'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[8px] flex items-center justify-center text-[#66706B] hover:text-[#172B24] hover:bg-[#F3EFE7] transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember + Forgot */}
              <div className="flex items-center justify-between text-[13px] pt-0.5">
                <label className="inline-flex items-center gap-2 text-[#4B5550] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#D9531E] cursor-pointer"
                  />
                  Lembrar de mim
                </label>
                <a
                  href="#esqueci-senha"
                  onClick={(e) => e.preventDefault()}
                  className="font-medium text-[#D9531E] hover:underline"
                >
                  Esqueci minha senha
                </a>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full h-11 rounded-[10px] bg-[#D9531E] hover:bg-[#BF4616] active:scale-[0.99] text-[#FFFFFF] text-[14px] font-semibold transition-all cursor-pointer mt-2 shadow-xs"
              >
                Entrar
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
