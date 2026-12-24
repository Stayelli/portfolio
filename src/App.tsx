import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FileText, Play, Plus } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

import './styles/motion.css';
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
import { GradeCompareStrip } from './components/work/GradeCompareStrip';
import {
  MagneticWrap,
  MaskReveal,
  ParallaxFrame,
  REVEAL_EASE,
  ReticleCursor,
  TimelinePlayhead,
  VelocityTicker,
} from './components/motion/CinemaPrimitives';

interface CapabilityItem {
  index: string;
  title: string;
  summary: string;
  stack: string[];
  details: Array<{ label: string; value: string }>;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'Cinematography & Production',
    summary:
      'I plan and shoot commercial films, product stories, and social campaigns on stabilized camera rigs with purposeful lighting designed to cut cleanly in post.',
    stack: ['Sony A6400 Rig', 'DJI RS 3 Mini', '35mm / 50mm f/1.8 OSS'],
    details: [
      {
        label: 'Camera Presets',
        value: 'HLG3 (BT.2020) daylight, Cine4 low-light, S-Log2 controlled sets',
      },
      {
        label: 'Monitoring & Motion',
        value: 'Feelworld P6X external HDR monitor, DJI RS 3 Mini stabilization',
      },
      {
        label: 'Deliverables',
        value: 'Single-day shoots, B-roll capture, vertical and widescreen framing',
      },
    ],
  },
  {
    index: '02',
    title: 'Video Editing & Pacing',
    summary:
      'I structure narrative brand films and fast-turnaround vertical edits, balancing rhythm, sound design, and multi-aspect formatting across web, broadcast, and social.',
    stack: ['DaVinci Resolve Studio', 'Premiere Pro', '16:9 & 9:16 Delivery'],
    details: [
      {
        label: 'Primary NLEs',
        value: 'DaVinci Resolve Studio 21.0.2 and Adobe Premiere Pro',
      },
      {
        label: 'Formats',
        value: '16:9 hero films, 9:16 Reels/TikTok cut-downs, social ads',
      },
      {
        label: 'Audio Finish',
        value: 'Dialogue cleanup, music pacing, SFX layering',
      },
    ],
  },
  {
    index: '03',
    title: 'Color Grading & Post-Production',
    summary:
      'I build consistent CST and log-to-display pipelines across mixed camera sources, handling chroma keying, spill suppression, and clean master exports.',
    stack: ['CST · S-Log2/3 & HLG3', 'Chroma Keying & Fusion', 'ProRes 4444'],
    details: [
      {
        label: 'Color Pipeline',
        value: 'Node-based grading and log-to-Rec.709 color management',
      },
      {
        label: 'Compositing',
        value: 'Delta Keyer green-screen extraction and spill control in Fusion',
      },
      {
        label: 'Intermediates',
        value: 'Apple ProRes 4444 (with alpha) passes for agency handoffs',
      },
    ],
  },
  {
    index: '04',
    title: 'Product Stills & Brand Assets',
    summary:
      'I also deliver commercial photography, visual identity work, and 3D environment staging so campaigns share one cohesive visual language.',
    stack: ['Studio Lighting', 'Retouching', 'Identity & 3D'],
    details: [
      {
        label: 'Imaging Stack',
        value: 'Adobe Photoshop, Lightroom, and After Effects motion support',
      },
      {
        label: 'Use Cases',
        value: 'Campaign stills, product launches, desk/tech showcases',
      },
      {
        label: 'Output',
        value: 'Web-optimized AVIF/JPG galleries and print-ready masters',
      },
    ],
  },
];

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
  const [expandedCap, setExpandedCap] = useState<string | null>(null);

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
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-canvas text-ink relative">
        <div className="stayelli-grain" aria-hidden="true" />
        <TimelinePlayhead />
        <ReticleCursor />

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
                <div className="lg:col-span-5 space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: REVEAL_EASE }}
                    className="inline-flex items-center gap-2 text-spec text-ink-muted"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-live"
                      aria-hidden="true"
                    />
                    <span>Available · Hong Kong &amp; Manila</span>
                  </motion.div>

                  <MaskReveal animateOnMount delay={0.05}>
                    <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-semibold tracking-[-0.035em] leading-[0.98] text-ink">
                      Video Production &amp; Post-Production Generalist.
                    </h1>
                  </MaskReveal>

                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.16, ease: REVEAL_EASE }}
                    className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-md"
                  >
                    I film, edit, and color grade commercial work for brands, and step directly into post-production pipelines for studios and agencies.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.24, ease: REVEAL_EASE }}
                    className="flex flex-wrap items-center gap-3 pt-2"
                  >
                    <MagneticWrap>
                      <button
                        type="button"
                        onClick={() => openProject(featuredReel, true)}
                        data-cursor="PLAY"
                        className="inline-flex items-center gap-2 px-5 py-3 bg-tally hover:bg-ember text-ink text-spec font-medium rounded-control transition-colors duration-200 ease-cinema"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" strokeWidth={1.75} />
                        <span>Watch Showreel</span>
                      </button>
                    </MagneticWrap>

                    <a
                      href="/services"
                      className="inline-flex items-center gap-1.5 px-5 py-3 bg-transparent hover:bg-elevated border border-ink/20 hover:border-ink/40 text-ink text-spec font-medium rounded-control transition-colors duration-200 ease-cinema"
                    >
                      <span>View Services</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </a>
                  </motion.div>
                </div>

                {/* Right Showreel Viewfinder Frame with subtle scroll parallax */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.1, ease: REVEAL_EASE }}
                  className="lg:col-span-7"
                >
                  <ParallaxFrame distance={18}>
                    <ShowreelSlate
                      project={featuredReel}
                      onPlay={(proj) => openProject(proj, true)}
                    />
                  </ParallaxFrame>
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
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, ease: REVEAL_EASE }}
                  className="py-8 md:pr-10 flex flex-col gap-3"
                >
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
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: 0.08, ease: REVEAL_EASE }}
                  className="py-8 md:pl-10 flex flex-col gap-3"
                >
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
                      href="mailto:stayelli.creative@gmail.com"
                      className="inline-flex items-center gap-1 text-spec text-ink-secondary hover:text-ink transition-colors"
                    >
                      <span>Direct Email</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          <VelocityTicker />

          {/* === BAND 3: SELECTED WORK (CONTACT SHEET) === */}
          <section id="portfolio" className="py-20 sm:py-24 lg:py-28">
            <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-ink/10 mb-10 sm:mb-12">
                <div className="space-y-2.5">
                  <p className="text-spec text-ink-muted">01 — Archive</p>
                  <MaskReveal>
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-ink">
                      Selected Work
                    </h2>
                  </MaskReveal>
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

                        <motion.div
                          layout
                          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10"
                        >
                          {landscapeVideos.map((project, idx) => (
                            <motion.div
                              key={project.id}
                              layout
                              initial={{ opacity: 0, y: 18 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, amount: 0.05 }}
                              transition={{
                                duration: 0.45,
                                delay: Math.min(idx * 0.045, 0.27),
                                ease: REVEAL_EASE,
                              }}
                            >
                              <ProjectPlate
                                project={project}
                                index={idx}
                                variant="landscape"
                                onOpen={(proj) => openProject(proj, false)}
                              />
                            </motion.div>
                          ))}
                        </motion.div>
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

                        <motion.div
                          layout
                          className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10"
                        >
                          {verticalVideos.map((project, idx) => (
                            <motion.div
                              key={project.id}
                              layout
                              initial={{ opacity: 0, y: 18 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, amount: 0.05 }}
                              transition={{
                                duration: 0.45,
                                delay: Math.min(idx * 0.045, 0.27),
                                ease: REVEAL_EASE,
                              }}
                            >
                              <ProjectPlate
                                project={project}
                                index={landscapeVideos.length + idx}
                                variant="vertical"
                                onOpen={(proj) => openProject(proj, false)}
                              />
                            </motion.div>
                          ))}
                        </motion.div>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key={`${activeFilter}-view`}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: REVEAL_EASE }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10"
                  >
                    {filteredProjects.map((project, idx) => (
                      <motion.div
                        key={project.id}
                        layout
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.05 }}
                        transition={{
                          duration: 0.45,
                          delay: Math.min(idx * 0.045, 0.27),
                          ease: REVEAL_EASE,
                        }}
                      >
                        <ProjectPlate
                          project={project}
                          index={idx}
                          variant="gallery"
                          onOpen={(proj) => openProject(proj, false)}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

          {/* === BAND 4: INTERACTIVE CAPABILITIES & PIPELINE LEDGER === */}
          <section
            id="capabilities"
            className="py-20 sm:py-24 lg:py-28 border-t border-ink/10 stayelli-surface-textured"
          >
            <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
                <div className="lg:col-span-5 space-y-2.5">
                  <p className="text-spec text-ink-muted">02 — Pipeline</p>
                  <MaskReveal>
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-ink">
                      Capabilities
                    </h2>
                  </MaskReveal>
                </div>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, ease: REVEAL_EASE }}
                  className="lg:col-span-7 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl lg:self-end"
                >
                  Built to cover both production days and the finish in post, whether directing a solo brand shoot or delivering graded timelines inside an agency team. Select any row for technical specs.
                </motion.p>
              </div>

              <div className="divide-y divide-ink/10 border-y border-ink/10">
                {CAPABILITIES.map((cap, idx) => {
                  const isOpen = expandedCap === cap.index;
                  const panelId = `capability-panel-${cap.index}`;

                  return (
                    <motion.div
                      key={cap.index}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.42,
                        delay: idx * 0.05,
                        ease: REVEAL_EASE,
                      }}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        data-cursor="SPECS"
                        onClick={() =>
                          setExpandedCap(isOpen ? null : cap.index)
                        }
                        className="group w-full text-left py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start transition-colors duration-200 hover:bg-canvas/40 px-2 -mx-2 focus-visible:outline-offset-2"
                      >
                        <div className="lg:col-span-4 flex items-baseline gap-4">
                          <span className="text-spec text-tally shrink-0">
                            {cap.index}
                          </span>
                          <h3 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-ink group-hover:text-ember transition-colors">
                            {cap.title}
                          </h3>
                        </div>

                        <p className="lg:col-span-5 text-sm sm:text-base text-ink-secondary leading-relaxed">
                          {cap.summary}
                        </p>

                        <div className="lg:col-span-3 flex items-start justify-between lg:justify-end gap-3 pt-0.5">
                          <div className="flex flex-wrap lg:justify-end gap-1.5">
                            {cap.stack.map((tool) => (
                              <span
                                key={tool}
                                className="px-2 py-1 border border-ink/12 bg-canvas rounded-frame text-[11px] font-mono uppercase tracking-[0.06em] text-ink-muted group-hover:text-ink-secondary group-hover:border-ink/25 transition-colors"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                          <span
                            aria-hidden="true"
                            className={`mt-1 inline-flex items-center justify-center w-6 h-6 shrink-0 text-ink-muted group-hover:text-tally transition-transform duration-300 ease-cinema ${
                              isOpen ? 'rotate-45 text-tally' : 'rotate-0'
                            }`}
                          >
                            <Plus className="w-4 h-4" strokeWidth={1.75} />
                          </span>
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: REVEAL_EASE }}
                            className="overflow-hidden"
                          >
                            <dl className="pb-8 pt-1 grid grid-cols-1 sm:grid-cols-3 gap-6 lg:pl-12">
                              {cap.details.map((row) => (
                                <div
                                  key={row.label}
                                  className="border-t border-ink/10 pt-3 space-y-1.5"
                                >
                                  <dt className="text-spec text-tally">
                                    {row.label}
                                  </dt>
                                  <dd className="text-sm text-ink-secondary leading-relaxed">
                                    {row.value}
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          </motion.div>
                        )}
                      </AnimatePresence>
</motion.div>
                  );
                })}
              </div>

              <GradeCompareStrip
                onOpenProject={(projectId) => {
                  const match = portfolioProjects.find((p) => p.id === projectId);
                  if (match) openProject(match, false);
                }}
              />
            </div>
          </section>

          {/* === BAND 5: ABOUT & PORTRAIT === */}
          <section
            id="about"
            className="py-20 sm:py-24 lg:py-28 border-t border-ink/10"
          >
            <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <p className="text-spec text-ink-muted">03 — About</p>
                  <MaskReveal>
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-ink">
                      Stanley Latonero — Stayelli
                    </h2>
                  </MaskReveal>

                  <motion.blockquote
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, ease: REVEAL_EASE }}
                    className="pl-5 border-l-2 border-tally font-display text-xl sm:text-2xl text-ink leading-snug max-w-xl"
                  >
                    “The medium shifts, but the job stays the same: make people stop scrolling and actually feel the cut.”
                  </motion.blockquote>

                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: 0.08, ease: REVEAL_EASE }}
                    className="text-base text-ink-secondary leading-relaxed max-w-xl"
                  >
                    I am a video production and post-production generalist operating between Hong Kong and Manila. I focus on turning brief objectives into clean cinematography, tight pacing, and disciplined color work, without bloated agency handoffs or generic template looks.
                  </motion.p>

                  <div className="pt-2 flex flex-wrap items-center gap-5">
                    <MagneticWrap>
                      <a
                        href="/start"
                        className="inline-flex items-center gap-2 px-5 py-3 bg-tally hover:bg-ember text-ink text-spec font-medium rounded-control transition-colors duration-200"
                      >
                        <span>Start a Project</span>
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </a>
                    </MagneticWrap>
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
                      href="https://www.linkedin.com/in/stanleylatonero/"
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
                      <ParallaxFrame distance={18} clip className="w-full h-full">
                        <img
                          src="/images/stayelli_portrait_web.avif"
                          alt="Stanley Latonero — Stayelli"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top scale-[1.09]"
                        />
                      </ParallaxFrame>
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
    </MotionConfig>
  );
}

export default App;