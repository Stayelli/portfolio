import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FileText, Play } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

import {
  FEATURED_REEL_ID,
  portfolioProjects,
  categoryLabels,
  PortfolioProject,
  ProjectCategory,
} from './data/portfolioData';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import { injectVideoSchema } from './lib/schema';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import {
  ShowreelSlate,
  ProjectPlate,
  isVerticalProject,
} from './components/work/ShowreelSlate';
import { CaseStudyModal } from './components/work/CaseStudyModal';

const CAPABILITIES = [
  {
    index: '01',
    title: 'Cinematography & Production',
    summary:
      'I plan and shoot commercial films, product stories, and social campaigns on stabilized cinema rigs with purposeful lighting designed to cut together cleanly in post.',
    stack: ['Sony A6400 Rig', 'DJI RS 3 Mini', '35mm / 50mm f/1.8 OSS'],
  },
  {
    index: '02',
    title: 'Video Editing & Pacing',
    summary:
      'I structure narrative brand films and fast-turnaround vertical edits—balancing rhythm, sound design, and multi-aspect formatting across web, broadcast, and social.',
    stack: ['DaVinci Resolve Studio', 'Premiere Pro', '16:9 & 9:16 Delivery'],
  },
  {
    index: '03',
    title: 'Color Grading & Post-Production',
    summary:
      'I build consistent CST and log-to-display pipelines across mixed camera sources—handling chroma keying, spill suppression, and clean master exports.',
    stack: ['CST · S-Log2/3 & HLG3', 'Chroma Keying & Fusion', 'ProRes 4444'],
  },
  {
    index: '04',
    title: 'Product Stills & Brand Assets',
    summary:
      'I also deliver commercial photography, visual identity work, and 3D environment staging so campaigns share one cohesive visual language.',
    stack: ['Studio Lighting', 'Retouching', 'Identity & 3D'],
  },
];

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

