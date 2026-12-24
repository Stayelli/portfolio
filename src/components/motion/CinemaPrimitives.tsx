import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

export const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

function wrapRange(min: number, max: number, value: number): number {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function isFinePointer(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(pointer: fine)').matches;
}

/* -------------------------------------------------------------------------- */
/* MaskReveal — editorial line reveal clipped inside overflow-hidden frame    */
/* -------------------------------------------------------------------------- */
interface MaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  animateOnMount?: boolean;
}

export const MaskReveal: React.FC<MaskRevealProps> = ({
  children,
  className = '',
  delay = 0,
  animateOnMount = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 'some' });

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={`overflow-hidden pb-[0.08em] -mb-[0.08em] ${className}`}
    >
      {animateOnMount ? (
        <motion.div
          initial={{ y: '105%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.65, delay, ease: REVEAL_EASE }}
        >
          {children}
        </motion.div>
      ) : (
        <motion.div
          initial={{ y: '105%', opacity: 0 }}
          animate={
            isInView ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }
          }
          transition={{ duration: 0.6, delay, ease: REVEAL_EASE }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* ParallaxFrame — gentle scroll-linked vertical shift                        */
/* -------------------------------------------------------------------------- */
interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  distance?: number;
  /** Keep true when cropping an inner image; false when shifting a framed card */
  clip?: boolean;
}

export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({
  children,
  className = '',
  distance = 20,
  clip = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);

  return (
    <div
      ref={ref}
      className={`${clip ? 'overflow-hidden' : ''} ${className}`.trim()}
    >
      <motion.div
        style={reduced ? undefined : { y }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* MagneticWrap — tactile micro-pull on desktop fine-pointer CTAs             */
/* -------------------------------------------------------------------------- */
interface MagneticWrapProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  maxOffset?: number;
}

export const MagneticWrap: React.FC<MagneticWrapProps> = ({
  children,
  className = '',
  strength = 0.22,
  maxOffset = 5,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 360, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 360, damping: 24, mass: 0.4 });

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;
    rawX.set(Math.max(-maxOffset, Math.min(maxOffset, dx)));
    rawY.set(Math.max(-maxOffset, Math.min(maxOffset, dy)));
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={reduced ? undefined : { x, y }}
      className={`inline-flex ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
};

/* -------------------------------------------------------------------------- */
/* AfCornerBrackets — autofocus viewfinder corners locking inward on hover    */
/* -------------------------------------------------------------------------- */
interface AfCornerBracketsProps {
  variant?: 'inside' | 'outside';
  alwaysVisible?: boolean;
}

export const AfCornerBrackets: React.FC<AfCornerBracketsProps> = ({
  variant = 'inside',
  alwaysVisible = false,
}) => {
  const wrapperInset = variant === 'outside' ? '-inset-1.5' : 'inset-2';
  const visibilityClass = alwaysVisible
    ? 'opacity-65 group-hover:opacity-100'
    : 'opacity-0 group-hover:opacity-100';
  const colorClass =
    'border-ink/35 group-hover:border-tally transition-all duration-300 ease-cinema';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${wrapperInset} z-10 ${visibilityClass} transition-opacity duration-300 ease-cinema`}
    >
      <span
        className={`absolute top-0 left-0 w-3 h-3 border-t border-l ${colorClass} group-hover:translate-x-[3px] group-hover:translate-y-[3px]`}
      />
      <span
        className={`absolute top-0 right-0 w-3 h-3 border-t border-r ${colorClass} group-hover:-translate-x-[3px] group-hover:translate-y-[3px]`}
      />
      <span
        className={`absolute bottom-0 left-0 w-3 h-3 border-b border-l ${colorClass} group-hover:translate-x-[3px] group-hover:-translate-y-[3px]`}
      />
      <span
        className={`absolute bottom-0 right-0 w-3 h-3 border-b border-r ${colorClass} group-hover:-translate-x-[3px] group-hover:-translate-y-[3px]`}
      />
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TimelinePlayhead — NLE top scrub bar + live desktop TC MM:SS:FF readout    */
/* -------------------------------------------------------------------------- */
const SECTION_MARKERS = [
  { id: 'home', label: '00 HERO' },
  { id: 'portfolio', label: '01 ARCHIVE' },
  { id: 'capabilities', label: '02 PIPELINE' },
  { id: 'about', label: '03 ABOUT' },
] as const;

const TOTAL_REEL_FRAMES = 120 * 24; // Mapped to 02:00:00 at 24fps

export const TimelinePlayhead: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const tcRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const lastLabelRef = useRef<string>('00 HERO');

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    const totalFrames = Math.round(clamped * TOTAL_REEL_FRAMES);
    const frame = totalFrames % 24;
    const totalSeconds = Math.floor(totalFrames / 24);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60);

    if (tcRef.current) {
      tcRef.current.textContent = `TC ${pad2(minutes)}:${pad2(seconds)}:${pad2(frame)}`;
    }

    if (labelRef.current) {
      const markerLine = window.innerHeight * 0.42;
      let activeLabel: string = SECTION_MARKERS[0].label;

      for (const marker of SECTION_MARKERS) {
        const el = document.getElementById(marker.id);
        if (el && el.getBoundingClientRect().top <= markerLine) {
          activeLabel = marker.label;
        }
      }

      if (activeLabel !== lastLabelRef.current) {
        lastLabelRef.current = activeLabel;
        labelRef.current.textContent = activeLabel;
      }
    }
  });

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 inset-x-0 h-[2px] origin-left bg-tally z-[70] pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="hidden lg:flex fixed bottom-5 right-5 z-[60] pointer-events-none items-center gap-2.5 px-3 py-1.5 bg-canvas/85 backdrop-blur-sm border border-ink/12 rounded-frame text-[10px] font-mono uppercase tracking-[0.1em] text-ink-muted tabular-nums"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-tally stayelli-tally-pulse" />
        <span ref={tcRef} className="text-ink-secondary">
          TC 00:00:00
        </span>
        <span className="text-ink/25">·</span>
        <span ref={labelRef}>00 HERO</span>
      </div>
    </>
  );
};

