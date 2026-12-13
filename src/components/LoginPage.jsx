import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  User,
} from 'lucide-react';
import MascotPeek from './mascote/MascotPeek';
import LoginDecorations from './LoginDecorations';

const SHAKE_ANIM = { x: [0, -6, 6, -4, 3, 0] };

function formatPhone(raw) {
  const d = raw.replace(/\D/g, '').slice(0, 11);
  if (!d) return '';
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function getFieldCenter(el) {
  if (!el?.getBoundingClientRect) return null;
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

export default function LoginPage({
  onBackToExplore,
  initialMode = 'login',
  requestedMode,
  requestedModeSeq = 0,
  onModeChange,
  onAuthComplete,
}) {
  const reduced = useReducedMotion() ?? false;

  // Mode & transition state
  const [mode, setMode] = useState(initialMode); // 'login' | 'register'
  const [species, setSpecies] = useState(initialMode === 'register' ? 'cat' : 'dog'); // 'dog' | 'cat'
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hiddenBehindCard, setHiddenBehindCard] = useState(false);
  const [slideDir, setSlideDir] = useState(1); // 1 = login->register, -1 = register->login
  const [cardAnimKey, setCardAnimKey] = useState(0);
  const [cardHeight, setCardHeight] = useState('auto');

  const contentMeasureRef = useRef(null);

  // Login state (preserves original auth state/flow)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  // Register state
  const [businessName, setBusinessName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  // Shared UI & mascot state
  const [focusedField, setFocusedField] = useState(null);
  const [lookAt, setLookAt] = useState(null);
  const [typingProgress, setTypingProgress] = useState(0);
  const [typingTick, setTypingTick] = useState(0);
  const [errors, setErrors] = useState({});
  const [errorRetrigger, setErrorRetrigger] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [celebrating, setCelebrating] = useState(false);

  const timersRef = useRef([]);
  const loginPassRef = useRef(null);
  const regPassRef = useRef(null);

  useEffect(() => {
    const timers = timersRef.current;
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  // Measure inner card content height so the card expands/contracts smoothly without layout distortion
  useEffect(() => {
    const el = contentMeasureRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver((entries) => {
      const h = entries[0]?.borderBoxSize?.[0]?.blockSize ?? el.offsetHeight;
      if (h > 0) setCardHeight(Math.round(h));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [mode, submitted]);

  // Switch between Login (dog) and Register (cat) in ~680ms
  const handleSwitchMode = (nextMode) => {
    if (isTransitioning || nextMode === mode) return;
    clearTimers();
    const dir = nextMode === 'register' ? 1 : -1;
    setSlideDir(dir);
    setIsTransitioning(true);
    setFocusedField(null);
    setErrors({});
    setShowPassword(false);
    setShowRegPassword(false);

    if (reduced) {
      setMode(nextMode);
      setSpecies(nextMode === 'register' ? 'cat' : 'dog');
      onModeChange?.(nextMode);
      timersRef.current.push(
        window.setTimeout(() => setIsTransitioning(false), 260),
      );
      return;
    }

    // Beat 1 (0ms): Current mascot ducks cleanly behind the steady card top border (260ms)
    setHiddenBehindCard(true);

    // Beat 2 (210ms): Card glides sideways with gentle 1.5° tilt & swaps form with fade+slide
    timersRef.current.push(
      window.setTimeout(() => {
        setCardAnimKey((k) => k + 1);
        setMode(nextMode);
        onModeChange?.(nextMode);
      }, 210),
    );

    // Beat 3 (340ms): Swap mascot species while hidden, then pop up with playful spring bounce
    timersRef.current.push(
      window.setTimeout(() => {
        setSpecies(nextMode === 'register' ? 'cat' : 'dog');
        setHiddenBehindCard(false);
      }, 340),
    );

    // Beat 4 (700ms): Unlock clicks
    timersRef.current.push(
      window.setTimeout(() => {
        setIsTransitioning(false);
      }, 700),
    );
  };

  // Respond to external navbar switches ("Entrar" / "Cadastrar meu lugar") with the smooth transition
  useEffect(() => {
    if (!requestedModeSeq || !requestedMode || requestedMode === mode) return;
    handleSwitchMode(requestedMode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestedModeSeq]);

  const handleFieldFocus = (field, e, maxLen = 28) => {
    setFocusedField(field);
    setLookAt(getFieldCenter(e.target));
    setTypingProgress(Math.min(1, (e.target.value?.length || 0) / maxLen));
    if (Object.keys(errors).length > 0) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleFieldInput = (field, value, e, maxLen = 28) => {
    setLookAt(getFieldCenter(e.target));
    setTypingProgress(Math.min(1, value.length / maxLen));
    setTypingTick((n) => n + 1);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const triggerSuccess = (userEmail) => {
    setErrors({});
    setFocusedField(null);
    setCelebrating(true);
    setSubmittedEmail(userEmail);
    timersRef.current.push(
      window.setTimeout(() => {
        setCelebrating(false);
        if (onAuthComplete) {
          onAuthComplete({ mode, email: userEmail });
        } else {
          setSubmitted(true);
        }
      }, 1500),
    );
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (isTransitioning || celebrating) return;
    const nextErrors = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Digite um e-mail válido.';
    }
    if (!password.trim()) {
      nextErrors.password = 'Informe sua senha.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setErrorRetrigger((n) => n + 1);
      setFocusedField(null);
      return;
    }
    triggerSuccess(email.trim());
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (isTransitioning || celebrating) return;
    const nextErrors = {};
    if (!businessName.trim()) nextErrors.businessName = 'Informe seu nome completo.';
    if (!regEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail.trim())) {
      nextErrors.regEmail = 'Digite um e-mail válido.';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Informe um WhatsApp ou telefone com DDD.';
    }
    if (regPassword.length < 6) {
      nextErrors.regPassword = 'A senha deve ter pelo menos 6 caracteres.';
    }
    if (!acceptTerms) {
      nextErrors.acceptTerms = 'Você precisa aceitar os termos para continuar.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setErrorRetrigger((n) => n + 1);
      setFocusedField(null);
      return;
    }
    triggerSuccess(regEmail.trim());
  };

  // Compute mascot state priority
  const hasErrors = Object.values(errors).some(Boolean);
  let mascotState = 'idle';
  if (celebrating || submitted) {
    mascotState = 'success';
  } else if (hasErrors) {
    mascotState = 'error';
  } else if (focusedField === 'password') {
    mascotState = showPassword ? 'peek' : 'password';
  } else if (focusedField === 'regPassword') {
    mascotState = showRegPassword ? 'peek' : 'password';
  } else if (focusedField) {
    mascotState = 'typing';
  }

  const inputClass = (field, hasRightBtn = false) =>
    `w-full h-11 pl-10 ${hasRightBtn ? 'pr-11' : 'pr-3.5'} rounded-[10px] bg-[#FFFFFF] border text-[14px] text-[#172B24] placeholder:text-[#8FA098] focus:outline-none transition-colors ${errors[field]
      ? 'border-[#B42318] focus:border-[#B42318]'
      : 'border-[#E5E0D6] focus:border-[#D9531E]'
    }`;

  return (
    <div className="relative min-h-[calc(100vh-80px)] overflow-x-clip flex flex-col items-center justify-start px-3 sm:px-4 pt-40 sm:pt-48 pb-14">
      <LoginDecorations />

      {/* Mascot + Card Container (~485px para mais presença, topo fixo na troca) */}
      <div className="relative z-10 w-full max-w-[488px]">
        {/* Duolingo-style Dog (Login) & Cat (Register) proporcionalmente maiores */}
        <div
          className={`absolute left-1/2 -translate-x-1/2 bottom-[calc(100%-1px)] w-[235px] sm:w-[270px] ${
            hiddenBehindCard ? 'z-10' : 'z-40'
          }`}
        >
          <MascotPeek
            species={species}
            state={mascotState}
            hiddenBehindCard={hiddenBehindCard}
            typingProgress={typingProgress}
            typingTick={typingTick}
            lookAt={lookAt}
            retrigger={errorRetrigger}
          />
        </div>

        {/* Cream Centered Card with choreographed lateral glide + 1.5° tilt & smooth measured height */}
        <motion.div
          animate={{
            height: cardHeight,
            ...(reduced || cardAnimKey === 0
              ? {}
              : {
                  x: [0, slideDir * -16, 0],
                  rotate: [0, slideDir * 1.5, 0],
                }),
          }}
          transition={{
            height: { duration: reduced ? 0.15 : 0.36, ease: [0.22, 1, 0.36, 1] },
            x: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
            rotate: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
          }}
          className={`relative z-30 pet-card overflow-hidden ${
            isTransitioning ? 'pointer-events-none select-none' : ''
          }`}
        >
          <div ref={contentMeasureRef} className="px-6 sm:px-9 pt-9 pb-8">
            <AnimatePresence mode="wait" initial={false}>
            {submitted ? (
              <motion.div
                key="submitted"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="text-center py-4"
              >
                <div className="w-12 h-12 rounded-full bg-[#DCF5E8] text-[#2E7D5B] flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h1 className="font-heading text-[24px] font-bold text-[#172B24] leading-tight">
                  {mode === 'register' ? 'Conta criada!' : 'Login realizado!'}
                </h1>
                <p className="text-[14px] text-[#66706B] mt-1 mb-5">
                  Conectado como <strong className="text-[#172B24]">{submittedEmail}</strong>
                </p>
                <button
                  type="button"
                  onClick={onBackToExplore}
                  className="w-full h-11 rounded-[10px] bg-[#D9531E] hover:bg-[#BF4616] text-[#FFFFFF] text-[14px] font-semibold transition-colors cursor-pointer"
                >
                  Ir para o PetPodeIr
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setPassword('');
                    setRegPassword('');
                  }}
                  className="mt-2.5 w-full h-10 rounded-[10px] border border-[#E5E0D6] text-[#4B5550] hover:text-[#172B24] text-[13px] font-medium transition-colors cursor-pointer"
                >
                  Entrar com outra conta
                </button>
              </motion.div>
            ) : mode === 'login' ? (
              <motion.div
                key="login"
                initial={reduced ? { opacity: 0 } : { opacity: 0, x: slideDir * 22 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, x: slideDir * -22 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="text-center mb-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#FFF0E5] text-[#BF4616] text-[11px] font-bold tracking-[0.08em] uppercase mb-2.5">
                    BEM-VINDO DE VOLTA
                  </span>
                  <h1 className="font-heading text-[26px] font-bold text-[#172B24] leading-tight">
                    Acesse sua conta
                  </h1>
                  <p className="text-[14px] text-[#66706B] mt-1.5">
                    Entre para cadastrar lugares, salvar favoritos ou gerenciar seu espaço.
                  </p>
                </div>

                <form onSubmit={handleLoginSubmit} noValidate className="space-y-4">
                  {/* E-mail */}
                  <div>
                    <label htmlFor="login-email" className="block text-[13px] font-semibold text-[#172B24] mb-1.5">
                      E-mail
                    </label>
                    <motion.div
                      key={`email-${errors.email ? errorRetrigger : 0}`}
                      animate={!reduced && errors.email ? SHAKE_ANIM : { x: 0 }}
                      transition={{ duration: 0.4 }}
                      className="relative"
                    >
                      <Mail className="w-4 h-4 text-[#66706B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="login-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          handleFieldInput('email', e.target.value, e);
                        }}
                        onFocus={(e) => handleFieldFocus('email', e)}
                        onBlur={() => setFocusedField(null)}
                        placeholder="voce@suaempresa.com.br"
                        autoComplete="email"
                        className={inputClass('email')}
                      />
                    </motion.div>
                    {errors.email && (
                      <p role="alert" className="mt-1 flex items-center gap-1 text-[12.5px] text-[#B42318]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Senha */}
                  <div>
                    <label htmlFor="login-password" className="block text-[13px] font-semibold text-[#172B24] mb-1.5">
                      Senha
                    </label>
                    <motion.div
                      key={`password-${errors.password ? errorRetrigger : 0}`}
                      animate={!reduced && errors.password ? SHAKE_ANIM : { x: 0 }}
                      transition={{ duration: 0.4 }}
                      className="relative"
                    >
                      <Lock className="w-4 h-4 text-[#66706B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        ref={loginPassRef}
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          handleFieldInput('password', e.target.value, e);
                        }}
                        onFocus={(e) => handleFieldFocus('password', e)}
                        onBlur={() => setFocusedField(null)}
                        placeholder="••••••••"
                        autoComplete="current-password"
                        className={inputClass('password', true)}
                      />
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          setShowPassword((prev) => !prev);
                          setFocusedField('password');
                          loginPassRef.current?.focus();
                        }}
                        aria-label={showPassword ? 'Ocultar senha' : 'Visualizar senha'}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[8px] flex items-center justify-center text-[#66706B] hover:text-[#172B24] hover:bg-[#F3EFE7] transition-colors cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </motion.div>
                    {errors.password && (
                      <p role="alert" className="mt-1 flex items-center gap-1 text-[12.5px] text-[#B42318]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.password}
                      </p>
                    )}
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
                    disabled={isTransitioning || celebrating}
                    className="w-full h-11 rounded-[10px] bg-[#D9531E] hover:bg-[#BF4616] active:scale-[0.99] text-[#FFFFFF] text-[14px] font-semibold transition-all cursor-pointer mt-1 shadow-xs disabled:opacity-70"
                  >
                    {celebrating ? 'Entrando…' : 'Entrar'}
                  </button>
                </form>

                <p className="mt-5 text-center text-[13.5px] text-[#66706B]">
                  Ainda não tem conta?{' '}
                  <button
                    type="button"
                    onClick={() => handleSwitchMode('register')}
                    className="font-semibold text-[#D9531E] hover:underline cursor-pointer"
                  >
                    Cadastre-se
                  </button>
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="register"
                initial={reduced ? { opacity: 0 } : { opacity: 0, x: slideDir * 22 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, x: slideDir * -22 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="text-center mb-5">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#FFF0E5] text-[#BF4616] text-[11px] font-bold tracking-[0.08em] uppercase mb-2.5">
                    FAÇA PARTE
                  </span>
                  <h1 className="font-heading text-[26px] font-bold text-[#172B24] leading-tight">
                    Crie sua conta
                  </h1>
                  <p className="text-[14px] text-[#66706B] mt-1.5">
                    Cadastre locais públicos ou seu estabelecimento para toda a comunidade pet.
                  </p>
                </div>

                <form onSubmit={handleRegisterSubmit} noValidate className="space-y-3.5">
                  {/* Nome completo */}
                  <div>
                    <label htmlFor="reg-business" className="block text-[13px] font-semibold text-[#172B24] mb-1">
                      Nome completo
                    </label>
                    <motion.div
                      key={`biz-${errors.businessName ? errorRetrigger : 0}`}
                      animate={!reduced && errors.businessName ? SHAKE_ANIM : { x: 0 }}
                      transition={{ duration: 0.4 }}
                      className="relative"
                    >
                      <User className="w-4 h-4 text-[#66706B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="reg-business"
                        type="text"
                        autoComplete="name"
                        value={businessName}
                        onChange={(e) => {
                          setBusinessName(e.target.value);
                          handleFieldInput('businessName', e.target.value, e);
                        }}
                        onFocus={(e) => handleFieldFocus('businessName', e)}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Ex.: Maria Silva"
                        className={inputClass('businessName')}
                      />
                    </motion.div>
                    {errors.businessName && (
                      <p role="alert" className="mt-1 flex items-center gap-1 text-[12.5px] text-[#B42318]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.businessName}
                      </p>
                    )}
                  </div>

                  {/* E-mail */}
                  <div>
                    <label htmlFor="reg-email" className="block text-[13px] font-semibold text-[#172B24] mb-1">
                      E-mail
                    </label>
                    <motion.div
                      key={`regEmail-${errors.regEmail ? errorRetrigger : 0}`}
                      animate={!reduced && errors.regEmail ? SHAKE_ANIM : { x: 0 }}
                      transition={{ duration: 0.4 }}
                      className="relative"
                    >
                      <Mail className="w-4 h-4 text-[#66706B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="reg-email"
                        type="email"
                        value={regEmail}
                        onChange={(e) => {
                          setRegEmail(e.target.value);
                          handleFieldInput('regEmail', e.target.value, e);
                        }}
                        onFocus={(e) => handleFieldFocus('regEmail', e)}
                        onBlur={() => setFocusedField(null)}
                        placeholder="voce@email.com.br"
                        autoComplete="email"
                        className={inputClass('regEmail')}
                      />
                    </motion.div>
                    {errors.regEmail && (
                      <p role="alert" className="mt-1 flex items-center gap-1 text-[12.5px] text-[#B42318]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.regEmail}
                      </p>
                    )}
                  </div>

                  {/* WhatsApp / Telefone */}
                  <div>
                    <label htmlFor="reg-phone" className="block text-[13px] font-semibold text-[#172B24] mb-1">
                      WhatsApp/Telefone
                    </label>
                    <motion.div
                      key={`phone-${errors.phone ? errorRetrigger : 0}`}
                      animate={!reduced && errors.phone ? SHAKE_ANIM : { x: 0 }}
                      transition={{ duration: 0.4 }}
                      className="relative"
                    >
                      <Phone className="w-4 h-4 text-[#66706B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="reg-phone"
                        type="tel"
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => {
                          const masked = formatPhone(e.target.value);
                          setPhone(masked);
                          handleFieldInput('phone', masked, e, 15);
                        }}
                        onFocus={(e) => handleFieldFocus('phone', e, 15)}
                        onBlur={() => setFocusedField(null)}
                        placeholder="(48) 91234-5678"
                        autoComplete="tel-national"
                        className={inputClass('phone')}
                      />
                    </motion.div>
                    {errors.phone && (
                      <p role="alert" className="mt-1 flex items-center gap-1 text-[12.5px] text-[#B42318]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Senha */}
                  <div>
                    <label htmlFor="reg-password" className="block text-[13px] font-semibold text-[#172B24] mb-1">
                      Senha
                    </label>
                    <motion.div
                      key={`regPass-${errors.regPassword ? errorRetrigger : 0}`}
                      animate={!reduced && errors.regPassword ? SHAKE_ANIM : { x: 0 }}
                      transition={{ duration: 0.4 }}
                      className="relative"
                    >
                      <Lock className="w-4 h-4 text-[#66706B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        ref={regPassRef}
                        id="reg-password"
                        type={showRegPassword ? 'text' : 'password'}
                        value={regPassword}
                        onChange={(e) => {
                          setRegPassword(e.target.value);
                          handleFieldInput('regPassword', e.target.value, e);
                        }}
                        onFocus={(e) => handleFieldFocus('regPassword', e)}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Crie uma senha"
                        autoComplete="new-password"
                        className={inputClass('regPassword', true)}
                      />
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          setShowRegPassword((prev) => !prev);
                          setFocusedField('regPassword');
                          regPassRef.current?.focus();
                        }}
                        aria-label={showRegPassword ? 'Ocultar senha' : 'Visualizar senha'}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[8px] flex items-center justify-center text-[#66706B] hover:text-[#172B24] hover:bg-[#F3EFE7] transition-colors cursor-pointer"
                      >
                        {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </motion.div>
                    {errors.regPassword && (
                      <p role="alert" className="mt-1 flex items-center gap-1 text-[12.5px] text-[#B42318]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.regPassword}
                      </p>
                    )}
                  </div>

                  {/* Termos */}
                  <div>
                    <label className="flex items-start gap-2.5 text-[12.5px] leading-snug text-[#4B5550] cursor-pointer select-none pt-0.5">
                      <input
                        type="checkbox"
                        checked={acceptTerms}
                        onChange={(e) => {
                          setAcceptTerms(e.target.checked);
                          if (errors.acceptTerms) setErrors((p) => ({ ...p, acceptTerms: undefined }));
                        }}
                        className="w-4 h-4 mt-0.5 rounded accent-[#D9531E] cursor-pointer shrink-0"
                      />
                      <span>
                        Concordo com os{' '}
                        <a href="#termos" onClick={(e) => e.preventDefault()} className="text-[#D9531E] font-medium hover:underline">
                          Termos de Uso
                        </a>{' '}
                        e a{' '}
                        <a href="#privacidade" onClick={(e) => e.preventDefault()} className="text-[#D9531E] font-medium hover:underline">
                          Política de Privacidade
                        </a>
                        .
                      </span>
                    </label>
                    {errors.acceptTerms && (
                      <p role="alert" className="mt-1 flex items-center gap-1 text-[12.5px] text-[#B42318]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.acceptTerms}
                      </p>
                    )}
                  </div>

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    disabled={isTransitioning || celebrating}
                    className="w-full h-11 rounded-[10px] bg-[#D9531E] hover:bg-[#BF4616] active:scale-[0.99] text-[#FFFFFF] text-[14px] font-semibold transition-all cursor-pointer mt-1 shadow-xs disabled:opacity-70"
                  >
                    {celebrating ? 'Criando conta…' : 'Criar minha conta'}
                  </button>
                </form>

                <p className="mt-5 text-center text-[13.5px] text-[#66706B]">
                  Já tem cadastro?{' '}
                  <button
                    type="button"
                    onClick={() => handleSwitchMode('login')}
                    className="font-semibold text-[#D9531E] hover:underline cursor-pointer"
                  >
                    Acesse sua conta
                  </button>
                </p>
              </motion.div>
            )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
