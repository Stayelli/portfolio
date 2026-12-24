import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
} from 'lucide-react';
import { ColorGradeCase, colorGradeCases } from '../../data/colorGradeData';
import {
  AfCornerBrackets,
  MaskReveal,
  REVEAL_EASE,
} from '../motion/CinemaPrimitives';

interface GradeCompareStripProps {
  items?: ColorGradeCase[];
  onOpenProject?: (projectId: string) => void;
}

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction * 24,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -24,
  }),
};

function clampPercent(value: number): number {
  return Math.max(0, Math.min(100, value));
}

export const GradeCompareStrip: React.FC<GradeCompareStripProps> = ({
  items = colorGradeCases,
  onOpenProject,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [split, setSplit] = useState(50);

  const stageRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const safeIndex = items.length > 0 ? activeIndex % items.length : 0;
  const active = items[safeIndex];
  const hasMultiple = items.length > 1;

  // Reset wipe position whenever user changes project
  useEffect(() => {
    setSplit(50);
  }, [safeIndex]);

  // Preload neighboring frames so switching feels instant
  useEffect(() => {
    if (items.length <= 1 || typeof window === 'undefined') return;
    const nextIdx = (safeIndex + 1) % items.length;
    const prevIdx = (safeIndex - 1 + items.length) % items.length;
    [items[nextIdx], items[prevIdx]].forEach((entry) => {
      [entry.beforeSrc, entry.afterSrc].forEach((src) => {
        const img = new window.Image();
        img.src = src;
      });
    });
  }, [items, safeIndex]);

  const goTo = useCallback(
    (nextIndex: number) => {
      if (items.length <= 1) return;
      const wrapped = ((nextIndex % items.length) + items.length) % items.length;
      if (wrapped === safeIndex) return;
      setDirection(nextIndex > safeIndex ? 1 : -1);
      setActiveIndex(wrapped);
    },
    [items.length, safeIndex]
  );

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    setSplit(clampPercent(((clientX - rect.left) / rect.width) * 100));
  }, []);

  const handleWipePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateSplitFromClientX(event.clientX);
  };

  const handleWipePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateSplitFromClientX(event.clientX);
  };

  const handleWipePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleSliderKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 12 : 4;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSplit((prev) => clampPercent(prev - step));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSplit((prev) => clampPercent(prev + step));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setSplit(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setSplit(100);
    }
  };

  const handleSwipeStart = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    // Ignore button clicks inside the swipe bar
    if ((event.target as Element | null)?.closest('button, a')) return;
    swipeStartRef.current = { x: event.clientX, y: event.clientY };
  };

  const handleSwipeEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start || !hasMultiple) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  if (!active) return null;

  const metaRows = [
    active.client ? { label: 'Client', value: active.client } : null,
    active.role ? { label: 'Role', value: active.role } : null,
    active.source ? { label: 'Source', value: active.source } : null,
    active.pipeline ? { label: 'Pipeline', value: active.pipeline } : null,
  ].filter((row): row is { label: string; value: string } => row !== null);

  return (
    <div className="mt-16 pt-14 border-t border-ink/10 space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-spec text-tally">Color Pass · Before / After</p>
          <MaskReveal>
            <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink">
              Grade Comparisons
            </h3>
          </MaskReveal>
        </div>

        {hasMultiple && (
          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="text-spec text-ink-muted tabular-nums">
              {String(safeIndex + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
            </span>
            <div className="inline-flex items-center border border-ink/15 rounded-control overflow-hidden bg-canvas">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous color grade"
                className="inline-flex items-center justify-center w-9 h-9 text-ink-secondary hover:text-ink hover:bg-elevated transition-colors border-r border-ink/10"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next color grade"
                className="inline-flex items-center justify-center w-9 h-9 text-ink-secondary hover:text-ink hover:bg-elevated transition-colors"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Comparison Plate + Swipeable Details */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={active.id}
          custom={direction}
          variants={SLIDE_VARIANTS}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.3, ease: REVEAL_EASE }}
          className="space-y-4"
        >
          {/* Interactive Split-Wipe Frame */}
          <div className="group relative w-full">
            <div
              ref={stageRef}
              role="slider"
              tabIndex={0}
              aria-label={`Before and after comparison for ${active.title}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(split)}
              aria-valuetext={`${Math.round(split)}% before frame visible`}
              data-cursor="DRAG"
              onPointerDown={handleWipePointerDown}
              onPointerMove={handleWipePointerMove}
              onPointerUp={handleWipePointerUp}
              onPointerCancel={handleWipePointerUp}
              onKeyDown={handleSliderKeyDown}
              style={{ touchAction: 'pan-y' }}
              className={`relative w-full ${active.aspectClass ?? 'aspect-video'} overflow-hidden rounded-frame border border-ink/15 bg-[#050507] select-none cursor-ew-resize focus-visible:outline-offset-4`}
            >
              {/* Base Layer: Graded / Final */}
              <img
                src={active.afterSrc}
                alt={`${active.title} graded frame`}
                draggable={false}
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
              />

              {/* Top Layer: Flat / Log clipped from right */}
              <img
                src={active.beforeSrc}
                alt={`${active.title} before grade frame`}
                draggable={false}
                decoding="async"
                style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none will-change-[clip-path]"
              />

              <AfCornerBrackets variant="inside" alwaysVisible />

              {/* Corner Readout Labels */}
              <span
                className="pointer-events-none absolute top-3.5 left-3.5 px-2.5 py-1 bg-canvas/82 border border-ink/15 rounded-frame text-[10px] font-mono uppercase tracking-[0.1em] text-ink-secondary backdrop-blur-sm transition-opacity duration-150"
                style={{ opacity: split < 10 ? 0 : 1 }}
              >
                {active.beforeLabel ?? 'Before · Log'}
              </span>
              <span
                className="pointer-events-none absolute top-3.5 right-3.5 px-2.5 py-1 bg-canvas/82 border border-tally/55 rounded-frame text-[10px] font-mono uppercase tracking-[0.1em] text-ink backdrop-blur-sm transition-opacity duration-150"
                style={{ opacity: split > 90 ? 0 : 1 }}
              >
                {active.afterLabel ?? 'After · Rec.709'}
              </span>

              {/* Tally Red Split Divider Line + Handle */}
              <div
                aria-hidden="true"
                style={{ left: `${split}%` }}
                className="pointer-events-none absolute inset-y-0 -translate-x-1/2 z-20 flex items-center"
              >
                <div className="w-[2px] h-full bg-tally shadow-[0_0_14px_rgba(200,40,29,0.55)]" />
                <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center w-9 h-9 rounded-full bg-canvas/92 border border-tally text-ink shadow-panel backdrop-blur-sm transition-transform duration-150 group-active:scale-95">
                  <MoveHorizontal className="w-4 h-4" strokeWidth={1.75} />
                </div>
              </div>
            </div>
          </div>

          {/* Swipeable Project Details Panel (Swipe left/right here to change project) */}
          <div
            onPointerDown={handleSwipeStart}
            onPointerUp={handleSwipeEnd}
            onPointerCancel={() => {
              swipeStartRef.current = null;
            }}
            style={{ touchAction: 'pan-y' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-6 bg-canvas/70 border border-ink/10 rounded-frame select-none"
          >
            <div className="lg:col-span-5 space-y-2">
              <div className="flex items-center gap-3">
                <h4 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-ink">
                  {active.title}
                </h4>
                {active.year && (
                  <span className="text-spec text-ink-muted tabular-nums">
                    {active.year}
                  </span>
                )}
              </div>

              {active.notes && (
                <p className="text-sm text-ink-secondary leading-relaxed max-w-md">
                  {active.notes}
                </p>
              )}

              {hasMultiple && (
                <p className="text-[11px] font-mono uppercase tracking-[0.1em] text-ink-muted sm:hidden pt-1">
                  Swipe here or tap below to switch
                </p>
              )}

              {active.projectId && onOpenProject && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenProject(active.projectId!)}
                    className="inline-flex items-center gap-1 text-spec text-ink hover:text-ember transition-colors"
                  >
                    <span>Open Full Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              )}
            </div>

            {metaRows.length > 0 && (
              <dl className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:items-start">
                {metaRows.map((row) => (
                  <div
                    key={row.label}
                    className="border-t border-ink/10 pt-2.5 space-y-1"
                  >
                    <dt className="text-spec text-tally">{row.label}</dt>
                    <dd className="text-sm text-ink-secondary leading-snug">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Project Selector Strip (Click any thumbnail to jump directly) */}
      {hasMultiple && (
        <div
          role="tablist"
          aria-label="Select a color graded project"
          className="flex items-stretch gap-3 overflow-x-auto pb-1 scrollbar-hide"
        >
          {items.map((item, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goTo(idx)}
                className={`group relative flex items-center gap-3 pr-4 pl-1.5 py-1.5 shrink-0 border rounded-frame transition-colors duration-200 text-left ${
                  isActive
                    ? 'border-ink/35 bg-elevated text-ink'
                    : 'border-ink/10 bg-canvas/55 text-ink-muted hover:text-ink-secondary hover:border-ink/25'
                }`}
              >
                <div className="relative w-16 aspect-video overflow-hidden rounded-sm bg-[#050507] shrink-0">
                  <img
                    src={item.afterSrc}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-65 group-hover:opacity-90'
                    }`}
                  />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-mono uppercase tracking-[0.1em] text-tally tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="block font-display text-sm font-medium whitespace-nowrap">
                    {item.title}
                  </span>
                </div>
                {isActive && (
                  <motion.span
                    layoutId="grade-tab-underline"
                    transition={{ duration: 0.25, ease: REVEAL_EASE }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-tally"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};