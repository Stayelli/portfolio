import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, LucideIcon } from 'lucide-react';
import { SiteHeader } from '../layout/SiteHeader';
import { SiteFooter } from '../layout/SiteFooter';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';

export type TierSlug = 'social' | 'brand-story' | 'full-campaign';

export interface ServiceTier {
  index: string;
  tierSlug: TierSlug;
  name: string;
  target: string;
  price: string;
  icon: LucideIcon;
  highlight?: boolean;
  deliverables: string[];
}

export interface ServiceAddOn {
  name: string;
  price: string;
  desc: string;
}

interface ServicesLayoutProps {
  editionLabel: string;
  inquiryHref: string;
  regionHint: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  tiers: ServiceTier[];
  addOns: ServiceAddOn[];
}

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

const TERMS = [
  {
    index: '01',
    label: 'Revisions',
    copy: 'All tiers include two (2) rounds of consolidated revisions and standard commercial digital licensing.',
  },
  {
    index: '02',
    label: 'Turnaround',
    copy: 'Standard project delivery is 14 business days from production wrap, unless expedited is selected.',
  },
  {
    index: '03',
    label: 'Retainer',
    copy: 'A 50% non-refundable retainer locks production dates on my calendar, with balance due prior to final master delivery.',
  },
];

export const ServicesLayout: React.FC<ServicesLayoutProps> = ({
  editionLabel,
  inquiryHref,
  regionHint,
  metaTitle,
  metaDescription,
  canonicalUrl,
  tiers,
  addOns,
}) => {
  useDocumentMeta({
    title: metaTitle,
    description: metaDescription,
    canonicalUrl,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.classList.add('dark');
  }, []);

  const separator = inquiryHref.includes('?') ? '&' : '?';

  return (
    <div className="min-h-dvh bg-canvas text-ink relative">
      <SiteHeader />

      <main id="main-content">
        {/* === MASTHEAD === */}
        <section className="relative pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 stayelli-tungsten-wash border-b border-ink/10">
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: REVEAL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 text-spec text-ink-muted">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-tally"
                    aria-hidden="true"
                  />
                  <span>{editionLabel}</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.035em] leading-[0.98] text-ink">
                  Engagement Baselines
                </h1>
              </div>

              <div className="lg:col-span-5 space-y-5 lg:pb-1">
                <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
                  I do not just shoot footage; I build visual assets designed to hold attention and support clear brand goals. Review my baseline production scopes below.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to={inquiryHref}
                    className="inline-flex items-center gap-1.5 px-5 py-3 bg-tally hover:bg-ember text-ink text-spec font-medium rounded-control transition-colors duration-200 ease-cinema"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </Link>
                  <span className="text-spec text-ink-muted">{regionHint}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* === RATE CARD TIERS === */}
        <section aria-label="Production tiers" className="py-16 sm:py-20 lg:py-24">
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14">
            <div className="flex items-baseline justify-between gap-4 pb-6">
              <p className="text-spec text-ink-muted">01 — Baseline Scopes</p>
              <p className="text-spec text-ink-muted">
                {String(tiers.length).padStart(2, '0')} Packages
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 border border-ink/10 rounded-frame overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-ink/10">
              {tiers.map((tier, idx) => {
                const Icon = tier.icon;
                const tierHref = `${inquiryHref}${separator}tier=${tier.tierSlug}`;

                return (
                  <motion.article
                    key={tier.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: REVEAL_EASE,
                    }}
                    className={`relative flex flex-col p-7 sm:p-9 transition-colors duration-200 ${
                      tier.highlight
                        ? 'bg-surface border-t-2 border-t-tally lg:-mt-[1px]'
                        : 'bg-canvas hover:bg-surface/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 mb-8">
                      <span className="text-spec text-ink-muted">{tier.index}</span>
                      {tier.highlight ? (
                        <span className="inline-flex items-center gap-1.5 text-spec text-ink">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-tally"
                            aria-hidden="true"
                          />
                          <span>Most Selected</span>
                        </span>
                      ) : (
                        <Icon
                          className="w-4 h-4 text-ink-muted"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <div className="space-y-2.5 mb-8">
                      <h2 className="font-display text-2xl sm:text-[1.75rem] font-medium tracking-tight text-ink">
                        {tier.name}
                      </h2>
                      <p className="text-sm text-ink-secondary leading-relaxed min-h-[2.75rem]">
                        {tier.target}
                      </p>
                    </div>

                    <div className="pb-7 mb-7 border-b border-ink/10">
                      <span className="block text-spec text-ink-muted mb-1.5">
                        Starting At
                      </span>
                      <span className="font-display text-4xl sm:text-[2.75rem] font-semibold tracking-[-0.03em] text-ink tabular-nums">
                        {tier.price}
                      </span>
                    </div>

                    <ul className="space-y-3.5 mb-10 flex-grow">
                      {tier.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              tier.highlight ? 'text-tally' : 'text-ink-muted'
                            }`}
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span className="text-ink-secondary leading-snug">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={tierHref}
                      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-spec font-medium rounded-control transition-colors duration-200 ease-cinema ${
                        tier.highlight
                          ? 'bg-tally hover:bg-ember text-ink'
                          : 'bg-transparent border border-ink/20 hover:border-ember/70 hover:bg-elevated text-ink'
                      }`}
                    >
                      <span>Inquire Now</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </Link>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* === STRATEGIC ADD-ONS LEDGER === */}
        <section
          aria-label="Strategic enhancements"
          className="py-16 sm:py-20 border-t border-ink/10 stayelli-surface-textured"
        >
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-4 space-y-3">
                <p className="text-spec text-ink-muted">02 — Enhancements</p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-ink">
                  Optional Add-Ons
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-sm">
                  Pair any baseline tier with extra deliverables, source file transfers, or priority turnaround to extend the lifespan of the shoot.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-ink/10 border-y border-ink/10">
                {addOns.map((addon, idx) => (
                  <div
                    key={addon.name}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline transition-colors duration-200 hover:bg-canvas/40 px-2 -mx-2"
                  >
                    <div className="sm:col-span-8 space-y-1.5">
                      <div className="flex items-baseline gap-3">
                        <span className="text-spec text-tally shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-medium tracking-tight text-ink">
                          {addon.name}
                        </h3>
                      </div>
                      <p className="text-sm text-ink-secondary leading-relaxed sm:pl-8">
                        {addon.desc}
                      </p>
                    </div>

                    <div className="sm:col-span-4 sm:text-right pl-8 sm:pl-0">
                      <span className="font-mono text-sm text-ink tabular-nums">
                        {addon.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* === OPERATIONAL TERMS === */}
        <section
          aria-label="Standard operational terms"
          className="py-14 sm:py-16 border-t border-ink/10"
        >
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14">
            <p className="text-spec text-ink-muted mb-8">
              03 — Standard Operational Terms
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
              {TERMS.map((term) => (
                <div key={term.index} className="space-y-2.5 border-t border-ink/10 pt-5">
                  <p className="text-spec text-ink-secondary">
                    <span className="text-tally mr-2">{term.index}</span>
                    {term.label}
                  </p>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {term.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};