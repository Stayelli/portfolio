import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { PortfolioProject } from '../../data/portfolioData';

export function isVerticalProject(project: PortfolioProject): boolean {
  if (project.aspectRatio) {
    return project.aspectRatio === '9:16';
  }
  return project.images.some(
    (img) => typeof img.src === 'string' && img.src.includes('/shorts/')
  );
}

export function getDisplayTitle(rawTitle: string): string {
  return rawTitle.replace(/^(Video|Reel)\s*\|\s*/i, '').trim();
}

export function getFormatLabel(project: PortfolioProject): string {
  if (project.category === 'Videos') {
    return isVerticalProject(project) ? '9:16 Vertical' : '16:9 Film';
  }
  const count = project.images.length;
  return `${count} ${count === 1 ? 'Frame' : 'Frames'}`;
}

function getFallbackThumbnail(src: string): string | null {
  if (src.includes('maxresdefault.jpg')) {
    return src.replace('maxresdefault.jpg', 'hqdefault.jpg');
  }
  return null;
}

interface ShowreelSlateProps {
  project: PortfolioProject;
  /** Optional muted loop (< 2.5MB MP4/WebM) rendered only when motion & bandwidth allow */
  previewLoopSrc?: string;
  onPlay: (project: PortfolioProject) => void;
}

