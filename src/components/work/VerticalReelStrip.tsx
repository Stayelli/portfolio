import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PortfolioProject } from '../../data/portfolioData';
import { ProjectPlate } from './ShowreelSlate';
import { REVEAL_EASE } from '../motion/CinemaPrimitives';

export const MAX_VERTICAL_ITEMS = 20;

interface VerticalReelStripProps {
  projects: PortfolioProject[];
  startIndex?: number;
  maxItems?: number;
  onOpen: (project: PortfolioProject) => void;
}

export const VerticalReelStrip: React.FC<VerticalReelStripProps> = ({
  projects,
  startIndex = 0,
  maxItems = MAX_VERTICAL_ITEMS,
  onOpen,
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
  const suppressClickRef = useRef(false);
  const clearSuppressTimerRef = useRef<number | null>(null);

  const visibleProjects = useMemo(
    () => projects.slice(0, maxItems),
    [projects, maxItems]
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
        ? Math.max(0.16, Math.min(1, el.clientWidth / el.scrollWidth))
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
  }, [updateScrollState, visibleProjects.length]);

  useEffect(() => {
    return () => {
      if (clearSuppressTimerRef.current !== null) {
        window.clearTimeout(clearSuppressTimerRef.current);
      }
    };
  }, []);

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(240, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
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

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const el = trackRef.current;
    const didMove = dragRef.current.moved;
    const pointerId = dragRef.current.pointerId;

    dragRef.current.active = false;
    dragRef.current.moved = false;
    setIsDragging(false);

    if (el && el.hasPointerCapture(pointerId)) {
      el.releasePointerCapture(pointerId);
    }

    if (didMove && event.type !== 'pointerleave') {
      suppressClickRef.current = true;
      if (clearSuppressTimerRef.current !== null) {
        window.clearTimeout(clearSuppressTimerRef.current);
      }
      clearSuppressTimerRef.current = window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 60);
    }
  };

  const handleClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  if (visibleProjects.length === 0) return null;

  const isCapped = projects.length > maxItems;
  const hasDesktopPeek = visibleProjects.length > 4;
  const cardWidthClass = hasDesktopPeek
    ? 'w-[60%] sm:w-[41%] md:w-[30%] lg:w-[22%]'
    : 'w-[60%] sm:w-[41%] md:w-[30%] lg:w-[calc((100%-4.5rem)/4)]';

  return (
    <div
      ref={sectionRef}
      className="space-y-6 pt-8 border-t border-ink/10"
      aria-label="Vertical reels and concepts"
    >
      {/* Header + Counter + Arrow Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-spec text-ink-secondary">
          Vertical Reels &amp; Concepts · 9:16
        </h3>

        <div className="flex items-center gap-3">
          <span className="text-spec text-ink-muted tabular-nums">
            {isCapped
              ? `${String(visibleProjects.length).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')} Cuts`
              : `${String(visibleProjects.length).padStart(2, '0')} Cuts`}
          </span>

          {hasOverflow && (
            <div className="inline-flex items-center border border-ink/15 rounded-control overflow-hidden bg-canvas">
              <button
                type="button"
                onClick={() => scrollByStep(-1)}
                disabled={!canScrollLeft}
                aria-label="Scroll vertical reels left"
                className="inline-flex items-center justify-center w-8 h-8 text-ink-secondary hover:text-ink hover:bg-elevated disabled:opacity-30 disabled:hover:bg-canvas disabled:hover:text-ink-secondary disabled:cursor-not-allowed transition-colors border-r border-ink/10"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => scrollByStep(1)}
                disabled={!canScrollRight}
                aria-label="Scroll vertical reels right"
                className="inline-flex items-center justify-center w-8 h-8 text-ink-secondary hover:text-ink hover:bg-elevated disabled:opacity-30 disabled:hover:bg-canvas disabled:hover:text-ink-secondary disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Horizontal Scroll Track */}
      <div className="relative">
        <div
          ref={trackRef}
          role="region"
          aria-label="Scrollable 9:16 reel archive"
          tabIndex={hasOverflow ? 0 : -1}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={(event) => {
            if (!dragRef.current.moved) endDrag(event);
          }}
          onClickCapture={handleClickCapture}
          onDragStart={(event) => event.preventDefault()}
          style={{
            scrollSnapType: isDragging ? 'none' : 'x mandatory',
          }}
          className={`flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide px-2 -mx-2 py-2 scroll-pl-2 select-none focus-visible:outline-offset-4 ${
            hasOverflow
              ? isDragging
                ? 'cursor-grabbing'
                : 'cursor-grab'
              : ''
          }`}
        >
          {visibleProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{
                duration: 0.42,
                delay: Math.min(idx * 0.04, 0.24),
                ease: REVEAL_EASE,
              }}
              className={`${cardWidthClass} shrink-0 snap-start`}
            >
              <ProjectPlate
                project={project}
                index={startIndex + idx}
                variant="vertical"
                onOpen={onOpen}
              />
            </motion.div>
          ))}
        </div>

        {/* Subtle Edge Fades Indicating More Reels */}
        <div
          aria-hidden="true"
          className={`pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 -ml-2 bg-gradient-to-r from-canvas to-transparent transition-opacity duration-200 ${
            canScrollLeft ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-12 -mr-2 bg-gradient-to-l from-canvas to-transparent transition-opacity duration-200 ${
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