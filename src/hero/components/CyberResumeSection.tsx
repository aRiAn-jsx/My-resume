import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import type { SiteLanguage } from '../utils/i18n';
import {
  SECTIONS_COPY,
  TESTIMONIAL_ITEMS,
} from '../utils/portfolioSectionsData';
import { CareerPathTimeline } from './CareerPathTimeline';

interface CyberResumeSectionProps {
  lang: SiteLanguage;
  onNavigate: (selector: string) => void;
}

/**
 * Redesigned Resume section (#resume) featuring "THE PATH" — a cinematic
 * winding white career timeline ending in dual red/blue bottom lighting and silhouette,
 * followed by attributable Client Testimonials.
 */
export const CyberResumeSection: React.FC<CyberResumeSectionProps> = ({
  lang,
  onNavigate,
}) => {
  const isFa = lang === 'fa';
  const copy = SECTIONS_COPY[lang].resume;
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const stepTestimonial = (delta: number) => {
    setActiveTestimonial(
      (prev) => (prev + delta + TESTIMONIAL_ITEMS.length) % TESTIMONIAL_ITEMS.length
    );
  };

  return (
    <section
      id="resume"
      dir={isFa ? 'rtl' : 'ltr'}
      aria-label={copy.eyebrow}
      className="relative w-full scroll-mt-24 overflow-hidden bg-[#050608] px-5 pb-20 pt-24 text-white sm:px-8 sm:pb-24 sm:pt-28 lg:px-12 lg:pb-28 lg:pt-32"
    >
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute inset-0 z-[1] opacity-45"
      />
      {/* Seamless atmospheric top blend from #030305 into #050608 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-28 bg-gradient-to-b from-[#030305] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p
            className="text-[12px] font-medium tracking-[0.14em] text-[#00D9FF]"
            style={{
              fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
            }}
          >
            {copy.eyebrow}
          </p>
          <h2
            data-testid="resume-heading"
            className="mt-2.5 text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:text-[42px]"
            style={{
              fontFamily: 'var(--font-display)',
              textWrap: 'balance',
            }}
          >
            {copy.titlePrefix}
            <span className="bg-gradient-to-r from-[#00D9FF] via-[#F5F7FA] to-[#FF3155] bg-clip-text text-transparent">
              {copy.titleHighlight}
            </span>
          </h2>
          <p
            className="mt-3 text-[15px] leading-relaxed text-white/68 sm:text-[16px]"
            style={{ fontFamily: 'var(--font-sans-cyber)' }}
          >
            {copy.subtitle}
          </p>
        </div>

        {/* Unboxed Cinematic Winding Career Timeline ("THE PATH") */}
        <CareerPathTimeline lang={lang} />

        {/* Testimonials Sub-Section */}
        <div id="testimonials" className="mt-20 border-t border-white/[0.08] pt-16 lg:mt-24 lg:pt-20">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p
                className="text-[12px] font-medium tracking-[0.14em] text-[#FF6B81]"
                style={{
                  fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                }}
              >
                {copy.testimonialsEyebrow}
              </p>
              <h3
                className="mt-2 text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-[34px]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {copy.testimonialsTitlePrefix}
                <span className="text-[#00E5FF]">{copy.testimonialsTitleHighlight}</span>
              </h3>
            </div>

            <div dir="ltr" className="flex items-center gap-2">
              <button
                type="button"
                data-testid="testimonial-prev-btn"
                onClick={() => stepTestimonial(-1)}
                aria-label={copy.prevAria}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.04] text-white/80 transition-colors duration-200 hover:border-white/[0.3] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={2} />
              </button>
              <button
                type="button"
                data-testid="testimonial-next-btn"
                onClick={() => stepTestimonial(1)}
                aria-label={copy.nextAria}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.04] text-white/80 transition-colors duration-200 hover:border-white/[0.3] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            {TESTIMONIAL_ITEMS.map((item, idx) => {
              const isHighlighted = idx === activeTestimonial;
              return (
                <figure
                  key={item.id}
                  data-testid={`testimonial-card-${item.id}`}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-6 transition-all duration-200 sm:p-8 ${
                    isHighlighted
                      ? 'border-white/[0.22] bg-[#0B101B]'
                      : 'border-white/[0.08] bg-[#080B12]/70 opacity-85 hover:opacity-100'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[14px] font-bold tracking-wider text-white"
                          style={{
                            background: `linear-gradient(135deg, ${item.accent}44 0%, rgba(12, 16, 26, 0.96) 100%)`,
                            border: `1px solid ${item.accent}66`,
                            fontFamily: 'var(--font-mono-cyber)',
                          }}
                          aria-hidden="true"
                        >
                          {item.initials}
                        </div>
                        <div>
                          <figcaption
                            className="text-[16px] font-semibold text-white"
                            style={{ fontFamily: 'var(--font-sans-cyber)' }}
                          >
                            {item.name[lang]}
                          </figcaption>
                          <p
                            className="text-[12.5px] text-white/58"
                            style={{ fontFamily: 'var(--font-sans-cyber)' }}
                          >
                            {item.role[lang]} · {item.company[lang]}
                          </p>
                        </div>
                      </div>

                      <div
                        className="flex items-center gap-0.5 text-amber-400"
                        aria-label={copy.ratingAria}
                      >
                        {Array.from({ length: item.rating }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="h-3.5 w-3.5 fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>

                    <blockquote
                      className="mt-6 text-[15px] leading-[1.7] text-white/82 sm:text-[16px]"
                      style={{ fontFamily: 'var(--font-sans-cyber)' }}
                    >
                      “{item.quote[lang]}”
                    </blockquote>
                  </div>

                  <div className="mt-6 border-t border-white/[0.08] pt-4">
                    <a
                      href={item.projectHref}
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        onNavigate(item.projectHref);
                      }}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#00E5FF] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF]"
                      style={{ fontFamily: 'var(--font-sans-cyber)' }}
                    >
                      <span>{item.projectLabel[lang]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </a>
                  </div>
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