export const ShowreelSlate: React.FC<ShowreelSlateProps> = ({
  project,
  previewLoopSrc,
  onPlay,
}) => {
  const [imgSrc, setImgSrc] = useState(project.coverImage);
  const [canPlayAmbient, setCanPlayAmbient] = useState(false);
  const displayTitle = getDisplayTitle(project.title);

  useEffect(() => {
    setImgSrc(project.coverImage);
  }, [project.coverImage]);

  useEffect(() => {
    if (!previewLoopSrc || typeof window === 'undefined') {
      setCanPlayAmbient(false);
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    };

    const evaluate = () => {
      const saveData = Boolean(nav.connection?.saveData);
      const slowNet =
        nav.connection?.effectiveType === '2g' ||
        nav.connection?.effectiveType === 'slow-2g';
      setCanPlayAmbient(!mediaQuery.matches && !saveData && !slowNet);
    };

    evaluate();
    mediaQuery.addEventListener('change', evaluate);
    return () => mediaQuery.removeEventListener('change', evaluate);
  }, [previewLoopSrc]);

  const handleImageError = () => {
    const fallback = getFallbackThumbnail(imgSrc);
    if (fallback && fallback !== imgSrc) {
      setImgSrc(fallback);
    }
  };

  return (
    <button
      type="button"
      onClick={() => onPlay(project)}
      className="group block w-full text-left viewfinder-frame cinema-frame overflow-hidden focus-visible:outline-offset-4"
      aria-label={`Play featured reel: ${displayTitle}`}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[#050507]">
        {canPlayAmbient && previewLoopSrc ? (
          <video
            src={previewLoopSrc}
            poster={imgSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="w-full h-full object-cover transition-transform duration-500 ease-cinema group-hover:scale-[1.03]"
          />
        ) : (
          <img
            src={imgSrc}
            alt={displayTitle}
            onError={handleImageError}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-500 ease-cinema group-hover:scale-[1.03]"
          />
        )}

        <div
          className="absolute inset-0 bg-gradient-to-t from-canvas/90 via-canvas/20 to-canvas/45 transition-opacity duration-300 group-hover:opacity-90"
          aria-hidden="true"
        />

        {/* Top Viewfinder Readout */}
        <div className="absolute top-3.5 inset-x-4 flex items-center justify-between gap-4 text-spec text-ink/90">
          <span className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-tally" aria-hidden="true" />
            <span>Featured Reel · {project.year}</span>
          </span>
          <span className="hidden sm:inline text-ink-secondary">
            {getFormatLabel(project)}
          </span>
        </div>

        {/* Center Play Trigger */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="inline-flex items-center gap-2.5 px-5 py-3 bg-canvas/85 border border-ink/25 rounded-control text-spec text-ink transition-all duration-300 ease-cinema group-hover:bg-tally group-hover:border-tally group-hover:scale-[1.03]">
            <Play className="w-3.5 h-3.5 fill-current" strokeWidth={1.75} />
            <span>Play Reel</span>
          </span>
        </div>

        {/* Bottom Slate Caption */}
        <div className="absolute bottom-3.5 inset-x-4 flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-spec text-ink-muted mb-0.5 truncate">
              {project.roles.length > 0
                ? project.roles.join(' · ')
                : project.client ?? 'Selected Cut'}
            </p>
            <p className="font-display text-base sm:text-lg font-medium tracking-tight text-ink truncate">
              {displayTitle}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-spec text-ink-secondary group-hover:text-ink shrink-0 transition-colors">
            <span className="hidden sm:inline">Open</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </span>
        </div>
      </div>
    </button>
  );
};

interface ProjectPlateProps {
  project: PortfolioProject;
  index: number;
  variant: 'landscape' | 'vertical' | 'gallery';
  onOpen: (project: PortfolioProject) => void;
}

export const ProjectPlate: React.FC<ProjectPlateProps> = ({
  project,
  index,
  variant,
  onOpen,
}) => {
  const [imgSrc, setImgSrc] = useState(project.coverImage);
  const displayTitle = getDisplayTitle(project.title);
  const formattedIndex = String(index + 1).padStart(2, '0');
  const isHqThumb = imgSrc.includes('hqdefault.jpg');

  const aspectClass =
    variant === 'vertical'
      ? 'aspect-[9/16]'
      : variant === 'landscape'
        ? 'aspect-video'
        : 'aspect-[4/3]';

  // Only scale landscape hqdefault YouTube thumbnails to crop baked-in 4:3 letterbox bars
  const imgScaleClass =
    variant === 'landscape' && isHqThumb
      ? 'scale-[1.34] group-hover:scale-[1.38]'
      : 'scale-100 group-hover:scale-[1.03]';

  const handleImageError = () => {
    const fallback = getFallbackThumbnail(imgSrc);
    if (fallback && fallback !== imgSrc) {
      setImgSrc(fallback);
    }
  };

  const secondaryMeta =
    project.roles.length > 0
      ? project.roles.slice(0, 2).join(' · ')
      : project.tags.slice(0, 2).join(' · ');

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="group flex flex-col w-full text-left focus-visible:outline-offset-4"
    >
      {/* Visual Plate */}
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-frame border border-ink/10 bg-surface transition-colors duration-300 ease-cinema group-hover:border-ember/55`}
      >
        <img
          src={imgSrc}
          alt={displayTitle}
          onError={handleImageError}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover transition-transform duration-500 ease-cinema ${imgScaleClass}`}
        />

        {project.category === 'Videos' && (
          <>
            <div
              className="absolute inset-0 bg-canvas/15 group-hover:bg-canvas/5 transition-colors duration-300"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 bg-canvas/85 border border-ink/20 rounded-control text-ink transition-colors duration-200 group-hover:bg-tally group-hover:border-tally"
              aria-hidden="true"
            >
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" strokeWidth={1.75} />
            </span>
          </>
        )}

        <span className="absolute top-3 left-3 px-2 py-0.5 bg-canvas/85 border border-ink/10 rounded-frame text-[10px] font-mono uppercase tracking-[0.08em] text-ink-secondary">
          {getFormatLabel(project)}
        </span>
      </div>

      {/* Always-Visible Metadata */}
      <div className="pt-3.5 pb-1 flex flex-col gap-1.5 border-b border-ink/10 group-hover:border-ink/25 transition-colors duration-200">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-base sm:text-lg font-medium tracking-tight text-ink group-hover:text-ember transition-colors duration-200 line-clamp-1">
            {displayTitle}
          </h3>
          <span className="text-spec text-ink-muted shrink-0">{formattedIndex}</span>
        </div>

        <div className="flex items-center justify-between gap-3 pb-2.5 text-spec text-ink-muted">
          <span className="truncate">
            {project.client ? `${project.client} · ${project.year}` : project.year}
          </span>
          <span className="hidden sm:inline truncate max-w-[52%] text-right">
            {secondaryMeta}
          </span>
        </div>
      </div>
    </button>
  );
};