/* -------------------------------------------------------------------------- */
/* VelocityTicker — hairline capability tape reacting to scroll velocity      */
/* -------------------------------------------------------------------------- */
const TICKER_ITEMS = [
  'CINEMATOGRAPHY',
  'COLOR GRADING',
  'DAVINCI RESOLVE STUDIO',
  'FUSION & CHROMA KEYING',
  'PRORES 4444 ALPHA',
  'SONY A6400 PIPELINE',
  'EDITING & PACING',
  'COMMERCIAL STILLS',
] as const;

export const VelocityTicker: React.FC = () => {
  const reduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 380,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });

  const directionRef = useRef(1);
  const pausedRef = useRef(false);
  const x = useTransform(baseX, (v) => `${wrapRange(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduced || pausedRef.current) return;
    const clampedDelta = Math.min(delta, 100);
    const vf = velocityFactor.get();

    if (vf < -0.05) {
      directionRef.current = -1;
    } else if (vf > 0.05) {
      directionRef.current = 1;
    }

    const baseSpeed = 1.65; // % per second
    const boost = Math.min(Math.abs(vf), 6);
    const step =
      directionRef.current * (baseSpeed + boost) * (clampedDelta / 1000);

    baseX.set(baseX.get() - step);
  });

  const renderGroup = (keyPrefix: string) => (
    <div className="flex shrink-0 items-center">
      {TICKER_ITEMS.map((item) => (
        <span
          key={`${keyPrefix}-${item}`}
          className="inline-flex items-center gap-6 pr-6 text-[11px] font-mono uppercase tracking-[0.14em] text-ink-muted"
        >
          <span>{item}</span>
          <span className="w-1 h-1 rounded-full bg-tally/70" aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  if (reduced) {
    return (
      <div
        aria-hidden="true"
        className="overflow-x-auto scrollbar-hide border-b border-ink/10 bg-canvas/80 py-3.5"
      >
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14 flex items-center whitespace-nowrap">
          {renderGroup('static')}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      onPointerEnter={() => {
        pausedRef.current = true;
      }}
      onPointerLeave={() => {
        pausedRef.current = false;
      }}
      className="overflow-hidden border-b border-ink/10 bg-canvas/80 py-3.5 select-none"
    >
      <motion.div
        style={{ x }}
        className="flex shrink-0 w-max items-center will-change-transform"
      >
        {renderGroup('a')}
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {TICKER_ITEMS.map((item) => (
            <span
              key={`b-${item}`}
              className="inline-flex items-center gap-6 pr-6 text-[11px] font-mono uppercase tracking-[0.14em] text-ink-muted"
            >
              <span>{item}</span>
              <span className="w-1 h-1 rounded-full bg-tally/70" />
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* ReticleCursor — fine-pointer desktop ring morphing into [data-cursor] pill */
/* -------------------------------------------------------------------------- */
export const ReticleCursor: React.FC = () => {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 460, damping: 34, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 460, damping: 34, mass: 0.35 });

  useEffect(() => {
    setEnabled(isFinePointer() && !reduced);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);
    };

    const handleOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (!target) return;

      if (target.tagName === 'IFRAME') {
        setVisible(false);
        setLabel(null);
        return;
      }

      const cursorEl = target.closest('[data-cursor]');
      const nextLabel = cursorEl?.getAttribute('data-cursor')?.trim() || null;
      setLabel(nextLabel);
    };

    const handleDocLeave = () => {
      setVisible(false);
      setLabel(null);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerover', handleOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', handleDocLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerover', handleOver);
      document.documentElement.removeEventListener('pointerleave', handleDocLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      className={`fixed top-0 left-0 z-[90] pointer-events-none transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className={`flex items-center justify-center transition-all duration-200 ease-cinema ${
          label
            ? 'px-2.5 py-1 rounded-control bg-canvas/92 border border-tally text-[10px] font-mono uppercase tracking-[0.12em] text-ink backdrop-blur-sm shadow-panel'
            : 'w-5 h-5 rounded-full border border-ink/30'
        }`}
      >
        {label ?? null}
      </div>
    </motion.div>
  );
};