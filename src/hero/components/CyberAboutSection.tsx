import React, { useEffect, useRef, useState } from 'react';
import { gsap } from '../utils/gsapSetup';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { formatSystemClock } from '../utils/cyberEffects';
import { ABOUT_GRID_COORDINATES } from '../utils/codeSkyline';
import { SITE_COPY, type SiteLanguage } from '../utils/i18n';
import { formatAnimatedStat } from '../utils/portfolioData';
import { AboutCodeCharacter } from './AboutCodeCharacter';
import { LiquidGlassCtaButton } from './LiquidGlassCtaButton';
import { OurStoryModal } from './OurStoryModal';

interface CyberAboutSectionProps {
  lang: SiteLanguage;
  sectionRef?: React.RefObject<HTMLElement | null>;
}

const STAT_INDEX_LABELS: Record<SiteLanguage, readonly string[]> = {
  en: ['01', '02', '03'],
  fa: ['۰۱', '۰۲', '۰۳'],
};

const STAT_RHYTHM_OFFSETS = ['sm:translate-y-0', 'sm:translate-y-2', 'sm:-translate-y-1'] as const;

/**
 * Bidirectional 16:9 dark cyber-minimalist "About Me" section (#about-us).
 * - English (`en`): Editorial typography, count-up telemetry ribbon & obsidian metadata bar on LEFT;
 *   character + React code skyline on RIGHT (`side="right"`).
 * - Persian (`fa`): Editorial typography & RTL profile on RIGHT; character + code skyline on LEFT.
 * Connects seamlessly into #home via the atmospheric fog horizon bridge with rising ScrollTrigger reveal.
 */
