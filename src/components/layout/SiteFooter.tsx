import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { MagneticWrap, MaskReveal } from '../motion/CinemaPrimitives';

const EMAIL = 'stayelli.multimedia@gmail.com';

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/bystayelli/' },
  { label: 'TikTok', href: 'https://tiktok.com/@stayelli' },
  { label: 'X / Twitter', href: 'https://twitter.com/stayelli' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/stanley-john-paul-latonero-126486240/',
  },
];

export const SiteFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number | null>(null);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer className="relative bg-canvas border-t border-ink/10 mt-20">
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-14 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-14 border-b border-ink/10">
          {/* Left: Direct Conversion & Contact */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-spec text-ink-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-live" aria-hidden="true" />
              <span>Booking Open · Hong Kong &amp; Manila</span>
            </div>

            <MaskReveal>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] leading-[1.06] text-ink max-w-xl">
                Have a shoot, edit, or grade I can help bring into focus?
              </h2>
            </MaskReveal>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor="COPY"
                className="group inline-flex items-center gap-3 px-4 py-3 bg-surface hover:bg-elevated border border-ink/15 hover:border-ember/60 rounded-control transition-colors duration-200"
                aria-label="Copy email address"
              >
                <span className="font-mono text-xs sm:text-sm text-ink break-all">
                  {EMAIL}
                </span>
                <span className="inline-flex items-center gap-1.5 text-spec text-ink-muted group-hover:text-ink shrink-0">
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-live" strokeWidth={2} />
                      <span className="text-live">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span className="hidden sm:inline">Copy</span>
                    </>
                  )}
                </span>
              </button>

              <MagneticWrap>
                <a
                  href="/start"
                  className="inline-flex items-center gap-1.5 px-5 py-3 bg-tally hover:bg-ember text-ink text-spec font-medium rounded-control transition-colors duration-200"
                >
                  Project Brief
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </a>
              </MagneticWrap>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm font-mono text-ink-secondary tabular-nums">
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

          {/* Right: End-Credits Index */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-8 lg:justify-self-end lg:min-w-[300px]">
            <div>
              <p className="text-spec text-ink-muted mb-4">Index</p>
              <ul className="space-y-3 text-sm text-ink-secondary">
                <li>
                  <a href="/#portfolio" className="hover:text-ink transition-colors">
                    Selected Work
                  </a>
                </li>
                <li>
                  <a href="/#capabilities" className="hover:text-ink transition-colors">
                    Capabilities
                  </a>
                </li>
                <li>
                  <a href="/services" className="hover:text-ink transition-colors">
                    Services &amp; Rates
                  </a>
                </li>
                <li>
                  <a href="/start" className="hover:text-ink transition-colors">
                    Start a Project
                  </a>
                </li>
                <li>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 hover:text-ink transition-colors"
                  >
                    <span>Resume / CV</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-ink-muted group-hover:text-ember group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                      strokeWidth={1.75}
                    />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-spec text-ink-muted mb-4">Channels</p>
              <ul className="space-y-3 text-sm text-ink-secondary">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 hover:text-ink transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 text-ink-muted group-hover:text-ember group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                        strokeWidth={1.75}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-spec text-ink-muted">
          <p>© {currentYear} Stayelli · Stanley Latonero</p>
          <p>Video Production &amp; Post-Production · Remote Worldwide</p>
        </div>
      </div>
    </footer>
  );
};