function App() {
  useDocumentMeta({
    title: 'Stayelli — Video Production & Post-Production Generalist',
    description:
      'Commercial video production, editing, DaVinci Resolve color grading, and post-production by Stanley Latonero (Stayelli). Available for brands and studios in Hong Kong, Manila, and remote.',
    canonicalUrl: 'https://stayelli.com/',
  });

  useEffect(() => {
    return injectVideoSchema(portfolioProjects);
  }, []);

  const [searchParams, setSearchParams] = useSearchParams();
  const categoryEntries = Object.entries(categoryLabels) as Array<
    [ProjectCategory, string]
  >;
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('Videos');
  const [autoPlayModal, setAutoPlayModal] = useState(false);

  const selectedProjectId = searchParams.get('project');
  const selectedProject = useMemo(() => {
    if (!selectedProjectId) return null;
    return portfolioProjects.find((p) => p.id === selectedProjectId) ?? null;
  }, [selectedProjectId]);

  const featuredReel = useMemo(() => {
    return (
      portfolioProjects.find((p) => p.id === FEATURED_REEL_ID) ??
      portfolioProjects.find((p) => p.category === 'Videos') ??
      portfolioProjects[0]
    );
  }, []);

  const filteredProjects = useMemo(() => {
    return portfolioProjects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const landscapeVideos = useMemo(() => {
    if (activeFilter !== 'Videos') return [];
    return filteredProjects.filter((project) => !isVerticalProject(project));
  }, [activeFilter, filteredProjects]);

  const verticalVideos = useMemo(() => {
    if (activeFilter !== 'Videos') return [];
    return filteredProjects.filter((project) => isVerticalProject(project));
  }, [activeFilter, filteredProjects]);

  const openProject = (project: PortfolioProject, autoPlay = false) => {
    setAutoPlayModal(autoPlay);
    const next = new URLSearchParams(searchParams);
    next.set('project', project.id);
    setSearchParams(next);
  };

  const closeProject = () => {
    setAutoPlayModal(false);
    const next = new URLSearchParams(searchParams);
    next.delete('project');
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="min-h-dvh bg-canvas text-ink relative">
      <SiteHeader />

      <main id="main-content">
        {/* === BAND 1: ASYMMETRIC HERO + SHOWREEL SLATE === */}
        <section
          id="home"
          className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 stayelli-tungsten-wash"
        >
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
              {/* Left Positioning Column */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: REVEAL_EASE }}
                className="lg:col-span-5 space-y-6"
              >
                <div className="inline-flex items-center gap-2 text-spec text-ink-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-live" aria-hidden="true" />
                  <span>Available · Hong Kong &amp; Manila</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-semibold tracking-[-0.035em] leading-[0.98] text-ink">
                  Video Production &amp; Post-Production Generalist.
                </h1>

                <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-md">
                  I film, edit, and color grade commercial work for brands—and step directly into post-production pipelines for studios and agencies.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => openProject(featuredReel, true)}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-tally hover:bg-ember text-ink text-spec font-medium rounded-control transition-colors duration-200 ease-cinema"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" strokeWidth={1.75} />
                    <span>Watch Showreel</span>
                  </button>

                  <a
                    href="/services"
                    className="inline-flex items-center gap-1.5 px-5 py-3 bg-transparent hover:bg-elevated border border-ink/20 hover:border-ink/40 text-ink text-spec font-medium rounded-control transition-colors duration-200 ease-cinema"
                  >
                    <span>View Services</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </motion.div>

              {/* Right Showreel Viewfinder Frame */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: REVEAL_EASE }}
                className="lg:col-span-7"
              >
                <ShowreelSlate
                  project={featuredReel}
                  onPlay={(proj) => openProject(proj, true)}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* === BAND 2: DUAL-AUDIENCE POSITIONING STRIP === */}
        <section
          aria-label="How I work with brands and studios"
          className="border-y border-ink/10 bg-surface/55"
        >
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-ink/10">
              <div className="py-8 md:pr-10 flex flex-col gap-3">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-spec text-tally">01 / For Brands</span>
                  <span className="text-spec text-ink-muted">End-to-End</span>
                </div>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-lg">
                  Need campaign video, vertical cut-downs, or launch visuals? I handle pre-production planning, filming, editing, and color grading from brief to final export.
                </p>
                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <a
                    href="/services"
                    className="inline-flex items-center gap-1 text-spec text-ink hover:text-ember transition-colors"
                  >
                    <span>Rates &amp; Scope</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                  <a
                    href="/start"
                    className="inline-flex items-center gap-1 text-spec text-ink-secondary hover:text-ink transition-colors"
                  >
                    <span>Submit a Brief</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </div>

              <div className="py-8 md:pl-10 flex flex-col gap-3">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-spec text-tally">02 / For Studios &amp; Agencies</span>
                  <span className="text-spec text-ink-muted">Freelance &amp; Roles</span>
                </div>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-lg">
                  Hiring a dependable video editor, colorist, or camera/post generalist? I slot straight into DaVinci Resolve grading, keying, and multi-format delivery workflows.
                </p>
                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <a
                    href="#capabilities"
                    className="inline-flex items-center gap-1 text-spec text-ink hover:text-ember transition-colors"
                  >
                    <span>View Pipeline</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                  <a
                    href="mailto:stayelli.multimedia@gmail.com"
                    className="inline-flex items-center gap-1 text-spec text-ink-secondary hover:text-ink transition-colors"
                  >
                    <span>Direct Email</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* === BAND 3: SELECTED WORK (CONTACT SHEET) === */}
        <section id="portfolio" className="py-20 sm:py-24 lg:py-28">
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-ink/10 mb-10 sm:mb-12">
              <div className="space-y-2.5">
                <p className="text-spec text-ink-muted">01 — Archive</p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-ink">
                  Selected Work
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter portfolio by discipline"
                className="flex flex-wrap items-center gap-x-6 gap-y-3"
              >
                {categoryEntries.map(([key, label]) => {
                  const isActive = activeFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(key)}
                      className={`relative pb-3 text-spec transition-colors duration-200 whitespace-nowrap ${
                        isActive
                          ? 'text-ink'
                          : 'text-ink-muted hover:text-ink-secondary'
                      }`}
                    >
                      {label}
                      {isActive && (
                        <motion.span
                          layoutId="work-tab-underline"
                          transition={{ duration: 0.28, ease: REVEAL_EASE }}
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-tally"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {activeFilter === 'Videos' ? (
                <motion.div
                  key="videos-view"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: REVEAL_EASE }}
                  className="space-y-16"
                >
                  {landscapeVideos.length > 0 && (
                    <div className="space-y-6">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-spec text-ink-secondary">
                          Widescreen &amp; Narrative · 16:9
                        </h3>
                        <span className="text-spec text-ink-muted">
                          {String(landscapeVideos.length).padStart(2, '0')} Cuts
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                        {landscapeVideos.map((project, idx) => (
                          <ProjectPlate
                            key={project.id}
                            project={project}
                            index={idx}
                            variant="landscape"
                            onOpen={(proj) => openProject(proj, false)}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {verticalVideos.length > 0 && (
                    <div className="space-y-6 pt-8 border-t border-ink/10">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-spec text-ink-secondary">
                          Vertical Reels &amp; Concepts · 9:16
                        </h3>
                        <span className="text-spec text-ink-muted">
                          {String(verticalVideos.length).padStart(2, '0')} Cuts
                        </span>
                      </div>

                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
                        {verticalVideos.map((project, idx) => (
                          <ProjectPlate
                            key={project.id}
                            project={project}
                            index={landscapeVideos.length + idx}
                            variant="vertical"
                            onOpen={(proj) => openProject(proj, false)}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key={`${activeFilter}-view`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: REVEAL_EASE }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10"
                >
                  {filteredProjects.map((project, idx) => (
                    <ProjectPlate
                      key={project.id}
                      project={project}
                      index={idx}
                      variant="gallery"
                      onOpen={(proj) => openProject(proj, false)}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* === BAND 4: CAPABILITIES & PIPELINE LEDGER === */}
        <section
          id="capabilities"
          className="py-20 sm:py-24 lg:py-28 border-t border-ink/10 stayelli-surface-textured"
        >
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
              <div className="lg:col-span-5 space-y-2.5">
                <p className="text-spec text-ink-muted">02 — Pipeline</p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-ink">
                  Capabilities
                </h2>
              </div>
              <p className="lg:col-span-7 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl lg:self-end">
                Built to cover both production days and the finish in post—whether I am directing a solo brand shoot or delivering graded timelines inside an agency team.
              </p>
            </div>

            <div className="divide-y divide-ink/10 border-y border-ink/10">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.index}
                  className="group py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start transition-colors duration-200 hover:bg-canvas/40 px-2 -mx-2"
                >
                  <div className="lg:col-span-4 flex items-baseline gap-4">
                    <span className="text-spec text-tally shrink-0">{cap.index}</span>
                    <h3 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-ink">
                      {cap.title}
                    </h3>
                  </div>

                  <p className="lg:col-span-5 text-sm sm:text-base text-ink-secondary leading-relaxed">
                    {cap.summary}
                  </p>

                  <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-1.5 pt-0.5">
                    {cap.stack.map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-1 border border-ink/12 bg-canvas rounded-frame text-[11px] font-mono uppercase tracking-[0.06em] text-ink-muted group-hover:text-ink-secondary group-hover:border-ink/25 transition-colors"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* === BAND 5: ABOUT & PORTRAIT === */}
        <section id="about" className="py-20 sm:py-24 lg:py-28 border-t border-ink/10">
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-7 space-y-6">
                <p className="text-spec text-ink-muted">04 — About</p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-ink">
                  Stanley Latonero — Stayelli
                </h2>

                <blockquote className="pl-5 border-l-2 border-tally font-display text-xl sm:text-2xl text-ink leading-snug max-w-xl">
                  “The medium shifts, but the job stays the same: make people stop scrolling and actually feel the cut.”
                </blockquote>

                <p className="text-base text-ink-secondary leading-relaxed max-w-xl">
                  I am a video production and post-production generalist operating between Hong Kong and Manila. I focus on turning brief objectives into clean cinematography, tight pacing, and disciplined color work—without bloated agency handoffs or generic template looks.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-5">
                  <a
                    href="/start"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-tally hover:bg-ember text-ink text-spec font-medium rounded-control transition-colors duration-200"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                  {/* Placeholder PDF path — place file at public/resume.pdf before launch */}
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-3 border border-ink/20 hover:border-ink/40 hover:bg-elevated text-ink text-spec font-medium rounded-control transition-colors duration-200"
                  >
                    <FileText className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>Resume / CV (PDF)</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/stanley-john-paul-latonero-126486240/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-spec text-ink-secondary hover:text-ink border-b border-ink/20 hover:border-ink pb-1 transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 lg:justify-self-end w-full max-w-sm">
                <figure className="space-y-3">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-frame border border-ink/15 bg-surface viewfinder-frame">
                    <img
                      src="/images/stayelli_portrait_web.avif"
                      alt="Stanley Latonero — Stayelli"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between text-spec text-ink-muted">
                    <span>Stanley Latonero</span>
                    <span>HK · MNL</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <CaseStudyModal
        project={selectedProject}
        autoPlay={autoPlayModal}
        onClose={closeProject}
      />

      <Analytics />
      <SpeedInsights />
    </div>
  );
}

export default App;