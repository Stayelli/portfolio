import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  Phone,
  X,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { SiteHeader } from './layout/SiteHeader';
import { SiteFooter } from './layout/SiteFooter';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const STEPS = [
  { number: 1, code: '01', label: 'Brand Foundation' },
  { number: 2, code: '02', label: 'Strategic Objectives' },
  { number: 3, code: '03', label: 'Creative Direction' },
  { number: 4, code: '04', label: 'Specs & Logistics' },
  { number: 5, code: '05', label: 'Budget & Wrap Up' },
];

const ASPECT_RATIO_OPTIONS = [
  '9:16 (TikTok/Reels)',
  '16:9 (YouTube/Web)',
  '4:5 (IG Feed)',
];

const TIER_MAP: Record<'hk' | 'ph', Record<string, string>> = {
  hk: {
    social: 'Tier 1: HK$3,500',
    'brand-story': 'Tier 2: HK$7,500',
    'full-campaign': 'Tier 3: HK$12,500+',
  },
  ph: {
    social: 'Tier 1: ₱10,000',
    'brand-story': 'Tier 2: ₱15,000',
    'full-campaign': 'Tier 3: ₱22,000',
  },
};

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export const DiscoveryForm: React.FC = () => {
  useDocumentMeta({
    title: 'Start a Project — Stayelli',
    description:
      'Submit a video production, editing, or color grading project brief to Stanley Latonero (Stayelli). Available in Hong Kong, Manila, and remote.',
    canonicalUrl: 'https://stayelli.com/start',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.classList.add('dark');
  }, []);

  const [searchParams] = useSearchParams();
  const isHK = searchParams.get('region') === 'hk';
  const regionKey: 'hk' | 'ph' = isHK ? 'hk' : 'ph';
  const tierParam = searchParams.get('tier') ?? '';
  const preselectedTier = TIER_MAP[regionKey][tierParam] ?? '';

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    brandName: '',
    stakeholder: '',
    email: '',
    website: '',
    brandValues: '',
    primaryGoal: '',
    targetAudience: '',
    keyMessage: '',
    desiredAction: '',
    visualTone: '',
    referenceLinks: '',
    audioReqs: '',
    graphicNeeds: '',
    primaryPlatform: '',
    aspectRatios: [] as string[],
    deliverables: '',
    rawFootage: '',
    shootDates: '',
    locations: '',
    talent: '',
    props: '',
    budgetRange: preselectedTier,
    additionalNotes: '',
  });

  useEffect(() => {
    if (preselectedTier) {
      setFormData((prev) => ({ ...prev, budgetRange: preselectedTier }));
    }
  }, [preselectedTier]);

  const updateForm = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCheckbox = (ratio: string) => {
    setFormData((prev) => ({
      ...prev,
      aspectRatios: prev.aspectRatios.includes(ratio)
        ? prev.aspectRatios.filter((r) => r !== ratio)
        : [...prev.aspectRatios, ratio],
    }));
  };

  const nextStep = () => {
    setSubmitError(null);
    setStep((prev) => Math.min(prev + 1, 5));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevStep = () => {
    setSubmitError(null);
    setStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
    if (!endpoint) {
      setSubmitError(
        'Form endpoint is currently unconfigured. Please email stayelli.multimedia@gmail.com directly.'
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setSubmitError(
          'Submission failed. Please try again or email stayelli.multimedia@gmail.com directly.'
        );
      }
    } catch {
      setSubmitError(
        'Network error while sending the brief. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-4 py-3.5 bg-canvas border border-ink/15 rounded-control text-sm sm:text-base text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-ember transition-colors duration-200';
  const labelClass = 'block text-spec text-ink-secondary mb-2';

  if (isSuccess) {
    return (
      <div className="min-h-dvh bg-canvas text-ink relative">
        <SiteHeader />

        <main
          id="main-content"
          className="pt-28 pb-20 sm:pt-36 stayelli-tungsten-wash"
        >
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: REVEAL_EASE }}
              className="max-w-xl bg-surface border border-ink/15 rounded-frame p-8 sm:p-10 viewfinder-frame"
            >
              <div className="inline-flex items-center gap-2 text-spec text-live mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-live" aria-hidden="true" />
                <span>Brief Logged</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink mb-4">
                Brief Received.
              </h1>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed mb-8">
                Thank you for sharing the scope. I will review these details against my production schedule and respond within 24–48 hours.
              </p>

              <div className="border-y border-ink/10 py-6 mb-8 space-y-4">
                <p className="text-spec text-ink-muted">Direct Contact</p>
                <a
                  href="mailto:stayelli.multimedia@gmail.com"
                  className="flex items-center gap-3 text-sm text-ink-secondary hover:text-ink transition-colors"
                >
                  <Mail className="w-4 h-4 text-ember shrink-0" strokeWidth={1.75} />
                  <span className="font-mono break-all">
                    stayelli.multimedia@gmail.com
                  </span>
                </a>
                <div className="flex items-start gap-3 text-sm text-ink-secondary">
                  <Phone
                    className="w-4 h-4 text-ember shrink-0 mt-0.5"
                    strokeWidth={1.75}
                  />
                  <div className="flex flex-col gap-1 font-mono tabular-nums">
                    <a
                      href="tel:+85291599816"
                      className="hover:text-ink transition-colors"
                    >
                      HK · +852 9159-9816
                    </a>
                    <a
                      href="tel:+639959702451"
                      className="hover:text-ink transition-colors"
                    >
                      PH · +63 995-970-2451
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-tally hover:bg-ember text-ink text-spec font-medium rounded-control transition-colors duration-200"
                >
                  <span>Return to Portfolio</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </Link>
              </div>
            </motion.div>
          </div>
        </main>

        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-canvas text-ink relative">
      <SiteHeader />

      <main
        id="main-content"
        className="pt-28 pb-16 sm:pt-32 lg:pt-36 stayelli-tungsten-wash"
      >
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* === LEFT CALL-SHEET RAIL === */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 text-spec text-ink-muted">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-tally"
                      aria-hidden="true"
                    />
                    <span>
                      {isHK ? 'Brief · Hong Kong (HKD)' : 'Brief · Philippines (PHP)'}
                    </span>
                  </span>

                  <Link
                    to="/"
                    className="inline-flex items-center gap-1 text-spec text-ink-muted hover:text-ink transition-colors"
                  >
                    <X className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>Exit</span>
                  </Link>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.04] text-ink">
                  Start a Project
                </h1>

                <p className="text-sm text-ink-secondary leading-relaxed">
                  Five quick sections so I can check availability, plan scope, and respond with an accurate production estimate.
                </p>

                {preselectedTier && (
                  <p className="inline-block px-2.5 py-1 border border-tally/40 bg-tally/10 rounded-frame text-spec text-ink">
                    Pre-selected · {preselectedTier}
                  </p>
                )}
              </div>

              {/* Desktop Vertical Step Tracker */}
              <ol
                aria-label="Brief progress"
                className="hidden lg:block divide-y divide-ink/10 border-y border-ink/10"
              >
                {STEPS.map((item) => {
                  const isActive = step === item.number;
                  const isCompleted = step > item.number;
                  return (
                    <li
                      key={item.code}
                      className={`py-3.5 flex items-center justify-between gap-3 pl-3 border-l-2 transition-colors duration-200 ${
                        isActive
                          ? 'border-l-tally text-ink'
                          : isCompleted
                            ? 'border-l-ink/30 text-ink-secondary'
                            : 'border-l-transparent text-ink-muted'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-spec">{item.code}</span>
                        <span className="text-sm font-medium">{item.label}</span>
                      </span>
                      {isCompleted && (
                        <Check
                          className="w-3.5 h-3.5 text-ember shrink-0"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      )}
                    </li>
                  );
                })}
              </ol>

              {/* Mobile Compact Step Bar */}
              <div className="lg:hidden space-y-2.5">
                <div className="flex items-center justify-between text-spec text-ink-muted">
                  <span className="text-ink">
                    {STEPS[step - 1].code} / {STEPS[step - 1].label}
                  </span>
                  <span>Step {step} of 5</span>
                </div>
                <div className="flex gap-1.5" aria-hidden="true">
                  {STEPS.map((item) => (
                    <div
                      key={item.code}
                      className={`h-[2px] flex-1 transition-colors duration-300 ${
                        step >= item.number ? 'bg-tally' : 'bg-ink/15'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Quick Direct Line */}
              <div className="hidden lg:block pt-2 space-y-2 text-spec text-ink-muted">
                <p>Prefer email directly?</p>
                <a
                  href="mailto:stayelli.multimedia@gmail.com"
                  className="block font-mono text-xs text-ink-secondary hover:text-ink transition-colors lowercase tracking-normal"
                >
                  stayelli.multimedia@gmail.com
                </a>
              </div>
            </aside>

            {/* === RIGHT BRIEF PANEL === */}
            <div className="lg:col-span-8">
              <div className="bg-surface border border-ink/12 rounded-frame p-6 sm:p-10">
                <form
                  onSubmit={
                    step === 5
                      ? handleSubmit
                      : (event) => {
                          event.preventDefault();
                          nextStep();
                        }
                  }
                >
                  <AnimatePresence mode="wait">
                    {/* STEP 1: Foundation */}
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: REVEAL_EASE }}
                        className="space-y-6"
                      >
                        <div className="pb-5 border-b border-ink/10 space-y-1.5">
                          <p className="text-spec text-tally">01 / 05</p>
                          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-ink">
                            Brand Foundation
                          </h2>
                        </div>

                        <div className="space-y-5">
                          <div>
                            <label htmlFor="brandName" className={labelClass}>
                              Company / Brand Name
                            </label>
                            <input
                              id="brandName"
                              required
                              type="text"
                              className={inputClass}
                              value={formData.brandName}
                              onChange={(e) => updateForm('brandName', e.target.value)}
                            />
                          </div>

                          <div>
                            <label htmlFor="stakeholder" className={labelClass}>
                              Primary Stakeholder &amp; Role (Final decision maker)
                            </label>
                            <input
                              id="stakeholder"
                              required
                              type="text"
                              className={inputClass}
                              value={formData.stakeholder}
                              onChange={(e) =>
                                updateForm('stakeholder', e.target.value)
                              }
                            />
                          </div>

                          <div>
                            <label htmlFor="email" className={labelClass}>
                              Email Address
                            </label>
                            <input
                              id="email"
                              required
                              type="email"
                              className={inputClass}
                              value={formData.email}
                              onChange={(e) => updateForm('email', e.target.value)}
                            />
                          </div>

                          <div>
                            <label htmlFor="website" className={labelClass}>
                              Website &amp; Social Handles
                            </label>
                            <input
                              id="website"
                              type="text"
                              placeholder="https://..."
                              className={inputClass}
                              value={formData.website}
                              onChange={(e) => updateForm('website', e.target.value)}
                            />
                          </div>

                          <div>
                            <label htmlFor="brandValues" className={labelClass}>
                              Core Brand Values (3 words describing your identity)
                            </label>
                            <input
                              id="brandValues"
                              type="text"
                              placeholder="e.g., Restrained, Technical, Warm"
                              className={inputClass}
                              value={formData.brandValues}
                              onChange={(e) =>
                                updateForm('brandValues', e.target.value)
                              }
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 2: Objectives */}
                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: REVEAL_EASE }}
                        className="space-y-6"
                      >
                        <div className="pb-5 border-b border-ink/10 space-y-1.5">
                          <p className="text-spec text-tally">02 / 05</p>
                          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-ink">
                            Strategic Objectives
                          </h2>
                        </div>

                        <div className="space-y-5">
                          <div>
                            <label htmlFor="primaryGoal" className={labelClass}>
                              Primary Goal
                            </label>
                            <select
                              id="primaryGoal"
                              required
                              className={inputClass}
                              value={formData.primaryGoal}
                              onChange={(e) =>
                                updateForm('primaryGoal', e.target.value)
                              }
                            >
                              <option value="" className="bg-elevated text-ink-muted">
                                Select a goal...
                              </option>
                              <option
                                value="Brand Awareness"
                                className="bg-elevated text-ink"
                              >
                                Brand Awareness
                              </option>
                              <option
                                value="Direct Sales"
                                className="bg-elevated text-ink"
                              >
                                Direct Sales
                              </option>
                              <option
                                value="Educational/Tutorial"
                                className="bg-elevated text-ink"
                              >
                                Educational / Tutorial
                              </option>
                              <option
                                value="Event Recap"
                                className="bg-elevated text-ink"
                              >
                                Event Recap
                              </option>
                              <option value="Other" className="bg-elevated text-ink">
                                Other
                              </option>
                            </select>
                          </div>

                          <div>
                            <label htmlFor="targetAudience" className={labelClass}>
                              Target Audience Profile (Age, interests, pain points)
                            </label>
                            <textarea
                              id="targetAudience"
                              required
                              className={`${inputClass} min-h-[110px] resize-y`}
                              value={formData.targetAudience}
                              onChange={(e) =>
                                updateForm('targetAudience', e.target.value)
                              }
                            />
                          </div>

                          <div>
                            <label htmlFor="keyMessage" className={labelClass}>
                              Key Message (One thing viewers should remember)
                            </label>
                            <input
                              id="keyMessage"
                              required
                              type="text"
                              className={inputClass}
                              value={formData.keyMessage}
                              onChange={(e) =>
                                updateForm('keyMessage', e.target.value)
                              }
                            />
                          </div>

                          <div>
                            <label htmlFor="desiredAction" className={labelClass}>
                              Desired Action (e.g., Visit site, book a call)
                            </label>
                            <input
                              id="desiredAction"
                              type="text"
                              className={inputClass}
                              value={formData.desiredAction}
                              onChange={(e) =>
                                updateForm('desiredAction', e.target.value)
                              }
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3: Creative Direction */}
                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: REVEAL_EASE }}
                        className="space-y-6"
                      >
                        <div className="pb-5 border-b border-ink/10 space-y-1.5">
                          <p className="text-spec text-tally">03 / 05</p>
                          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-ink">
                            Creative Direction
                          </h2>
                        </div>

                        <div className="space-y-5">
                          <div>
                            <label htmlFor="visualTone" className={labelClass}>
                              Visual Tone (e.g., Moody, Fast-Cuts, Handheld, Clean)
                            </label>
                            <input
                              id="visualTone"
                              required
                              type="text"
                              className={inputClass}
                              value={formData.visualTone}
                              onChange={(e) =>
                                updateForm('visualTone', e.target.value)
                              }
                            />
                          </div>

                          <div>
                            <label htmlFor="referenceLinks" className={labelClass}>
                              Reference Links (2–3 videos matching your target look)
                            </label>
                            <textarea
                              id="referenceLinks"
                              className={`${inputClass} min-h-[110px] resize-y`}
                              placeholder="Paste YouTube, Vimeo, or Instagram URLs..."
                              value={formData.referenceLinks}
                              onChange={(e) =>
                                updateForm('referenceLinks', e.target.value)
                              }
                            />
                          </div>

                          <div>
                            <label htmlFor="audioReqs" className={labelClass}>
                              Audio Requirements
                            </label>
                            <select
                              id="audioReqs"
                              required
                              className={inputClass}
                              value={formData.audioReqs}
                              onChange={(e) =>
                                updateForm('audioReqs', e.target.value)
                              }
                            >
                              <option value="" className="bg-elevated text-ink-muted">
                                Select requirement...
                              </option>
                              <option
                                value="Voiceover"
                                className="bg-elevated text-ink"
                              >
                                Voiceover
                              </option>
                              <option
                                value="On-camera interviews"
                                className="bg-elevated text-ink"
                              >
                                On-camera interviews
                              </option>
                              <option
                                value="Music-only"
                                className="bg-elevated text-ink"
                              >
                                Music-only
                              </option>
                              <option value="Mixed" className="bg-elevated text-ink">
                                Mixed
                              </option>
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 4: Technical & Logistics */}
                    {step === 4 && (
                      <motion.div
                        key="step4"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: REVEAL_EASE }}
                        className="space-y-6"
                      >
                        <div className="pb-5 border-b border-ink/10 space-y-1.5">
                          <p className="text-spec text-tally">04 / 05</p>
                          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-ink">
                            Specs &amp; Logistics
                          </h2>
                        </div>

                        <div className="space-y-5">
                          <fieldset>
                            <legend className={labelClass}>
                              Required Aspect Ratios
                            </legend>
                            <div className="flex flex-wrap gap-2.5 pt-1">
                              {ASPECT_RATIO_OPTIONS.map((ratio) => {
                                const checked = formData.aspectRatios.includes(ratio);
                                return (
                                  <label key={ratio} className="cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => handleCheckbox(ratio)}
                                      className="peer sr-only"
                                    />
                                    <span
                                      className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-control border text-xs font-mono transition-colors duration-200 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-ember peer-focus-visible:outline-offset-2 ${
                                        checked
                                          ? 'border-tally bg-tally/15 text-ink'
                                          : 'border-ink/15 bg-canvas text-ink-secondary hover:border-ink/35 hover:text-ink'
                                      }`}
                                    >
                                      <span
                                        className={`w-3.5 h-3.5 rounded-[2px] border inline-flex items-center justify-center shrink-0 ${
                                          checked
                                            ? 'border-tally bg-tally text-ink'
                                            : 'border-ink/30'
                                        }`}
                                        aria-hidden="true"
                                      >
                                        {checked && (
                                          <Check className="w-2.5 h-2.5" strokeWidth={3} />
                                        )}
                                      </span>
                                      <span>{ratio}</span>
                                    </span>
                                  </label>
                                );
                              })}
                            </div>
                          </fieldset>

                          <div>
                            <label htmlFor="deliverables" className={labelClass}>
                              Deliverable List (e.g., 1x 60s Brand Film + 3x 15s Cut-downs)
                            </label>
                            <textarea
                              id="deliverables"
                              required
                              className={`${inputClass} min-h-[96px] resize-y`}
                              value={formData.deliverables}
                              onChange={(e) =>
                                updateForm('deliverables', e.target.value)
                              }
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                              <label htmlFor="shootDates" className={labelClass}>
                                Proposed Shoot Date(s)
                              </label>
                              <input
                                id="shootDates"
                                type="text"
                                placeholder="e.g., Late March / Flexible"
                                className={inputClass}
                                value={formData.shootDates}
                                onChange={(e) =>
                                  updateForm('shootDates', e.target.value)
                                }
                              />
                            </div>
                            <div>
                              <label htmlFor="locations" className={labelClass}>
                                Locations (Scout needed?)
                              </label>
                              <input
                                id="locations"
                                type="text"
                                placeholder="City, venue, or remote edit"
                                className={inputClass}
                                value={formData.locations}
                                onChange={(e) =>
                                  updateForm('locations', e.target.value)
                                }
                              />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 5: Budget & Submit */}
                    {step === 5 && (
                      <motion.div
                        key="step5"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: REVEAL_EASE }}
                        className="space-y-6"
                      >
                        <div className="pb-5 border-b border-ink/10 space-y-1.5">
                          <p className="text-spec text-tally">05 / 05</p>
                          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-ink">
                            Budget &amp; Wrap Up
                          </h2>
                        </div>

                        <div className="space-y-5">
                          <div>
                            <label htmlFor="budgetRange" className={labelClass}>
                              Project Budget Tier
                            </label>
                            <select
                              id="budgetRange"
                              required
                              className={inputClass}
                              value={formData.budgetRange}
                              onChange={(e) =>
                                updateForm('budgetRange', e.target.value)
                              }
                            >
                              <option value="" className="bg-elevated text-ink-muted">
                                Select a tier...
                              </option>
                              {isHK ? (
                                <>
                                  <option
                                    value="Tier 1: HK$3,500"
                                    className="bg-elevated text-ink"
                                  >
                                    Tier 1: HK$3,500
                                  </option>
                                  <option
                                    value="Tier 2: HK$7,500"
                                    className="bg-elevated text-ink"
                                  >
                                    Tier 2: HK$7,500
                                  </option>
                                  <option
                                    value="Tier 3: HK$12,500+"
                                    className="bg-elevated text-ink"
                                  >
                                    Tier 3: HK$12,500+
                                  </option>
                                </>
                              ) : (
                                <>
                                  <option
                                    value="Tier 1: ₱10,000"
                                    className="bg-elevated text-ink"
                                  >
                                    Tier 1: ₱10,000
                                  </option>
                                  <option
                                    value="Tier 2: ₱15,000"
                                    className="bg-elevated text-ink"
                                  >
                                    Tier 2: ₱15,000
                                  </option>
                                  <option
                                    value="Tier 3: ₱22,000"
                                    className="bg-elevated text-ink"
                                  >
                                    Tier 3: ₱22,000
                                  </option>
                                </>
                              )}
                            </select>
                            <p className="text-xs text-ink-muted mt-2 leading-relaxed">
                              Selecting a tier helps me align production scope, kit, and deliverables with your timeline and resources.
                            </p>
                          </div>

                          <div>
                            <label htmlFor="additionalNotes" className={labelClass}>
                              Any other details or questions?
                            </label>
                            <textarea
                              id="additionalNotes"
                              className={`${inputClass} min-h-[120px] resize-y`}
                              placeholder="Anything else I should know before replying..."
                              value={formData.additionalNotes}
                              onChange={(e) =>
                                updateForm('additionalNotes', e.target.value)
                              }
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Inline Submission Error */}
                  {submitError && (
                    <div
                      role="alert"
                      className="mt-6 px-4 py-3 border border-tally/50 bg-tally/10 rounded-control text-sm text-ink"
                    >
                      {submitError}
                    </div>
                  )}

                  {/* Step Navigation Controls */}
                  <div className="flex items-center justify-between gap-4 pt-8 mt-8 border-t border-ink/10">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={prevStep}
                        className="inline-flex items-center gap-2 px-4 py-3 border border-ink/15 hover:border-ink/35 hover:bg-elevated text-ink text-spec rounded-control transition-colors duration-200"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>Back</span>
                      </button>
                    ) : (
                      <span className="text-spec text-ink-muted">~2 min brief</span>
                    )}

                    {step < 5 ? (
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-ink hover:bg-ink/90 text-canvas text-spec font-medium rounded-control transition-colors duration-200"
                      >
                        <span>Next</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-tally hover:bg-ember text-ink text-spec font-medium rounded-control transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span>
                          {isSubmitting ? 'Submitting...' : 'Submit Project Brief'}
                        </span>
                        {!isSubmitting && (
                          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                        )}
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
};