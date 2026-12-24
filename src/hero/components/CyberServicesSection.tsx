import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { gsap } from '../utils/gsapSetup';
import type { SiteLanguage } from '../utils/i18n';
import {
  SECTIONS_COPY,
  SERVICES_ITEMS,
  type ServiceItem,
} from '../utils/portfolioSectionsData';
import {
  computeCtaArrowPull,
  computeLivingGlassPointer,
  LIVING_GLASS_REST,
} from '../utils/livingGlassMath';
import { ServiceGlassStage } from './ServiceGlassStage';

interface CyberServicesSectionProps {
  lang: SiteLanguage;
  onNavigate: (selector: string) => void;
}

const getAccentRgb = (id: ServiceItem['id']): { primary: string; secondary: string } => {
  if (id === 'backend') {
    return { primary: '255, 42, 75', secondary: '158, 17, 42' };
  }
  if (id === 'network') {
    return { primary: '0, 229, 255', secondary: '255, 42, 75' };
  }
  if (id === 'uiux') {
    return { primary: '0, 229, 255', secondary: '255, 42, 75' };
  }
  return { primary: '0, 229, 255', secondary: '0, 119, 255' };
};

/**
 * Interactive smoked-glass Bento card with rAF-throttled pointer-reactive lighting,
 * subtle ±3deg tilt, dynamic edge highlight, and independent 3D artwork parallax.
 */
interface LivingServiceCardProps {
  service: ServiceItem;
  lang: SiteLanguage;
  isWide: boolean;
  canHover: boolean;
}

