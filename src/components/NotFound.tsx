import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { SiteHeader } from './layout/SiteHeader';
import { SiteFooter } from './layout/SiteFooter';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export const NotFound: React.FC = () => {
  useDocumentMeta({
    title: '404 — No Signal | Stayelli',
    description:
      'The requested page or asset is offline, moved, or unavailable on this route.',
    robots: 'noindex, nofollow',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-dvh bg-canvas text-ink relative flex flex-col">
      <SiteHeader />

      <main
        id="main-content"
        className="flex-1 flex items-center pt-28 pb-16 stayelli-tungsten-wash"
      >
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14 w-full">
          <div className="max-w-2xl bg-surface border border-ink/15 rounded-frame p-8 sm:p-12 viewfinder-frame space-y-6">
            <div className="flex items-center justify-between gap-4 text-spec text-ink-muted">
              <span className="inline-flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-tally"
                  aria-hidden="true"
                />
                <span>Error · 404</span>
              </span>
              <span>TC 00:00:00:00</span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl font-semibold tracking-[-0.04em] leading-none text-ink">
              No Signal.
            </h1>

            <p className="text-base text-ink-secondary leading-relaxed max-w-lg">
              The page or asset you requested is offline, moved, or unavailable on this route.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-5 py-3 bg-tally hover:bg-ember text-ink text-spec font-medium rounded-control transition-colors duration-200"
              >
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Return Home</span>
              </Link>

              <a
                href="/services"
                className="inline-flex items-center gap-1.5 px-5 py-3 border border-ink/20 hover:border-ink/40 hover:bg-elevated text-ink text-spec font-medium rounded-control transition-colors duration-200"
              >
                <span>View Services</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
};