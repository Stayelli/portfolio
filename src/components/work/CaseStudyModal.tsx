import React, { Fragment, useEffect, useRef, useState } from 'react';
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from '@headlessui/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Link2,
  Play,
  X,
} from 'lucide-react';
import { PortfolioProject } from '../../data/portfolioData';
import {
  getDisplayTitle,
  getFormatLabel,
  isVerticalProject,
} from './ShowreelSlate';

interface CaseStudyModalProps {
  project: PortfolioProject | null;
  autoPlay?: boolean;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  autoPlay = false,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setCurrentIndex(0);
    setCopiedLink(false);
  }, [project?.id]);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!project || project.images.length <= 1) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev + 1) % project.images.length);
      } else if (event.key === 'ArrowLeft') {
        setCurrentIndex(
          (prev) => (prev - 1 + project.images.length) % project.images.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project]);

  const activeItem = project ? project.images[currentIndex] : undefined;
  const isVertical = project ? isVerticalProject(project) : false;
  const displayTitle = project ? getDisplayTitle(project.title) : '';

  const buildEmbedUrl = (youtubeId: string) => {
    const params = new URLSearchParams({
      autoplay: autoPlay ? '1' : '0',
      rel: '0',
      modestbranding: '1',
      playsinline: '1',
      iv_load_policy: '3',
    });
    return `https://www.youtube-nocookie.com/embed/${youtubeId}?${params.toString()}`;
  };

  const handleCopyLink = async () => {
    if (!project || typeof window === 'undefined') return;
    const shareUrl = `${window.location.origin}/?project=${encodeURIComponent(
      project.id
    )}`;

    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopiedLink(true);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => setCopiedLink(false), 2200);
  };

  const handlePrev = () => {
    if (!project) return;
    setCurrentIndex(
      (prev) => (prev - 1 + project.images.length) % project.images.length
    );
  };

  const handleNext = () => {
    if (!project) return;
    setCurrentIndex((prev) => (prev + 1) % project.images.length);
  };

  const specRows: Array<{ label: string; value: string }> = project?.specs
    ? [
        ...(project.specs.camera
          ? [{ label: 'Camera', value: project.specs.camera }]
          : []),
        ...(project.specs.lenses
          ? [{ label: 'Lenses', value: project.specs.lenses }]
          : []),
        ...(project.specs.software
          ? [{ label: 'Software', value: project.specs.software }]
          : []),
        ...(project.specs.colorPipeline
          ? [{ label: 'Color', value: project.specs.colorPipeline }]
          : []),
        ...(project.specs.deliverables
          ? [{ label: 'Deliverables', value: project.specs.deliverables }]
          : []),
      ]
    : [];

  return (
    <Transition appear show={Boolean(project)} as={Fragment}>
      <Dialog as="div" className="relative z-[80]" onClose={onClose}>
        {/* Darkroom Backdrop */}
        <TransitionChild
          as={Fragment}
          enter="ease-cinema duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-[#050507]/92 backdrop-blur-sm" />
        </TransitionChild>

        <div className="fixed inset-0 overflow-y-auto p-4 sm:p-6 md:p-10">
          <div className="flex min-h-full items-center justify-center">
            <TransitionChild
              as={Fragment}
              enter="ease-cinema duration-300"
              enterFrom="opacity-0 translate-y-3"
              enterTo="opacity-100 translate-y-0"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 translate-y-0"
              leaveTo="opacity-0 translate-y-2"
            >
              <DialogPanel className="relative w-full max-w-5xl bg-surface border border-ink/15 rounded-frame shadow-panel overflow-hidden text-left">
                {project && activeItem && (
                  <>
                    {/* Top Screening Bar */}
                    <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-ink/10 bg-canvas/85">
                      <div className="flex items-center gap-3 min-w-0 text-spec text-ink-muted">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-tally shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{getFormatLabel(project)}</span>
                        {project.images.length > 1 && (
                          <span className="text-ink-secondary shrink-0">
                            {String(currentIndex + 1).padStart(2, '0')} /{' '}
                            {String(project.images.length).padStart(2, '0')}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={handleCopyLink}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-ink/15 hover:border-ember/70 hover:text-ink text-ink-secondary text-spec rounded-control transition-colors"
                          aria-label="Copy direct link to project"
                        >
                          {copiedLink ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-live" strokeWidth={2} />
                              <span className="hidden sm:inline text-live">Copied</span>
                            </>
                          ) : (
                            <>
                              <Link2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                              <span className="hidden sm:inline">Copy Link</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={onClose}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-ink/15 hover:border-ember/70 hover:text-ink text-ink-secondary text-spec rounded-control transition-colors"
                          aria-label="Close project viewer"
                        >
                          <span className="hidden sm:inline">Close</span>
                          <X className="w-3.5 h-3.5" strokeWidth={1.75} />
                        </button>
                      </div>
                    </div>

                    {/* Screening Stage */}
                    <div className="relative bg-[#050507] border-b border-ink/10">
                      {activeItem.youtubeId ? (
                        <div className={isVertical ? 'py-6 px-4 flex justify-center' : 'w-full'}>
                          <div
                            className={
                              isVertical
                                ? 'w-full max-w-[360px] aspect-[9/16] bg-black border border-ink/10 rounded-frame overflow-hidden'
                                : 'w-full aspect-video bg-black'
                            }
                          >
                            <iframe
                              key={activeItem.id}
                              src={buildEmbedUrl(activeItem.youtubeId)}
                              title={displayTitle}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              className="w-full h-full border-0"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="relative flex items-center justify-center min-h-[300px] sm:min-h-[420px] max-h-[68vh] p-4 sm:p-6">
                          <img
                            key={activeItem.id}
                            src={activeItem.src}
                            alt={activeItem.title}
                            className="max-w-full max-h-[62vh] object-contain"
                          />

                          {project.images.length > 1 && (
                            <>
                              <button
                                type="button"
                                onClick={handlePrev}
                                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center bg-canvas/85 border border-ink/20 hover:border-tally hover:bg-tally text-ink rounded-control transition-colors"
                                aria-label="Previous frame"
                              >
                                <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
                              </button>
                              <button
                                type="button"
                                onClick={handleNext}
                                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center bg-canvas/85 border border-ink/20 hover:border-tally hover:bg-tally text-ink rounded-control transition-colors"
                                aria-label="Next frame"
                              >
                                <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
                              </button>
                            </>
                          )}
                        </div>
                      )}

                      {/* Filmstrip Thumbnails for Multi-Frame Galleries */}
                      {project.images.length > 1 && (
                        <div className="px-4 py-3 border-t border-ink/10 bg-canvas/70 overflow-x-auto scrollbar-hide">
                          <div className="flex items-center gap-2.5 w-max mx-auto">
                            {project.images.map((item, idx) => {
                              const isActive = idx === currentIndex;
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() => setCurrentIndex(idx)}
                                  className={`relative w-16 h-12 shrink-0 overflow-hidden rounded-frame border transition-all duration-200 ${
                                    isActive
                                      ? 'border-tally opacity-100'
                                      : 'border-ink/10 opacity-50 hover:opacity-85'
                                  }`}
                                  aria-label={`View frame ${idx + 1}`}
                                  aria-current={isActive ? 'true' : undefined}
                                >
                                  <img
                                    src={item.youtubeId ? item.thumbnail : item.src}
                                    alt={item.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                  />
                                  {item.isVideo && (
                                    <span className="absolute inset-0 flex items-center justify-center bg-canvas/45">
                                      <Play className="w-3 h-3 text-ink fill-current" />
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Case Study Sheet */}
                    <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-7 space-y-5">
                        <DialogTitle
                          as="h3"
                          className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-ink"
                        >
                          {displayTitle}
                        </DialogTitle>

                        <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                          {project.description}
                        </p>

                        {project.caseStudy && (
                          <div className="space-y-4 pt-2 border-t border-ink/10">
                            {project.caseStudy.brief && (
                              <div className="space-y-1">
                                <p className="text-spec text-tally">Brief</p>
                                <p className="text-sm text-ink-secondary leading-relaxed">
                                  {project.caseStudy.brief}
                                </p>
                              </div>
                            )}
                            {project.caseStudy.approach && (
                              <div className="space-y-1">
                                <p className="text-spec text-tally">Approach</p>
                                <p className="text-sm text-ink-secondary leading-relaxed">
                                  {project.caseStudy.approach}
                                </p>
                              </div>
                            )}
                            {project.caseStudy.outcome && (
                              <div className="space-y-1">
                                <p className="text-spec text-tally">Outcome</p>
                                <p className="text-sm text-ink-secondary leading-relaxed">
                                  {project.caseStudy.outcome}
                                </p>
                              </div>
                            )}
                          </div>
                        )}

                        {activeItem.isVideo && activeItem.src && (
                          <div className="pt-2">
                            <a
                              href={activeItem.src}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-spec text-ink hover:text-ember transition-colors border-b border-ink/25 hover:border-ember pb-1"
                            >
                              <span>Watch on YouTube</span>
                              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                            </a>
                          </div>
                        )}
                      </div>

                      {/* Hairline Credits & Technical Spec Ledger */}
                      <dl className="lg:col-span-5 divide-y divide-ink/10 border-y border-ink/10 text-sm self-start">
                        <div className="py-3 flex items-baseline justify-between gap-4">
                          <dt className="text-spec text-ink-muted shrink-0">Client</dt>
                          <dd className="text-ink text-right">
                            {project.client ?? 'Personal'}
                          </dd>
                        </div>
                        <div className="py-3 flex items-baseline justify-between gap-4">
                          <dt className="text-spec text-ink-muted shrink-0">Year</dt>
                          <dd className="font-mono text-ink tabular-nums">
                            {project.year}
                          </dd>
                        </div>
                        <div className="py-3 flex items-baseline justify-between gap-4">
                          <dt className="text-spec text-ink-muted shrink-0">Format</dt>
                          <dd className="font-mono text-ink text-right">
                            {getFormatLabel(project)}
                          </dd>
                        </div>
                        {project.roles.length > 0 && (
                          <div className="py-3 flex items-baseline justify-between gap-4">
                            <dt className="text-spec text-ink-muted shrink-0">Roles</dt>
                            <dd className="text-ink text-right">
                              {project.roles.join(', ')}
                            </dd>
                          </div>
                        )}
                        {specRows.map((row) => (
                          <div
                            key={row.label}
                            className="py-3 flex items-baseline justify-between gap-4"
                          >
                            <dt className="text-spec text-ink-muted shrink-0">
                              {row.label}
                            </dt>
                            <dd className="font-mono text-xs text-ink-secondary text-right">
                              {row.value}
                            </dd>
                          </div>
                        ))}
                        <div className="py-3 flex flex-col gap-2">
                          <dt className="text-spec text-ink-muted">Disciplines</dt>
                          <dd className="flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 border border-ink/12 bg-elevated/60 rounded-frame text-[11px] font-mono uppercase tracking-[0.06em] text-ink-secondary"
                              >
                                {tag}
                              </span>
                            ))}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </>
                )}
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};