export const CyberAboutSection: React.FC<CyberAboutSectionProps> = ({
  lang,
  sectionRef,
}) => {
  const internalRef = useRef<HTMLElement | null>(null);
  const rootRef = sectionRef || internalRef;

  const revealStageRef = useRef<HTMLDivElement | null>(null);
  const contentColRef = useRef<HTMLDivElement | null>(null);

  const [sysTime, setSysTime] = useState<string>(() => formatSystemClock(new Date()));
  const [storyOpen, setStoryOpen] = useState(false);
  const [statProgress, setStatProgress] = useState<number>(0);

  const copy = SITE_COPY[lang].aboutCyber;
  const isFa = lang === 'fa';
  const characterSide: 'left' | 'right' = isFa ? 'left' : 'right';

  useEffect(() => {
    const updateClock = () => setSysTime(formatSystemClock(new Date()));
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Scroll-triggered upward rise, silky lateral fog reveal, count-up metrics & layered parallax
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let hasTriggered = false;
    let observer: IntersectionObserver | undefined;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        setStatProgress(1);
        return;
      }

      const triggerEntrance = () => {
        if (hasTriggered) return;
        hasTriggered = true;

        const countProxy = { progress: 0 };
        gsap.to(countProxy, {
          progress: 1,
          duration: 1.25,
          delay: 0.14,
          ease: 'power3.out',
          onUpdate: () => setStatProgress(countProxy.progress),
          onComplete: () => setStatProgress(1),
        });
      };

      // Rising entrance from below across the mist horizon
      if (revealStageRef.current) {
        gsap.fromTo(
          revealStageRef.current,
          { y: 54, opacity: 0.14 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: root,
              start: 'top 86%',
              once: true,
              onEnter: triggerEntrance,
            },
          }
        );
      }

      // Subtle multi-depth vertical parallax on character + code tower + smoke wisps
      gsap.fromTo(
        '.about-parallax-character',
        { y: 28 },
        {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.about-parallax-code',
        { y: 44 },
        {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry && entry.isIntersecting) {
            triggerEntrance();
            observer?.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(root);
    }, root);

    return () => {
      observer?.disconnect();
      ctx.revert();
    };
  }, [rootRef]);

  const scrollToSection = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExploreClick = (
    event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>
  ) => {
    event.preventDefault();
    scrollToSection('#portfolio');
  };

  return (
    <section
      ref={rootRef}
      id="about-us"
      dir="ltr"
      aria-label={copy.tag}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#030305] pb-20 pt-24 text-white sm:pt-28 md:pb-0 lg:h-screen lg:min-h-[760px] lg:pt-20"
    >
      {/* Layer 0: Architectural 64px Grid + Soft Vignette + Smooth Top Fade + Data Coordinates */}
      <div
        aria-hidden="true"
        className="cyber-grid cyber-about-grid-mask pointer-events-none absolute inset-0 z-[1]"
      />
      <div
        aria-hidden="true"
        className="cyber-vignette pointer-events-none absolute inset-0 z-[2]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[4] h-32 bg-gradient-to-b from-[#030305] via-[#030305]/65 to-transparent"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3]">
        {ABOUT_GRID_COORDINATES.map((marker) => (
          <span
            key={marker.id}
            className={`absolute text-[10px] tracking-[0.22em] text-white/22 ${marker.positionClass}`}
            style={{ fontFamily: 'var(--font-mono-cyber)' }}
          >
            {marker.label}
          </span>
        ))}
      </div>

      {/* Layer 1 (Desktop): Bidirectional Coordinate-Locked Character & Code Skyline */}
      <div className="pointer-events-none hidden lg:block lg:absolute lg:inset-0 lg:z-[12]">
        <AboutCodeCharacter side={characterSide} />
      </div>

      {/* Directional ambient glow behind the text side */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-[20%] z-[13] h-[440px] w-[440px] rounded-full opacity-35 blur-[130px] transition-all duration-700 ${
          isFa ? 'right-[-6%]' : 'left-[-6%]'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(255, 42, 75, 0.16) 0%, rgba(0, 163, 255, 0.12) 55%, rgba(3, 3, 5, 0) 78%)',
        }}
      />

      {/* Layer 3: Rising Bidirectional Split Content Stage */}
      <div
        ref={revealStageRef}
        className="relative z-30 flex min-h-0 w-full flex-1 flex-col lg:flex-row lg:items-center"
      >
        {/* Mobile/Tablet Layered Character Stage */}
        <div className="relative h-[340px] w-full shrink-0 overflow-hidden sm:h-[420px] lg:hidden">
          <AboutCodeCharacter side={characterSide} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#030305] to-transparent"
          />
        </div>

        {/* Bidirectional Editorial Column: LEFT in EN, RIGHT in FA */}
        <div
          ref={contentColRef}
          dir={isFa ? 'rtl' : 'ltr'}
          className={`relative z-30 flex w-full flex-col justify-center px-7 pb-6 pt-4 transition-all duration-500 sm:px-12 lg:w-[54%] lg:py-4 lg:ps-16 lg:pe-10 xl:ps-24 xl:pe-12 2xl:ps-28 ${
            isFa ? 'lg:ml-[46%] lg:mr-0' : 'lg:ml-0 lg:mr-[46%]'
          }`}
        >
          <div className="w-full max-w-[660px]">
            {/* Eyebrow Tag */}
            <p
              className="flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.2em] text-[#00E5FF] sm:text-[12.5px]"
              style={{
                fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
              }}
            >
              <span aria-hidden="true" className="inline-block h-px w-5 bg-[#00E5FF]/80" />
              <span>{copy.tag}</span>
            </p>

            {/* Headline */}
            <h2
              className="mt-3 flex flex-col text-[32px] font-extrabold leading-[1.06] tracking-[-0.02em] text-white [text-shadow:0_6px_28px_rgba(3,3,5,0.88)] sm:text-[42px] xl:text-[50px]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span>{copy.titleLine1}</span>
              <span className="mt-1">
                {copy.titleLine2Prefix}{' '}
                <span className="text-[#00E5FF] [text-shadow:0_0_28px_rgba(0,229,255,0.55)]">
                  {copy.titleHighlight}
                </span>
              </span>
            </h2>

            {/* Refined Portfolio Bio */}
            <p
              className="mt-4 max-w-[60ch] text-[14.5px] font-normal leading-[1.68] text-white/84 [text-shadow:0_2px_14px_rgba(3,3,5,0.9)] sm:text-[15.5px] xl:text-[16.5px]"
              style={{ fontFamily: 'var(--font-sans-cyber)' }}
            >
              {copy.bio}
            </p>

            {/* Bespoke Sculptural Telemetry Ribbon (Scroll-Triggered Count-Up Counters) */}
            <div
              data-testid="about-stats-ribbon"
              className="mt-6 grid grid-cols-3 items-end gap-2 sm:gap-5"
            >
              {copy.stats.map((stat, idx) => {
                const animatedValue = formatAnimatedStat(statProgress, stat.value);
                const indexCode = STAT_INDEX_LABELS[lang][idx] ?? `0${idx + 1}`;
                const accentGradient =
                  idx === 0
                    ? 'from-[#00E5FF] via-[#38BDF8] to-transparent'
                    : idx === 1
                    ? 'from-[#FFFFFF] via-[#00E5FF] to-transparent'
                    : 'from-[#FF2A4B] via-[#38BDF8] to-transparent';

                return (
                  <div
                    key={stat.label}
                    className={`group relative py-1 transition-transform duration-500 ${
                      STAT_RHYTHM_OFFSETS[idx] || ''
                    } ${
                      idx > 0
                        ? isFa
                          ? 'border-r border-white/[0.12] pr-3 sm:pr-5'
                          : 'border-l border-white/[0.12] pl-3 sm:pl-5'
                        : ''
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className="text-[10px] tracking-[0.2em] text-white/38"
                        style={{
                          fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                        }}
                      >
                        //{indexCode}
                      </span>
                    </div>

                    <p
                      className="mt-1.5 text-[28px] font-extrabold leading-none tracking-[-0.03em] tabular-nums text-white sm:text-[36px] xl:text-[40px]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      <span className="bg-gradient-to-br from-white via-[#E0F7FF] to-[#00E5FF] bg-clip-text text-transparent drop-shadow-[0_0_22px_rgba(0,229,255,0.28)]">
                        {animatedValue}
                      </span>
                    </p>

                    <div
                      aria-hidden="true"
                      className={`mt-2.5 h-[2px] w-10 rounded-full bg-gradient-to-r ${accentGradient} opacity-80 transition-all duration-300 group-hover:w-14 group-hover:opacity-100`}
                    />

                    <p
                      className="mt-2 text-[11px] font-medium leading-snug text-white/75 sm:text-[12.5px]"
                      style={{ fontFamily: 'var(--font-sans-cyber)' }}
                    >
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Redesigned Obsidian Glass Profile & Contact Telemetry Strip */}
            <div
              data-testid="about-meta-strip"
              className="cyber-obsidian-card relative mt-6 grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl px-4 py-3.5 sm:grid-cols-4 sm:gap-x-0 sm:px-5"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-[#00E5FF]/55 via-white/20 to-[#FF2A4B]/55"
              />
              {copy.details.map((item, idx) => (
                <div
                  key={item.label}
                  className={`min-w-0 ${
                    idx > 0
                      ? isFa
                        ? 'sm:border-r sm:border-white/10 sm:pr-4'
                        : 'sm:border-l sm:border-white/10 sm:pl-4'
                      : isFa
                      ? 'sm:pl-3'
                      : 'sm:pr-3'
                  }`}
                >
                  <p
                    className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#00E5FF]/85"
                    style={{
                      fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                    }}
                  >
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      dir="ltr"
                      className={`mt-1 block truncate text-[12.5px] font-medium text-white/92 transition-colors hover:text-[#00E5FF] ${
                        isFa ? 'text-right' : 'text-left'
                      }`}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-1 truncate text-[12.5px] font-medium text-white/92">
                      {item.value}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <LiquidGlassCtaButton
                label={copy.storyCta}
                ariaLabel={copy.storyCtaAria}
                dir={isFa ? 'rtl' : 'ltr'}
                onClick={() => setStoryOpen(true)}
                entranceTriggerRef={rootRef}
              />

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-[13px] font-medium text-white/85 backdrop-blur-md transition-colors hover:border-[#00E5FF]/45 hover:bg-white/[0.08] hover:text-white"
                style={{ fontFamily: 'var(--font-sans-cyber)' }}
              >
                <span>{copy.contactCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#00E5FF]" strokeWidth={2.2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle bottom scrim to keep HUD text crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[26] h-20 bg-gradient-to-t from-[#030305]/88 via-[#030305]/35 to-transparent"
      />

      {/* Layer 4: Bottom HUD Footer */}
      <footer
        className="relative z-30 flex w-full shrink-0 flex-col items-center gap-2 px-5 pb-4 pt-1 sm:px-8 sm:pb-5 lg:grid lg:grid-cols-3 lg:items-end lg:px-12 lg:pb-5"
        style={{ fontFamily: 'var(--font-mono-cyber)' }}
      >
        <p className="text-center text-[11px] font-medium tracking-[0.18em] text-white/90 [text-shadow:0_1px_14px_rgba(3,3,5,0.95)] lg:justify-self-start lg:text-left">
          {copy.hudLeft}
        </p>

        <a
          href="#portfolio"
          onClick={handleExploreClick}
          className="group flex items-center gap-2 text-white/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF] lg:justify-self-center"
          aria-label={copy.hudScroll}
        >
          <span className="text-[11px] font-medium tracking-[0.18em] text-white/90 [text-shadow:0_1px_14px_rgba(3,3,5,0.95)] group-hover:text-white">
            {copy.hudScroll}
          </span>
          <ArrowDown
            className="cyber-scroll-arrow h-3.5 w-3.5 text-[#00E5FF]"
            strokeWidth={2.2}
            aria-hidden="true"
          />
        </a>

        <p className="text-center text-[11px] font-medium tracking-[0.16em] text-white/90 tabular-nums [text-shadow:0_1px_14px_rgba(3,3,5,0.95)] lg:justify-self-end lg:text-right">
          SYS_TIME: <span className="text-white">{sysTime}</span> // {copy.hudLatency}
        </p>
      </footer>

      {/* Interactive Story Dialog */}
      <OurStoryModal
        isOpen={storyOpen}
        lang={lang}
        onClose={() => setStoryOpen(false)}
        onNavigateSection={scrollToSection}
      />
    </section>
  );
};
