import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  SHIIROINU_PROFILE_URL,
  ShiiroinuReel,
  getInstagramEmbedUrl,
  shiiroinuReels,
} from '../../data/shiiroinuData';
import { REVEAL_EASE } from '../motion/CinemaPrimitives';

export const MAX_INSTAGRAM_ITEMS = 20;

interface InstagramReelStripProps {
  reels?: ShiiroinuReel[];
  maxItems?: number;
  title?: string;
  subtitle?: string;
  profileUrl?: string;
  /** Set true to switch Instagram embeds to /embed/captioned/. */
  showCaption?: boolean;
}

export const InstagramReelStrip: React.FC<InstagramReelStripProps> = ({
  reels = shiiroinuReels,
  maxItems = MAX_INSTAGRAM_ITEMS,
  title = 'Videos Produced for Shiiroinu',
  subtitle = 'Client production and editing for @shiiroinu.halo. Live Instagram embeds below show native playback and post engagement where supported by the browser.',
  profileUrl = SHIIROINU_PROFILE_URL,
  showCaption = false,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 'some' });

  const [hasOverflow, setHasOverflow] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [thumbFraction, setThumbFraction] = useState(1);
  const [isDragging, setIsDragging] = useState(false);

  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const visibleReels = useMemo(
    () => reels.slice(0, maxItems),
    [reels, maxItems]
  );

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    const overflow = maxScroll > 2;

    setHasOverflow(overflow);
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft < maxScroll - 2);
    setScrollProgress(
      overflow ? Math.max(0, Math.min(1, el.scrollLeft / maxScroll)) : 0
    );
    setThumbFraction(
      el.scrollWidth > 0
        ? Math.max(0.14, Math.min(1, el.clientWidth / el.scrollWidth))
        : 1
    );
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    updateScrollState();
    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateScrollState);
      observer.observe(el);
    }

    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
      observer?.disconnect();
    };
  }, [updateScrollState, visibleReels.length]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, Math.round(el.clientWidth * 0.78));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  // Dragging works on card headers, footers, and spacing between iframes.
  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const target = event.target as Element | null;
    if (target?.closest('a, button, iframe')) return;

    const el = trackRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 2) return;

    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || event.pointerType !== 'mouse') return;
    const el = trackRef.current;
    if (!el) return;

    const dx = event.clientX - dragRef.current.startX;
    if (!dragRef.current.moved && Math.abs(dx) > 6) {
      dragRef.current.moved = true;
      setIsDragging(true);
      el.setPointerCapture(event.pointerId);
    }

    if (dragRef.current.moved) {
      el.scrollLeft = dragRef.current.startScrollLeft - dx;
    }
  };

  const endDrag = () => {
    if (!dragRef.current.active) return;
    const el = trackRef.current;
    const pointerId = dragRef.current.pointerId;

    dragRef.current.active = false;
    dragRef.current.moved = false;
    setIsDragging(false);

    if (el && el.hasPointerCapture(pointerId)) {
      el.releasePointerCapture(pointerId);
    }
  };

  if (visibleReels.length === 0) return null;

  const isCapped = reels.length > maxItems;

  return (
    <div
      ref={sectionRef}
      className="space-y-6 pt-12 border-t border-ink/10"
      aria-label={title}
    >
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-spec text-tally">
              Client Production · Instagram Reels
            </span>
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-spec text-ink-muted hover:text-ink transition-colors"
            >
              <span>@shiiroinu.halo</span>
              <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} />
            </a>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink">
            {title}
          </h3>
          <p className="text-sm text-ink-secondary leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3 self-start md:self-end shrink-0">
          <span className="text-spec text-ink-muted tabular-nums">
            {isCapped
              ? `${String(visibleReels.length).padStart(2, '0')} / ${String(reels.length).padStart(2, '0')} Reels`
              : `${String(visibleReels.length).padStart(2, '0')} Reels`}
          </span>

          {hasOverflow && (
            <div className="inline-flex items-center border border-ink/15 rounded-control overflow-hidden bg-canvas">
              <button
                type="button"
                onClick={() => scrollByStep(-1)}
                disabled={!canScrollLeft}
                aria-label="Scroll Shiiroinu reels left"
                className="inline-flex items-center justify-center w-8 h-8 text-ink-secondary hover:text-ink hover:bg-elevated disabled:opacity-30 disabled:hover:bg-canvas disabled:hover:text-ink-secondary disabled:cursor-not-allowed transition-colors border-r border-ink/10"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => scrollByStep(1)}
                disabled={!canScrollRight}
                aria-label="Scroll Shiiroinu reels right"
                className="inline-flex items-center justify-center w-8 h-8 text-ink-secondary hover:text-ink hover:bg-elevated disabled:opacity-30 disabled:hover:bg-canvas disabled:hover:text-ink-secondary disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Horizontal Embed Track */}
      <div className="relative">
        <div
          ref={trackRef}
          role="region"
          aria-label="Scrollable Instagram Reels produced for Shiiroinu"
          tabIndex={hasOverflow ? 0 : -1}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={() => {
            if (!dragRef.current.moved) endDrag();
          }}
          style={{
            scrollSnapType: isDragging ? 'none' : 'x mandatory',
          }}
          className={`flex gap-5 sm:gap-6 overflow-x-auto scrollbar-hide px-1 -mx-1 py-2 scroll-pl-1 focus-visible:outline-offset-4 ${
            hasOverflow
              ? isDragging
                ? 'cursor-grabbing'
                : 'cursor-grab'
              : ''
          }`}
        >
          {visibleReels.map((reel, idx) => {
            const embedUrl = getInstagramEmbedUrl(reel.url, showCaption);
            const formattedIndex = String(idx + 1).padStart(2, '0');

            return (
              <motion.article
                key={reel.id}
                initial={{ opacity: 0, y: 16 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
                }
                transition={{
                  duration: 0.42,
                  delay: Math.min(idx * 0.04, 0.24),
                  ease: REVEAL_EASE,
                }}
                className="flex flex-col w-[min(90vw,340px)] sm:w-[344px] lg:w-[356px] shrink-0 snap-start rounded-frame border border-ink/12 bg-surface overflow-hidden"
              >
                {/* Slate Header Bar (draggable handle + visible title even if embed stalls) */}
                <div className="flex items-start justify-between gap-3 px-4 py-3 border-b border-ink/10 bg-canvas/85 select-none">
                  <div className="min-w-0 space-y-0.5">
                    <span className="block text-[10px] font-mono uppercase tracking-[0.1em] text-tally tabular-nums">
                      {formattedIndex} · {reel.brand}
                    </span>
                    <h4
                      title={reel.title}
                      className="font-display text-sm font-medium tracking-tight text-ink line-clamp-1"
                    >
                      {reel.title}
                    </h4>
                  </div>
                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${reel.title} on Instagram`}
                    className="inline-flex items-center justify-center w-7 h-7 shrink-0 rounded-control border border-ink/15 text-ink-secondary hover:text-ink hover:border-tally hover:bg-elevated transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                </div>

                {/* Native Instagram Embed */}
                <div
                  className={`relative w-full bg-[#0B0B0E] ${
                    showCaption
                      ? 'h-[690px] sm:h-[720px]'
                      : 'h-[590px] sm:h-[620px]'
                  }`}
                >
                  {embedUrl ? (
                    <iframe
                      src={embedUrl}
                      title={`${reel.title} — Instagram Reel`}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      className="w-full h-full border-0 bg-transparent"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center">
                      <p className="text-sm text-ink-secondary">
                        Embed link unavailable.
                      </p>
                      <a
                        href={reel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-spec text-ink hover:text-ember"
                      >
                        <span>Watch on Instagram</span>
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </a>
                    </div>
                  )}
                </div>

                {/* Metadata Footer */}
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-t border-ink/10 bg-canvas/85 text-[10px] font-mono uppercase tracking-[0.08em] text-ink-muted select-none">
                  <span className="truncate">{reel.role}</span>
                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-ink-secondary hover:text-ink transition-colors"
                  >
                    Open IG
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Subtle Edge Fades Indicating More Reels */}
        <div
          aria-hidden="true"
          className={`pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 -ml-1 bg-gradient-to-r from-canvas to-transparent transition-opacity duration-200 ${
            canScrollLeft ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-12 -mr-1 bg-gradient-to-l from-canvas to-transparent transition-opacity duration-200 ${
            canScrollRight ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* Tally Red Timeline Scroll Indicator */}
      {hasOverflow && (
        <div
          aria-hidden="true"
          className="relative h-[2px] w-full bg-ink/10 overflow-hidden"
        >
          <div
            style={{
              width: `${thumbFraction * 100}%`,
              left: `${scrollProgress * (1 - thumbFraction) * 100}%`,
            }}
            className="absolute inset-y-0 bg-tally transition-[left] duration-75 ease-out"
          />
        </div>
      )}
    </div>
  );
};