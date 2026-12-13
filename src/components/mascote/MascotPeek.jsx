import { useEffect, useId, useLayoutEffect, useMemo, useRef } from 'react';
import { animate, motionValue, useReducedMotion } from 'motion/react';

const OUT = '#1E2D26';
const BASE_Y = 250;
const EYE_RX = 28;
const EYE_RY = 30;
const EYES = { L: { cx: 148, cy: 128 }, R: { cx: 252, cy: 128 } };
const GAZE_MAX_X = 9.5;
const GAZE_MAX_Y = 11.5;

const PAW_REST = { L: [142, 244], R: [258, 244] };
const PAW_COVER = { L: [152, 128], R: [248, 128] };
const PAW_OPEN_R = [302, 162];
const ARM_BASE = { L: [120, 315], R: [280, 315] };

const PALETTES = {
  dog: {
    fur: '#E9A04B',
    furHi: '#F3B668',
    furShade: '#D4822E',
    stripe: '#C67322',
    ear: '#B5651F',
    earIn: '#F3A38F',
    cream: '#FFF4E4',
    paw: '#FFF4E4',
    pad: '#F5A5A5',
    nose: '#1E2D26',
    tongue: '#F27A84',
  },
  cat: {
    fur: '#F4A259',
    furHi: '#FBC282',
    furShade: '#DE843B',
    stripe: '#D4732A',
    ear: '#F4A259',
    earIn: '#F9B0B2',
    cream: '#FFF8EE',
    paw: '#FFF8EE',
    pad: '#F79DA8',
    nose: '#F0788C',
    tongue: '#F47E8E',
  },
};

const POSES = {
  idle: { sink: 0, headY: 0, headRot: 0, earPerk: 0, lidL: 0, lidR: 0, happy: 0, browY: 0, browTilt: 0, smile: 0.78, tongue: 0, blush: 0.55, cover: 0, peek: 0 },
  typing: { sink: 0, headY: -2, headRot: -3, earPerk: 6, lidL: 0, lidR: 0, happy: 0, browY: -4, browTilt: 0, smile: 0.95, tongue: 0.75, blush: 0.75, cover: 0, peek: 0 },
  password: { sink: 86, headY: 0, headRot: 0, earPerk: -8, lidL: 0, lidR: 0, happy: 0, browY: -2, browTilt: 0, smile: 0.5, tongue: 0, blush: 0.5, cover: 1, peek: 0 },
  peek: { sink: 64, headY: 0, headRot: 5, earPerk: 4, lidL: 0, lidR: 0.34, happy: 0, browY: -2, browTilt: 0, smile: 0.95, tongue: 0.35, blush: 0.85, cover: 1, peek: 1 },
  error: { sink: 0, headY: 7, headRot: 3, earPerk: -22, lidL: 0.2, lidR: 0.2, happy: 0, browY: -2, browTilt: 18, smile: -0.95, tongue: 0, blush: 0.2, cover: 0, peek: 0 },
  success: { sink: 0, headY: -5, headRot: 0, earPerk: 16, lidL: 0, lidR: 0, happy: 1, browY: -6, browTilt: 0, smile: 1, tongue: 0.95, blush: 1, cover: 0, peek: 0 },
};

const POSE_KEYS = Object.keys(POSES.idle);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const f = (n) => Number(n.toFixed(2));

