import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface SectionNavItem {
  label: string;
  sectionId: string;
  index: string;
}

const SECTION_LINKS: SectionNavItem[] = [
  { label: 'Work', sectionId: 'portfolio', index: '01' },
  { label: 'Capabilities', sectionId: 'capabilities', index: '02' },
  { label: 'About', sectionId: 'about', index: '04' },
];

export const SiteHeader: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isServicesActive =
    location.pathname === '/services' || location.pathname === '/services-ph';

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Handle cross-route hash scrolling (e.g., /services -> /#portfolio)
  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) return;
    const id = location.hash.slice(1);
    const timeoutId = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 60);
    return () => window.clearTimeout(timeoutId);
  }, [location.pathname, location.hash]);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll and support Escape while mobile drawer is open
  useEffect(() => {
    if (!isMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMenuOpen]);

  const handleSectionClick = (sectionId: string) => {
    setIsMenuOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
      return;
    }
    navigate(`/#${sectionId}`);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:px-4 focus:py-2 focus:bg-tally focus:text-ink focus:text-spec focus:rounded-control"
      >
        Skip to content
      </a>

      <header
        className={`fixed top-0 inset-x-0 z-50 h-16 transition-colors duration-300 ease-cinema border-b ${
          isScrolled || isMenuOpen
            ? 'bg-canvas/95 border-ink/10 backdrop-blur-sm'
            : 'bg-canvas/70 border-transparent'
        }`}
      >
        <div className="max-w-editorial mx-auto h-full px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-6">
          {/* Wordmark */}
          <Link
            to="/"
            onClick={() => {
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center gap-2.5 text-ink hover:opacity-90 transition-opacity shrink-0"
            aria-label="Stayelli home"
          >
            <span
              className="w-2 h-2 rounded-full bg-tally shrink-0"
              aria-hidden="true"
            />
            <span className="font-display font-semibold text-base tracking-[0.06em] uppercase">
              Stayelli
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            <button
              type="button"
              onClick={() => handleSectionClick('portfolio')}
              className="text-spec text-ink-secondary hover:text-ink transition-colors duration-200"
            >
              Work
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick('capabilities')}
              className="text-spec text-ink-secondary hover:text-ink transition-colors duration-200"
            >
              Capabilities
            </button>
            {/* Native <a> ensures Vercel Edge middleware.js geofences /services -> /services-ph */}
            <a
              href="/services"
              className={`text-spec transition-colors duration-200 ${
                isServicesActive
                  ? 'text-ink underline decoration-tally decoration-2 underline-offset-8'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              Services
            </a>
            <button
              type="button"
              onClick={() => handleSectionClick('about')}
              className="text-spec text-ink-secondary hover:text-ink transition-colors duration-200"
            >
              About
            </button>
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden md:flex items-center shrink-0">
            {/* Native <a> preserves middleware.js ?region=hk geofencing on /start */}
            <a
              href="/start"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-tally hover:bg-ember text-ink text-spec font-medium rounded-control transition-colors duration-200 ease-cinema"
            >
              Start a Project
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </a>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-ink border border-ink/15 rounded-control hover:border-ink/35 transition-colors"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {isMenuOpen ? (
              <X className="w-4 h-4" strokeWidth={1.75} />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-16 z-40 md:hidden bg-canvas border-t border-ink/10 flex flex-col justify-between px-6 py-10 overflow-y-auto"
          >
            <nav aria-label="Mobile menu" className="flex flex-col divide-y divide-ink/10 border-b border-ink/10">
              {SECTION_LINKS.slice(0, 2).map((item) => (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => handleSectionClick(item.sectionId)}
                  className="py-5 flex items-baseline justify-between text-left group"
                >
                  <span className="font-display text-3xl font-medium tracking-tight text-ink group-hover:text-ember transition-colors">
                    {item.label}
                  </span>
                  <span className="text-spec text-ink-muted">{item.index}</span>
                </button>
              ))}

              <a
                href="/services"
                className="py-5 flex items-baseline justify-between group"
              >
                <span className="font-display text-3xl font-medium tracking-tight text-ink group-hover:text-ember transition-colors">
                  Services
                </span>
                <span className="text-spec text-ink-muted">03</span>
              </a>

              <button
                type="button"
                onClick={() => handleSectionClick('about')}
                className="py-5 flex items-baseline justify-between text-left group"
              >
                <span className="font-display text-3xl font-medium tracking-tight text-ink group-hover:text-ember transition-colors">
                  About
                </span>
                <span className="text-spec text-ink-muted">04</span>
              </button>
            </nav>

            <div className="pt-8 space-y-6">
              <a
                href="/start"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-tally hover:bg-ember text-ink text-spec font-medium rounded-control transition-colors"
              >
                Start a Project
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
              </a>
              <div className="flex flex-col gap-1.5 text-spec text-ink-muted">
                <span>Hong Kong &amp; Manila</span>
                <a
                  href="mailto:stayelli.multimedia@gmail.com"
                  className="text-ink-secondary hover:text-ink transition-colors lowercase tracking-normal font-sans text-sm"
                >
                  stayelli.multimedia@gmail.com
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};