const LivingServiceCard: React.FC<LivingServiceCardProps> = ({
  service,
  lang,
  isWide,
  canHover,
}) => {
  const isFa = lang === 'fa';
  const cardRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const { primary, secondary } = getAccentRgb(service.id);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const applyVars = (state: typeof LIVING_GLASS_REST, active: boolean) => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--lg-mx', `${state.xPct}%`);
    el.style.setProperty('--lg-my', `${state.yPct}%`);
    el.style.setProperty('--lg-rx', `${state.rx}deg`);
    el.style.setProperty('--lg-ry', `${state.ry}deg`);
    el.style.setProperty('--lg-px', `${state.parallaxX}px`);
    el.style.setProperty('--lg-py', `${state.parallaxY}px`);
    el.style.setProperty('--lg-active', active ? '1' : '0');
    el.setAttribute('data-pointer-active', active ? 'true' : 'false');
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canHover || e.pointerType === 'touch') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const next = computeLivingGlassPointer(localX, localY, rect.width, rect.height, 2.8, 9);
      applyVars(next, true);
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    applyVars(LIVING_GLASS_REST, false);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (canHover || e.pointerType !== 'touch') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = computeLivingGlassPointer(
      e.clientX - rect.left,
      e.clientY - rect.top,
      rect.width,
      rect.height,
      0,
      0
    );
    applyVars(next, true);
    window.setTimeout(() => applyVars(LIVING_GLASS_REST, false), 520);
  };

  // Asymmetric Bento span rules for desktop 12-col grid
  const spanClass =
    service.id === 'frontend' || service.id === 'network'
      ? 'lg:col-span-7'
      : 'lg:col-span-5';

  return (
    <article
      ref={cardRef}
      data-testid={`service-card-${service.id}`}
      data-pointer-active="false"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      style={
        {
          '--lg-accent-rgb': primary,
          '--lg-accent-2-rgb': secondary,
        } as React.CSSProperties
      }
      className={`living-glass-card cyber-service-card group flex flex-col justify-between overflow-hidden rounded-[22px] p-6 sm:p-7 lg:p-8 ${spanClass}`}
    >
      {/* Pointer-reactive internal radial specular reflection */}
      <div
        aria-hidden="true"
        className="living-glass-specular pointer-events-none absolute inset-0 z-[2]"
      />

      {/* Thin top-edge glass refraction line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 z-[3] h-px opacity-55"
        style={{
          background: `linear-gradient(90deg, transparent 0%, rgba(${primary}, 0.52) 50%, transparent 100%)`,
        }}
      />

      {/* Traveling diagonal highlight sweep fired during Glass Formation entrance */}
      <div
        aria-hidden="true"
        className="living-glass-entrance-sheen pointer-events-none absolute inset-y-0 left-0 z-[15] w-[55%]"
      />

      {/* Card Body: Horizontal wide composition on lg 7-col cards, vertical showcase on 5-col cards */}
      <div
        className={`relative z-10 flex h-full flex-col justify-between gap-6 ${
          isWide ? 'xl:flex-row xl:items-center xl:gap-8' : ''
        }`}
      >
        {/* Text & Unboxed Stack Metadata */}
        <div
          className={`flex flex-col justify-between ${
            isWide ? 'xl:w-[46%] xl:shrink-0' : ''
          }`}
        >
          <div className="cyber-service-text">
            <div className="mb-4 flex items-baseline justify-between gap-3">
              <span
                dir="ltr"
                className="text-[13px] font-semibold tabular-nums"
                style={{
                  color: service.accent,
                  fontFamily: 'var(--font-mono-cyber)',
                }}
              >
                {service.index}.
              </span>
              <span
                dir="ltr"
                className="truncate text-[11.5px] text-white/46"
                style={{ fontFamily: 'var(--font-mono-cyber)' }}
              >
                {service.deliverables.slice(0, 2).join(' · ')}
              </span>
            </div>

            <h3
              className="text-[22px] font-bold leading-tight tracking-[-0.015em] text-white sm:text-[26px]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {service.title[lang]}
            </h3>

            <p
              className="mt-3 max-w-[46ch] text-[14.5px] leading-relaxed text-white/70 sm:text-[15px]"
              style={{ fontFamily: 'var(--font-sans-cyber)', textWrap: 'pretty' }}
            >
              {service.summary[lang]}
            </p>
          </div>

          <div
            dir="ltr"
            className={`cyber-service-tags mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-white/[0.08] pt-4 text-[12px] tracking-[0.01em] text-white/52 ${
              isFa ? 'justify-end' : 'justify-start'
            }`}
            style={{ fontFamily: 'var(--font-mono-cyber)' }}
          >
            {service.deliverables.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-2 whitespace-nowrap">
                <span>{item}</span>
                {idx < service.deliverables.length - 1 && (
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Transparent 3D Glass Illustration Stage */}
        <div
          className={`cyber-service-art relative flex items-center justify-center ${
            isWide
              ? 'mx-auto w-full max-w-[420px] xl:mx-0 xl:w-[54%] xl:max-w-none'
              : 'mx-auto w-full max-w-[360px] pt-1'
          }`}
        >
          <ServiceGlassStage service={service} lang={lang} />
        </div>
      </div>
    </article>
  );
};

/**
 * Living Glass Architecture — Cinematic Services Section (#services).
 * Preserves all 4 service categories, bilingual EN/FA copy, and #contact CTA,
 * showcasing the 4 supplied transparent 3D glass illustrations in an asymmetric
 * Bento Grid with Glass Formation GSAP entrance and pointer-reactive lighting.
 */
export const CyberServicesSection: React.FC<CyberServicesSectionProps> = ({
  lang,
  onNavigate,
}) => {
  const isFa = lang === 'fa';
  const copy = SECTIONS_COPY[lang].services;
  const sectionRef = useRef<HTMLElement | null>(null);
  const ctaArrowRef = useRef<HTMLSpanElement | null>(null);
  const [inView, setInView] = useState(true);
  const [canHover, setCanHover] = useState(false);

  // Enable pointer-reactive parallax/tilt only on fine-pointer hover devices (disabled on mobile/touch)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  // Pause ambient breathing and SVG overlay animations when #services is outside the viewport
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Signature "Glass Formation" GSAP entrance choreography (~1.45s total)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 84%',
          once: true,
        },
      });

      // 1. Heading lines revealed via vertical clipping masks
      tl.fromTo(
        '.svc-mask-line',
        { clipPath: 'inset(0 0 100% 0)', y: 16, opacity: 0.2 },
        {
          clipPath: 'inset(0 0 0% 0)',
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'clipPath',
        }
      )
        // 2. Supporting description & liquid-glass CTA
        .fromTo(
          '.svc-intro-fade',
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
            ease: 'power2.out',
          },
          '-=0.36'
        )
        // 3. Card surfaces assembling via expanding mask
        .fromTo(
          '.cyber-service-card',
          { clipPath: 'inset(4% 0% 4% 0% round 22px)', y: 20, opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 22px)',
            y: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'clipPath',
          },
          '-=0.34'
        )
        // 4. 3D transparent glass illustrations emerging cleanly with depth & scale
        .fromTo(
          '.cyber-service-art',
          { y: 14, scale: 0.94, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.62,
            stagger: 0.07,
            ease: 'power3.out',
          },
          '-=0.58'
        )
        // 5. Card copy & technology tags settling tightly in sync with the card frame
        .fromTo(
          '.cyber-service-text',
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.46,
            stagger: 0.06,
            ease: 'power2.out',
          },
          '-=0.62'
        )
        .fromTo(
          '.cyber-service-tags',
          { y: 6, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.38,
            stagger: 0.05,
            ease: 'power2.out',
          },
          '-=0.46'
        )
        // Traveling diagonal highlight sheen sweep across card surfaces
        .fromTo(
          '.living-glass-entrance-sheen',
          { xPercent: -130, opacity: 0 },
          {
            xPercent: 340,
            opacity: 0.72,
            duration: 0.72,
            stagger: 0.09,
            ease: 'power2.inOut',
            onComplete: () => {
              gsap.set('.living-glass-entrance-sheen', { opacity: 0 });
            },
          },
          '-=0.65'
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCtaMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (!canHover || !ctaArrowRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pull = computeCtaArrowPull(
      e.clientX - rect.left,
      e.clientY - rect.top,
      rect.width,
      rect.height,
      3.5
    );
    ctaArrowRef.current.style.transform = `translate3d(${pull.x}px, ${pull.y}px, 0)`;
  };

  const handleCtaLeave = () => {
    if (ctaArrowRef.current) {
      ctaArrowRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      dir={isFa ? 'rtl' : 'ltr'}
      data-in-view={inView ? 'true' : 'false'}
      aria-label={copy.eyebrow}
      className="relative w-full scroll-mt-24 overflow-hidden bg-[#030305] px-5 pb-20 pt-24 text-white sm:px-8 sm:pb-24 sm:pt-28 lg:px-12 lg:pb-28 lg:pt-32"
    >
      {/* Background architectural grid & subtle film grain */}
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute inset-0 z-[1] opacity-60"
      />
      <div
        aria-hidden="true"
        className="living-svc-grain pointer-events-none absolute inset-0 z-[2]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent"
      />

      {/* Ambient atmospheric lighting: soft cyan on right, controlled crimson on left */}
      <div
        aria-hidden="true"
        className="living-svc-ambient-cyan pointer-events-none absolute -right-24 top-[14%] z-[2] h-[440px] w-[440px] rounded-full blur-[150px]"
        style={{
          background: 'radial-gradient(circle, rgba(0, 229, 255, 0.42) 0%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="living-svc-ambient-crimson pointer-events-none absolute -left-24 bottom-[10%] z-[2] h-[460px] w-[460px] rounded-full blur-[155px]"
        style={{
          background: 'radial-gradient(circle, rgba(255, 42, 75, 0.36) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1620px]">
        {/* Section Heading & Liquid-Glass CTA */}
        <div
          className={`mb-10 flex flex-col gap-5 lg:mb-14 lg:flex-row lg:items-end lg:justify-between ${
            isFa ? 'text-right' : 'text-left'
          }`}
        >
          <div className="max-w-2xl">
            <div className="svc-mask-line overflow-hidden">
              <p
                className="text-[12px] font-medium tracking-[0.14em] text-[#00E5FF]"
                style={{
                  fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                }}
              >
                {copy.eyebrow}
              </p>
            </div>
            <div className="svc-mask-line overflow-hidden">
              <h2
                data-testid="services-heading"
                className="mt-2.5 text-[30px] font-extrabold leading-[1.14] tracking-[-0.02em] text-white sm:text-[42px]"
                style={{
                  fontFamily: 'var(--font-display)',
                  textWrap: 'balance',
                }}
              >
                {copy.titlePrefix}
                <span className="bg-gradient-to-r from-[#00E5FF] via-[#4CC9F0] to-[#FF2A4B] bg-clip-text text-transparent">
                  {copy.titleHighlight}
                </span>
              </h2>
            </div>
            <p
              className="svc-intro-fade mt-3 text-[15px] leading-relaxed text-white/68 sm:text-[16px]"
              style={{ fontFamily: 'var(--font-sans-cyber)' }}
            >
              {copy.subtitle}
            </p>
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#contact');
            }}
            onPointerMove={handleCtaMove}
            onPointerLeave={handleCtaLeave}
            className="svc-intro-fade living-glass-cta w-fit shrink-0 whitespace-nowrap text-[13.5px] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF]"
            style={{ fontFamily: 'var(--font-sans-cyber)' }}
          >
            <span
              aria-hidden="true"
              className="living-cta-sheen pointer-events-none absolute inset-y-0 left-0 w-[50%] -translate-x-[160%] skew-x-[-22deg] bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />
            <span className="relative z-10">{copy.discussLabel}</span>
            <span
              ref={ctaArrowRef}
              className="relative z-10 inline-flex transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              {isFa ? (
                <ArrowUpLeft className="h-4 w-4 text-[#00E5FF]" strokeWidth={2.2} aria-hidden="true" />
              ) : (
                <ArrowUpRight className="h-4 w-4 text-[#00E5FF]" strokeWidth={2.2} aria-hidden="true" />
              )}
            </span>
          </a>
        </div>

        {/* Asymmetric Living Glass Bento Grid (Desktop 7/5 & 5/7, Tablet 2x2, Mobile 1-col) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {SERVICES_ITEMS.map((service) => (
            <LivingServiceCard
              key={service.id}
              service={service}
              lang={lang}
              isWide={service.id === 'frontend' || service.id === 'network'}
              canHover={canHover}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