export default function MascotPeek({
  species = 'cat',
  state = 'idle',
  hiddenBehindCard = false,
  followCursor = true,
  typingProgress = 0,
  typingTick = 0,
  lookAt = null,
  retrigger = 0,
  className = '',
}) {
  const reduced = useReducedMotion() ?? false;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const pal = PALETTES[species] ?? PALETTES.cat;

  const svgRef = useRef(null);
  const els = useRef({});
  const refCbs = useRef({});
  const rf = (name) => (refCbs.current[name] ??= (el) => { els.current[name] = el; });

  const mv = useMemo(() => {
    const o = {};
    for (const k of POSE_KEYS) o[k] = motionValue(POSES.idle[k]);
    for (const k of ['gx', 'gy', 'blink', 'poke', 'shake', 'jump', 'squash', 'tick', 'wag', 'breath', 'swayL', 'swayR', 'flap']) {
      o[k] = motionValue(0);
    }
    return o;
  }, []);

  const live = useRef({ state, reduced, pointer: null, pokeAt: 0, rafId: 0 });
  live.current.state = state;
  live.current.reduced = reduced;

  const render = () => {
    live.current.rafId = 0;
    const e = els.current;
    if (!e.root) return;
    const g = (k) => mv[k].get();
    const set = (name, attr, value) => e[name]?.setAttribute(attr, value);

    const squash = clamp(g('squash'), -0.3, 0.3);
    const bodyY = g('sink') + g('jump');
    const rootTf = `translate(0 ${f(bodyY)}) translate(200 ${BASE_Y}) scale(${f(1 - squash * 0.45)} ${f(1 + squash)}) translate(-200 ${-BASE_Y})`;
    set('root', 'transform', rootTf);
    set('pawsRoot', 'transform', rootTf);

    const breath = g('breath');
    set('torso', 'transform', `translate(200 ${BASE_Y}) scale(${f(1 + 0.012 * breath)} ${f(1 + 0.015 * breath)}) translate(-200 ${-BASE_Y})`);

    const shake = g('shake');
    const headY = g('headY') - 2.2 * g('tick') - 2 * breath;
    set('head', 'transform', `translate(${f(shake * 9)} ${f(headY)}) rotate(${f(g('headRot') + shake * 6.5)} 200 198)`);

    const flap = g('flap') * 12;
    set('earL', 'transform', `rotate(${f(g('earPerk') + g('swayL') + flap)} 132 76)`);
    set('earR', 'transform', `rotate(${f(g('earPerk') + g('swayR') + flap)} 132 76)`);

    const happy = clamp(Math.max(g('happy'), g('poke')));
    const blink = g('blink');
    const gxRaw = g('gx');
    const gyRaw = g('gy');
    const len = Math.hypot(gxRaw, gyRaw);
    const k = len > 1 ? 1 / len : 1;
    const px = gxRaw * k * GAZE_MAX_X;
    const py = gyRaw * k * GAZE_MAX_Y;

    for (const side of ['L', 'R']) {
      const { cx, cy } = EYES[side];
      const lid = clamp(Math.max(g(`lid${side}`), blink));
      const top = cy - EYE_RY - 4;
      set(`ball${side}`, 'opacity', f(1 - happy));
      set(`happy${side}`, 'opacity', f(happy));
      set(`pupil${side}`, 'transform', `translate(${f(px)} ${f(py)})`);
      set(`lid${side}`, 'transform', `translate(0 ${top}) scale(1 ${f(Math.max(lid, 0.0001))}) translate(0 ${-top})`);
    }

    const by = g('browY');
    const tilt = g('browTilt');
    set('browL', 'transform', `translate(0 ${f(by)}) rotate(${f(-tilt)} ${EYES.L.cx} ${EYES.L.cy - 40})`);
    set('browR', 'transform', `translate(0 ${f(by)}) rotate(${f(tilt)} ${EYES.R.cx} ${EYES.R.cy - 40})`);

    // Cute Duolingo ":3" cat mouth that curves cleanly into a sad frown on error
    const smile = clamp(lerp(g('smile'), 0.98, clamp(g('poke'))), -1.1, 1.1);
    const sad = Math.max(0, -smile);
    const glad = Math.max(0, smile);
    const midY = 166 - 2 * sad;
    const cornerY = 167 - 4 * glad + 12 * sad;
    const ctrlY = 171 + 7 * glad - 14 * sad;
    set(
      'mouth',
      'd',
      `M200 158 L200 ${f(midY)} M200 ${f(midY)} Q190 ${f(ctrlY)} 178 ${f(cornerY)} M200 ${f(midY)} Q210 ${f(ctrlY)} 222 ${f(cornerY)}`,
    );

    const tongue = clamp(Math.max(g('tongue'), g('poke') * 0.75), 0, 1.1);
    set('tongue', 'transform', `translate(200 170) scale(1 ${f(Math.max(tongue, 0.0001))}) translate(-200 -170)`);
    set('tongue', 'opacity', f(clamp(tongue * 4)));
    set('blushL', 'opacity', f(clamp(0.45 + 0.45 * Math.max(g('blush'), g('poke')))));
    set('blushR', 'opacity', f(clamp(0.45 + 0.45 * Math.max(g('blush'), g('poke')))));

    const c = g('cover');
    const pk = g('peek');
    const lx = lerp(PAW_REST.L[0], PAW_COVER.L[0], c);
    const ly = lerp(PAW_REST.L[1], PAW_COVER.L[1], c);
    const rx = lerp(PAW_REST.R[0], lerp(PAW_COVER.R[0], PAW_OPEN_R[0], pk), c);
    const ry = lerp(PAW_REST.R[1], lerp(PAW_COVER.R[1], PAW_OPEN_R[1], pk), c);
    // Keep paws naturally shaped (no extreme vertical stretching)
    set('pawL', 'transform', `translate(${f(lx)} ${f(ly)}) rotate(${f(lerp(0, 14, c))}) scale(${f(lerp(1, 1.12, c))} ${f(lerp(1, 1.18, c))})`);
    set('pawR', 'transform', `translate(${f(rx)} ${f(ry)}) rotate(${f(lerp(0, lerp(-14, -26, pk), c))}) scale(${f(lerp(1, lerp(1.12, 1.02, pk), c))} ${f(lerp(1, lerp(1.18, 1.05, pk), c))})`);
    set('toesRestL', 'opacity', f(1 - clamp(c)));
    set('toesRestR', 'opacity', f(1 - clamp(c)));
    set('toesCoverL', 'opacity', f(clamp(c)));
    set('toesCoverR', 'opacity', f(clamp(c)));
    for (const [side, [x, y]] of [['L', [lx, ly + 14]], ['R', [rx, ry + 14]]]) {
      set(`armOut${side}`, 'x2', f(x));
      set(`armOut${side}`, 'y2', f(y));
      set(`armIn${side}`, 'x2', f(x));
      set(`armIn${side}`, 'y2', f(y));
    }
    set('tail', 'transform', `rotate(${f(g('wag'))} 274 246)`);
  };

  const schedule = () => {
    if (!live.current.rafId) live.current.rafId = requestAnimationFrame(render);
  };

  useLayoutEffect(() => {
    const stateRef = live.current;
    const pose = POSES[state] ?? POSES.idle;
    for (const k of POSE_KEYS) mv[k].set(pose[k]);
    if (hiddenBehindCard) mv.sink.set(260);
    render();
    const unsubs = Object.values(mv).map((v) => v.on('change', schedule));
    return () => {
      unsubs.forEach((u) => u());
      cancelAnimationFrame(stateRef.rafId);
    };
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    const base = POSES[state] ?? POSES.idle;
    const targetSink = hiddenBehindCard ? 260 : base.sink;
    const ease = [0.22, 1, 0.36, 1];
    for (const k of POSE_KEYS) {
      const val = k === 'sink' ? targetSink : base[k];
      const opts = reduced
        ? { duration: 0.2, ease: 'easeOut' }
        : k === 'sink'
          ? hiddenBehindCard
            ? { duration: 0.26, ease: [0.4, 0, 1, 1] }
            : { type: 'spring', stiffness: 310, damping: 19, mass: 0.85 }
          : { duration: 0.34, ease };
      animate(mv[k], val, opts);
    }

    if (!reduced && state === 'error') {
      animate(mv.shake, [0, -1, 1, -0.7, 0.4, 0], { duration: 0.65, ease: 'easeInOut' });
    }
    if (!reduced && state === 'success') {
      const opts = { duration: 0.5, times: [0, 0.15, 0.5, 0.88, 1], repeat: 2 };
      animate(mv.jump, [0, 0, -40, 0, 0], opts);
      animate(mv.squash, [0, -0.1, 0.09, -0.12, 0], opts);
      const ctrl = animate(mv.wag, [-18, 18], { duration: 0.14, repeat: Infinity, repeatType: 'reverse' });
      return () => ctrl.stop();
    }
    animate(mv.wag, 0, { duration: 0.25 });
    return undefined;
    // eslint-disable-next-line
  }, [state, hiddenBehindCard, reduced, retrigger]);

  useEffect(() => {
    if (reduced || !followCursor) return undefined;
    const rev = { repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' };
    const ctrls = [
      animate(mv.breath, [0, 1], { ...rev, duration: 2.1 }),
      animate(mv.swayL, [-2.2, 2.2], { ...rev, duration: 2.8 }),
      animate(mv.swayR, [2.0, -2.0], { ...rev, duration: 3.1 }),
    ];
    let timer;
    const nextBlink = () => {
      timer = window.setTimeout(() => {
        if (live.current.state !== 'password' && !document.hidden) {
          animate(mv.blink, [0, 1, 1, 0], { duration: 0.22, times: [0, 0.35, 0.5, 1] });
        }
        nextBlink();
      }, 2400 + Math.random() * 3200);
    };
    nextBlink();
    return () => {
      ctrls.forEach((c) => c.stop());
      window.clearTimeout(timer);
    };
  }, [reduced, mv]);

  useEffect(() => {
    if (reduced || !followCursor) return undefined;
    const onMove = (ev) => {
      live.current.pointer = { x: ev.clientX, y: ev.clientY };
      if (live.current.state !== 'idle' || !svgRef.current) return;
      const r = svgRef.current.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + (128 / 250) * r.height;
      const dx = ev.clientX - cx;
      const dy = ev.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const mag = dist < 1 ? 0 : Math.min(1, dist / 240);
      animate(mv.gx, dist < 1 ? 0 : (dx / dist) * mag, { type: 'spring', stiffness: 130, damping: 19 });
      animate(mv.gy, dist < 1 ? 0 : (dy / dist) * mag, { type: 'spring', stiffness: 130, damping: 19 });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduced, mv]);

  useEffect(() => {
    if (state !== 'typing' || !svgRef.current) return;
    const r = svgRef.current.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + (128 / 250) * r.height;
    const tx = lookAt ? clamp((lookAt.x - cx) / 500 + (clamp(typingProgress) - 0.5) * 0.9, -1, 1) : 0;
    const ty = lookAt ? clamp((lookAt.y - cy) / 400, -1, 1) * 0.75 : 0.45;
    animate(mv.gx, tx, reduced ? { duration: 0.18 } : { type: 'spring', stiffness: 140, damping: 20 });
    animate(mv.gy, ty, reduced ? { duration: 0.18 } : { type: 'spring', stiffness: 140, damping: 20 });
  }, [state, typingProgress, lookAt, reduced, mv]);

  useEffect(() => {
    if (!typingTick || reduced || live.current.state !== 'typing') return;
    animate(mv.tick, [0, 1, 0], { duration: 0.18 });
  }, [typingTick, reduced, mv]);

  const poke = () => {
    const now = performance.now();
    if (now - live.current.pokeAt < 900) return;
    live.current.pokeAt = now;
    animate(mv.poke, [0, 1, 1, 0], { duration: 0.9, times: [0, 0.15, 0.65, 1] });
    if (!reduced) {
      animate(mv.flap, [0, 1, -1, 0.7, -0.4, 0], { duration: 0.75 });
      animate(mv.squash, [0, -0.07, 0.05, 0], { duration: 0.4 });
    }
  };

  const lidShape = (cx, cy) => {
    const t = cy - EYE_RY - 4;
    const h = 2 * EYE_RY + 10;
    const x0 = cx - EYE_RX - 6;
    const x1 = cx + EYE_RX + 6;
    return {
      fill: `M${x0} ${t} H${x1} V${t + h - 6} Q${cx} ${t + h + 8} ${x0} ${t + h - 6} Z`,
      edge: `M${x0} ${t + h - 6} Q${cx} ${t + h + 8} ${x1} ${t + h - 6}`,
    };
  };

  const renderEye = (side) => {
    const { cx, cy } = EYES[side];
    const lid = lidShape(cx, cy);
    return (
      <g key={side}>
        {/* Soft eye socket highlight */}
        <ellipse cx={cx} cy={cy} rx={EYE_RX + 4} ry={EYE_RY + 4} fill={pal.furHi} opacity="0.45" />
        <g ref={rf(`ball${side}`)}>
          <ellipse cx={cx} cy={cy} rx={EYE_RX} ry={EYE_RY} fill="#FFFFFF" stroke={OUT} strokeWidth="3.8" />
          <g clipPath={`url(#${uid}-eye${side})`}>
            <g ref={rf(`pupil${side}`)}>
              {/* Big soulful Duolingo-style glossy pupil (slightly larger warm iris) */}
              <circle cx={cx} cy={cy + 1} r="19" fill={OUT} />
              <ellipse cx={cx} cy={cy + 9} rx="13" ry="7" fill="#325045" opacity="0.5" />
              <circle cx={cx - 6.5} cy={cy - 6.5} r="6.5" fill="#FFFFFF" />
              <circle cx={cx + 7} cy={cy + 7} r="2.8" fill="#FFFFFF" opacity="0.92" />
            </g>
            <g ref={rf(`lid${side}`)}>
              <path d={lid.fill} fill={pal.fur} />
              <path d={lid.edge} fill="none" stroke={OUT} strokeWidth="3.6" strokeLinecap="round" />
            </g>
          </g>
        </g>
        {/* Happy curved "^ ^" eyes */}
        <path
          ref={rf(`happy${side}`)}
          d={`M${cx - 18} ${cy + 6} Q${cx} ${cy - 18} ${cx + 18} ${cy + 6}`}
          fill="none"
          stroke={OUT}
          strokeWidth="5.2"
          strokeLinecap="round"
          opacity="0"
        />
      </g>
    );
  };

  // Softly rounded Duolingo-style cat ears vs graceful floppy caramel dog ears
  const earNode =
    species === 'dog' ? (
      <g>
        <path
          d="M134 66 C106 54 68 82 54 126 C46 152 60 174 80 166 C98 158 112 128 124 96 Z"
          fill={pal.ear}
          stroke={OUT}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        <path
          d="M124 72 C100 68 74 92 64 126 C78 106 96 90 120 88 Z"
          fill="#CE7F35"
          opacity="0.75"
        />
        <path
          d="M110 108 C100 130 92 148 82 158 C76 154 78 140 86 126 C94 114 102 108 110 108 Z"
          fill={pal.earIn}
          opacity="0.55"
        />
      </g>
    ) : (
      <g>
        <path
          d="M104 92 C92 64 98 34 114 26 C128 20 154 40 168 62 Z"
          fill={pal.ear}
          stroke={OUT}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        <path
          d="M112 80 C106 60 110 43 118 39 C127 36 144 48 154 64 Z"
          fill={pal.earIn}
        />
        {/* Tiny fluffy ear-base tuft */}
        <path d="M118 76 Q128 69 138 74" fill="none" stroke={pal.cream} strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
      </g>
    );

  // Chunky cute scalloped paw (back of paw when covering eyes, resting toes on card edge)
  const paw = (side) => (
    <g ref={rf(`paw${side}`)}>
      {/* Resting paw hooking over card top border */}
      <g ref={rf(`toesRest${side}`)}>
        <path
          d="M-30 2 C-30 -14 -16 -20 0 -20 C16 -20 30 -14 30 2 C30 14 20 18 11 16 C8 19 -8 19 -11 16 C-20 18 -30 14 -30 2 Z"
          fill={pal.paw}
          stroke={OUT}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <ellipse cx="0" cy="-6" rx="18" ry="7" fill="#FFFFFF" opacity="0.55" />
        <path d="M-11 4 L-11 15 M11 4 L11 15" stroke={OUT} strokeWidth="3.2" strokeLinecap="round" fill="none" />
      </g>
      {/* Raised paw covering eyes (back of soft cream mitten with cute finger curves) */}
      <g ref={rf(`toesCover${side}`)} opacity="0">
        <path
          d="M-28 18 C-32 4 -28 -18 -14 -24 C-6 -28 6 -28 14 -24 C28 -18 32 4 28 18 C24 28 14 32 0 32 C-14 32 -24 28 -28 18 Z"
          fill={pal.paw}
          stroke={OUT}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <ellipse cx="0" cy="4" rx="16" ry="11" fill="#FFFFFF" opacity="0.45" />
        <path d="M-10 -23 L-8 -8 M10 -23 L8 -8" stroke={OUT} strokeWidth="3.2" strokeLinecap="round" fill="none" />
      </g>
    </g>
  );

  const arm = (side) => {
    const [bx, by] = ARM_BASE[side];
    const [x2, y2] = PAW_REST[side];
    return (
      <g key={side}>
        <line ref={rf(`armOut${side}`)} x1={bx} y1={by} x2={x2} y2={y2 + 8} stroke={OUT} strokeWidth="48" strokeLinecap="round" />
        <line ref={rf(`armIn${side}`)} x1={bx} y1={by} x2={x2} y2={y2 + 8} stroke={pal.fur} strokeWidth="40" strokeLinecap="round" />
      </g>
    );
  };

  return (
    <div
      className={`select-none cursor-pointer ${className}`}
      onClick={poke}
      data-mascote-species={species}
      data-mascote-state={state}
      aria-hidden="true"
    >
      <svg ref={svgRef} viewBox="0 0 400 250" className="block w-full h-auto overflow-visible" focusable="false">
        <defs>
          {/* Body, head, arms, tail are strictly clipped at the card's top border (BASE_Y) */}
          <clipPath id={`${uid}-ground`}>
            <rect x="-400" y="-400" width="1200" height={400 + BASE_Y} />
          </clipPath>
          {/* Resting paws can overhang the card border by ~22px; clipped strictly at border when covering or hidden */}
          <clipPath id={`${uid}-paws`}>
            <rect
              x="-400"
              y="-400"
              width="1200"
              height={400 + (hiddenBehindCard || state === 'password' || state === 'peek' ? BASE_Y : BASE_Y + 24)}
            />
          </clipPath>
          {['L', 'R'].map((s) => (
            <clipPath id={`${uid}-eye${s}`} key={s}>
              <ellipse cx={EYES[s].cx} cy={EYES[s].cy} rx={EYE_RX + 2} ry={EYE_RY + 2} />
            </clipPath>
          ))}
        </defs>

        <g clipPath={`url(#${uid}-ground)`}>
          <g ref={rf('root')}>
            {/* Tail: short perky puppy tail (stays below ear) vs curled cat tail */}
            <g ref={rf('tail')}>
              {species === 'dog' ? (
                <>
                  <path d="M276 248 C306 242 320 226 322 204" fill="none" stroke={OUT} strokeWidth="26" strokeLinecap="round" />
                  <path d="M276 248 C306 242 320 226 322 204" fill="none" stroke={pal.fur} strokeWidth="18" strokeLinecap="round" />
                  <path d="M318 216 C321 211 322 207 322 204" fill="none" stroke={pal.cream} strokeWidth="16" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <path d="M274 246 C312 242 336 218 334 184 C333 170 322 162 313 168" fill="none" stroke={OUT} strokeWidth="28" strokeLinecap="round" />
                  <path d="M274 246 C312 242 336 218 334 184 C333 170 322 162 313 168" fill="none" stroke={pal.fur} strokeWidth="20" strokeLinecap="round" />
                  <path d="M333 184 C332 170 322 162 313 168" fill="none" stroke={pal.cream} strokeWidth="18" strokeLinecap="round" />
                </>
              )}
            </g>

            {/* Chunky cozy torso + fluffy cream bib */}
            <g ref={rf('torso')}>
              <path d="M104 340 L104 252 C104 214 130 190 164 186 L236 186 C270 190 296 214 296 252 L296 340 Z" fill={pal.fur} stroke={OUT} strokeWidth="4.2" strokeLinejoin="round" />
              <path d="M164 190 C166 214 176 232 200 236 C224 232 234 214 236 190 Z" fill={pal.cream} />
            </g>

            {/* Chubby Duolingo-style rounded head (dog or cat) */}
            <g ref={rf('head')}>
              <g ref={rf('earL')}>{earNode}</g>
              <g transform="matrix(-1 0 0 1 400 0)">
                <g ref={rf('earR')}>{earNode}</g>
              </g>

              {/* Main head silhouette: domed cute puppy head with integrated tuft vs round cat head */}
              <path
                d={
                  species === 'dog'
                    ? 'M186 52 C184 36 198 30 209 38 C203 43 206 49 214 52 C264 58 298 92 302 140 C306 180 264 202 200 202 C136 202 94 180 98 140 C102 92 136 58 186 52 Z'
                    : 'M200 54 C264 54 306 88 306 136 C306 178 264 202 200 202 C136 202 94 178 94 136 C94 88 136 54 200 54 Z'
                }
                fill={pal.fur}
              />

              {/* Soft top highlight for plush 3D Duolingo feel */}
              <ellipse cx="200" cy="78" rx="64" ry="16" fill={pal.furHi} opacity="0.48" />

              {species === 'dog' ? (
                /* Soft teardrop cream forehead blaze (starts gently below crown) */
                <path
                  d="M200 62 C214 78 220 112 226 148 L174 148 C180 112 186 78 200 62 Z"
                  fill={pal.cream}
                />
              ) : (
                <>
                  {/* Cute ginger tabby stripes on forehead */}
                  <g fill={pal.stripe}>
                    <rect x="195" y="56" width="10" height="24" rx="5" />
                    <rect x="177" y="59" width="8.5" height="19" rx="4.2" transform="rotate(-12 181 68)" />
                    <rect x="214.5" y="59" width="8.5" height="19" rx="4.2" transform="rotate(12 218 68)" />
                  </g>

                  {/* Side cheek tabby marks */}
                  <g fill={pal.stripe} opacity="0.85">
                    <rect x="97" y="132" width="16" height="6.5" rx="3.2" transform="rotate(-8 105 135)" />
                    <rect x="99" y="146" width="14" height="6" rx="3" transform="rotate(6 106 149)" />
                    <rect x="287" y="132" width="16" height="6.5" rx="3.2" transform="rotate(8 295 135)" />
                    <rect x="287" y="146" width="14" height="6" rx="3" transform="rotate(-6 294 149)" />
                  </g>
                </>
              )}

              {/* Soft cream muzzle & chubby cheeks */}
              <path
                d="M128 164 C134 146 160 144 182 144 L218 144 C240 144 266 146 272 164 C280 184 252 199 200 199 C148 199 120 184 128 164 Z"
                fill={pal.cream}
              />

              {/* Rosy kawaii cheek blushes */}
              <ellipse ref={rf('blushL')} cx="132" cy="166" rx="16" ry="9.5" fill="#F8A1A4" />
              <ellipse ref={rf('blushR')} cx="268" cy="166" rx="16" ry="9.5" fill="#F8A1A4" />

              {/* Crisp head outline */}
              <path
                d={
                  species === 'dog'
                    ? 'M186 52 C184 36 198 30 209 38 C203 43 206 49 214 52 C264 58 298 92 302 140 C306 180 264 202 200 202 C136 202 94 180 98 140 C102 92 136 58 186 52 Z'
                    : 'M200 54 C264 54 306 88 306 136 C306 178 264 202 200 202 C136 202 94 178 94 136 C94 88 136 54 200 54 Z'
                }
                fill="none"
                stroke={OUT}
                strokeWidth="4.2"
                strokeLinejoin="round"
              />

              {/* Cute clean whiskers (cat only) */}
              {species === 'cat' && (
                <g stroke={OUT} strokeWidth="2.8" strokeLinecap="round" opacity="0.82">
                  <path d="M114 156 L82 150 M112 167 L80 169" />
                  <path d="M286 156 L318 150 M288 167 L320 169" />
                </g>
              )}

              {renderEye('L')}
              {renderEye('R')}

              {/* Expressive tiny eyebrows */}
              <path ref={rf('browL')} d={`M${EYES.L.cx - 11} ${EYES.L.cy - 38} Q${EYES.L.cx} ${EYES.L.cy - 45} ${EYES.L.cx + 11} ${EYES.L.cy - 39}`} fill="none" stroke={OUT} strokeWidth="3.8" strokeLinecap="round" />
              <path ref={rf('browR')} d={`M${EYES.R.cx - 11} ${EYES.R.cy - 38} Q${EYES.R.cx} ${EYES.R.cy - 45} ${EYES.R.cx + 11} ${EYES.R.cy - 39}`} fill="none" stroke={OUT} strokeWidth="3.8" strokeLinecap="round" />

              {/* Cute puppy nose or tiny pink heart-triangle cat nose */}
              <path
                d={
                  species === 'dog'
                    ? 'M186 147 C186 140 214 140 214 147 C214 155 205 160 200 160 C195 160 186 155 186 147 Z'
                    : 'M191 149 C191 145 209 145 209 149 C209 154 203 159 200 159 C197 159 191 154 191 149 Z'
                }
                fill={pal.nose}
                stroke={OUT}
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <ellipse cx={species === 'dog' ? '195' : '197'} cy={species === 'dog' ? '146' : '149'} rx={species === 'dog' ? '4.5' : '3.2'} ry={species === 'dog' ? '2.1' : '1.6'} fill="#FFFFFF" opacity="0.65" />

              {/* Cute little pink tongue tucked cleanly under the ":3" lip curve */}
              <g ref={rf('tongue')} opacity="0">
                <path
                  d="M192 170 Q200 166 208 170 C209 181 205 187 200 187 C195 187 191 181 192 170 Z"
                  fill={pal.tongue}
                  stroke={OUT}
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <path d="M200 174 L200 181" stroke="#D15B6C" strokeWidth="2" strokeLinecap="round" />
              </g>

              {/* ":3" cat mouth */}
              <path ref={rf('mouth')} d="M200 158 L200 166" fill="none" stroke={OUT} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            {arm('L')}
            {arm('R')}
          </g>
        </g>

        {/* Paws sit on top of the card edge (clip cleanly when sinking behind card) */}
        <g clipPath={`url(#${uid}-paws)`}>
          <g ref={rf('pawsRoot')}>
            {paw('L')}
            {paw('R')}
          </g>
        </g>
      </svg>
    </div>
  );
}
