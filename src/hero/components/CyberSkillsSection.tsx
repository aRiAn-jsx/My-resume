import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { gsap, ScrollTrigger } from '../utils/gsapSetup';
import { formatSystemClock } from '../utils/cyberEffects';
import { SITE_COPY, type SiteLanguage } from '../utils/i18n';
import {
  filterSkillsByCategory,
  getSkillCategoryCount,
  SKILL_CATEGORIES,
  SKILLS_ITEMS,
  type SkillCategory,
  type SkillItem,
} from '../utils/skillsData';
import { formatArsenalNumber } from '../utils/skillArsenalMath';
import { SkillDetailPanel } from './SkillDetailPanel';
import { SkillUniverse3D } from './SkillUniverse3D';

interface CyberSkillsSectionProps {
  lang: SiteLanguage;
}

/**
 * THE SKILL ARSENAL (#skills) — Interactive 3D Floating Card Experience.
 * Left (~58%): curved CSS 3D floating card universe with pointer parallax.
 * Right (~42%): smoked optical glass Skill Intelligence Panel with bespoke vector visuals.
 * Preserves all 14 real skills, categories, percentages, experience years, and Persian RTL copy.
 */
export const CyberSkillsSection: React.FC<CyberSkillsSectionProps> = ({ lang }) => {
  const isFa = lang === 'fa';
  const baseCopy = SITE_COPY[lang].skillsCyber;

  const sectionRef = useRef<HTMLElement | null>(null);
  const entranceRef = useRef<HTMLDivElement | null>(null);
  const filterStripRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Map<SkillCategory, HTMLButtonElement>>(new Map());
  const underlineRef = useRef<HTMLSpanElement | null>(null);

  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(SKILLS_ITEMS[0].id);
  const [sysTime, setSysTime] = useState<string>(() => formatSystemClock(new Date()));

  const visibleSkills = useMemo(
    () => filterSkillsByCategory(SKILLS_ITEMS, activeCategory),
    [activeCategory]
  );

  const activeIndex = useMemo(() => {
    const idx = visibleSkills.findIndex((item) => item.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [selectedId, visibleSkills]);

  const selectedSkill: SkillItem = visibleSkills[activeIndex] ?? SKILLS_ITEMS[0];

  useEffect(() => {
    const interval = window.setInterval(() => setSysTime(formatSystemClock(new Date())), 15000);
    return () => window.clearInterval(interval);
  }, []);

  // Measure and animate sliding luminous underline beneath the active category filter
  const updateUnderline = useCallback(() => {
    const strip = filterStripRef.current;
    const activeTab = tabRefs.current.get(activeCategory);
    const bar = underlineRef.current;
    if (!strip || !activeTab || !bar) return;

    const left = activeTab.offsetLeft;
    bar.style.width = `${activeTab.offsetWidth}px`;
    bar.style.transform = `translateX(${left}px)`;
  }, [activeCategory]);

  useEffect(() => {
    updateUnderline();
    const raf = window.requestAnimationFrame(updateUnderline);
    window.addEventListener('resize', updateUnderline);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', updateUnderline);
    };
  }, [updateUnderline, lang]);

  // Coordinated GSAP ScrollTrigger cinematic entrance (Phases 1–4, plays once)
  useEffect(() => {
    const section = sectionRef.current;
    const entrance = entranceRef.current;
    if (!section || !entrance) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      section.dataset.arsenalReady = 'true';
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
        onComplete: () => {
          section.dataset.arsenalReady = 'true';
        },
      });

      // Phase 1: Atmospheric light & grid wake
      tl.fromTo(
        '.arsenal-ambient-glow',
        { opacity: 0.25 },
        { opacity: 1, duration: 0.65, ease: 'power2.out' },
        0
      );

      // Header reveal
      tl.fromTo(
        '.arsenal-header-reveal',
        { y: 14, opacity: 0.35 },
        { y: 0, opacity: 1, duration: 0.48, stagger: 0.06, ease: 'power3.out' },
        0.04
      );

      // Phase 2: Narrow cyan light sweep across the 3D universe
      tl.fromTo(
        '.arsenal-entrance-sweep',
        { xPercent: -140, opacity: 0 },
        {
          xPercent: 420,
          opacity: 0.78,
          duration: 0.85,
          ease: 'power2.inOut',
        },
        0.12
      );
      tl.to('.arsenal-entrance-sweep', { opacity: 0, duration: 0.2 }, 0.82);

      // Phase 3: Curved 3D universe rises cleanly into view
      tl.fromTo(
        '.arsenal-universe-stage',
        { scale: 0.96, opacity: 0.38 },
        { scale: 1, opacity: 1, duration: 0.62, ease: 'power3.out' },
        0.1
      );

      // Phase 4: Right-side smoked optical glass detail panel settles in
      tl.fromTo(
        '.arsenal-detail-panel',
        { y: 16, opacity: 0.35 },
        { y: 0, opacity: 1, duration: 0.56, ease: 'power3.out', clearProps: 'transform' },
        0.2
      );

      window.requestAnimationFrame(() => ScrollTrigger.refresh());
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCategoryChange = (nextCategory: SkillCategory) => {
    setActiveCategory(nextCategory);
    const filtered = filterSkillsByCategory(SKILLS_ITEMS, nextCategory);
    if (!filtered.some((item) => item.id === selectedId) && filtered[0]) {
      setSelectedId(filtered[0].id);
    }
  };

  const handleStep = (delta: number) => {
    if (!visibleSkills.length) return;
    const nextIdx = (activeIndex + delta + visibleSkills.length) % visibleSkills.length;
    setSelectedId(visibleSkills[nextIdx].id);
  };

  const scrollToNext = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const nextEl = document.querySelector('#services') || document.querySelector('#resume');
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      dir={isFa ? 'rtl' : 'ltr'}
      data-arsenal-ready="false"
      aria-label={isFa ? 'زرادخانه فنی و مهارت‌ها' : 'Technical Arsenal & Skills'}
      className="relative flex w-full scroll-mt-20 flex-col justify-between overflow-hidden bg-[#030508] px-5 pb-32 pt-20 text-[#F8FAFC] sm:px-8 sm:pt-22 lg:min-h-[820px] lg:px-12 lg:pb-8 lg:pt-24"
    >
      {/* Atmospheric Background Environment */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 32% 56%, #080D14 0%, #030508 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute inset-0 z-[2] opacity-55"
      />
      {/* Gentle vignette & top transition blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            'radial-gradient(ellipse 84% 78% at 50% 50%, transparent 45%, rgba(3, 5, 8, 0.85) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[4] h-24 bg-gradient-to-b from-[#030305] to-transparent"
      />

      {/* Restrained Directional Cyan (lower-left) & Crimson (upper-left) Reflections */}
      <div
        aria-hidden="true"
        className="arsenal-ambient-glow pointer-events-none absolute -left-24 bottom-8 z-[4] h-[380px] w-[420px] rounded-full opacity-40 blur-[140px]"
        style={{
          background: 'radial-gradient(circle, rgba(0, 217, 255, 0.34) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="arsenal-ambient-glow pointer-events-none absolute left-8 top-10 z-[4] h-[280px] w-[340px] rounded-full opacity-28 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, rgba(255, 49, 85, 0.32) 0%, transparent 72%)',
        }}
      />

      {/* Restrained Cinematic Background Light Ribbons (pure SVG, zero heavy blur) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 260"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-8 z-[5] h-[220px] w-full opacity-75"
      >
        <defs>
          <linearGradient id="arsenalWaveRed" x1="0" y1="180" x2="720" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF3155" stopOpacity="0.72" />
            <stop offset="62%" stopColor="#FF3155" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FF3155" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="arsenalWaveCyan" x1="1440" y1="150" x2="620" y2="130" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.72" />
            <stop offset="62%" stopColor="#00D9FF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#00D9FF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M-20 112 C 180 220, 360 72, 680 226" stroke="url(#arsenalWaveRed)" strokeWidth="2.6" />
        <path d="M-20 140 C 210 242, 410 100, 740 236" stroke="url(#arsenalWaveRed)" strokeOpacity="0.48" strokeWidth="1.4" />
        <path d="M1460 98 C 1220 218, 980 78, 620 226" stroke="url(#arsenalWaveCyan)" strokeWidth="2.6" />
        <path d="M1460 126 C 1200 240, 940 110, 580 236" stroke="url(#arsenalWaveCyan)" strokeOpacity="0.48" strokeWidth="1.4" />
      </svg>

      {/* Main Content Container */}
      <div
        ref={entranceRef}
        className="relative z-20 mx-auto flex w-full max-w-[1560px] flex-1 flex-col justify-center gap-6 lg:gap-7"
      >
        {/* Top Area: Eyebrow, Heading, Description & Minimal Underline Category Filters */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className={isFa ? 'text-right' : 'text-left'}>
            <p
              data-testid="skills-eyebrow"
              className="arsenal-header-reveal text-[11.5px] font-medium tracking-[0.2em] text-[#00D9FF] uppercase sm:text-[12px]"
              style={{
                fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
              }}
            >
              {isFa
                ? '۱۴ تکنولوژی · یک ذهن خلاق'
                : '14 TECHNOLOGIES · ONE CREATIVE MIND'}
            </p>
            <h2
              data-testid="skills-heading"
              className="arsenal-header-reveal mt-2.5 text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#F8FAFC] sm:text-[42px] xl:text-[48px]"
              style={{
                fontFamily: 'var(--font-display)',
                textWrap: 'balance',
              }}
            >
              {isFa ? (
                <>
                  زرادخانه فنی و{' '}
                  <span className="bg-gradient-to-r from-[#00D9FF] via-[#F8FAFC] to-[#FF3155] bg-clip-text text-transparent">
                    مهارت‌ها
                  </span>
                </>
              ) : (
                <>
                  The Skill{' '}
                  <span className="bg-gradient-to-r from-[#00D9FF] via-[#F8FAFC] to-[#FF3155] bg-clip-text text-transparent">
                    Arsenal
                  </span>
                </>
              )}
            </h2>
            <p
              className="arsenal-header-reveal mt-3 max-w-[600px] text-[14px] leading-relaxed text-[#94A3B8] sm:text-[15px]"
              style={{ fontFamily: 'var(--font-sans-cyber)' }}
            >
              {baseCopy.subtitle}
            </p>
          </div>

          {/* Refined Smoked-Glass Category Filter Strip */}
          <div
            ref={filterStripRef}
            role="tablist"
            aria-label={isFa ? 'دسته‌بندی مهارت‌ها' : 'Skill categories'}
            className="arsenal-header-reveal no-scrollbar relative flex shrink-0 items-center gap-2 overflow-x-auto pb-2 pe-1 sm:gap-2.5"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory;
              const count = getSkillCategoryCount(SKILLS_ITEMS, category.id);
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    if (el) tabRefs.current.set(category.id, el);
                    else tabRefs.current.delete(category.id);
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-testid={`skills-tab-${category.id}`}
                  onClick={() => handleCategoryChange(category.id)}
                  style={{
                    fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                  }}
                  className={`relative flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-[11.5px] font-medium transition-all duration-250 focus-visible:outline-none sm:px-4 sm:text-[12px] ${
                    isActive
                      ? 'arsenal-tab-active text-[#F8FAFC]'
                      : 'border-white/[0.1] bg-[#0B121D]/70 text-[#CBD5E1]/80 hover:border-white/[0.24] hover:text-white'
                  }`}
                >
                  <span>{category.label[lang]}</span>
                  <span
                    className={`text-[10.5px] tabular-nums ${
                      isActive ? 'text-[#00D9FF]' : 'text-white/40'
                    }`}
                  >
                    {formatArsenalNumber(count, isFa)}
                  </span>
                </button>
              );
            })}
            <span
              ref={underlineRef}
              aria-hidden="true"
              className="arsenal-filter-underline pointer-events-none absolute bottom-0 left-0 h-[2px] rounded-full opacity-85"
            />
          </div>
        </div>

        {/* Desktop Split: LEFT (~58%) 3D Skill Universe | RIGHT (~42%) Skill Intelligence Panel */}
        <div
          dir="ltr"
          className="grid w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-7"
        >
          <div className="min-w-0 lg:col-span-7">
            <SkillUniverse3D
              skills={visibleSkills}
              activeIndex={activeIndex}
              lang={lang}
              onSelect={setSelectedId}
              onStep={handleStep}
              hintLabel={
                isFa
                  ? 'برای کاوش کلیک کنید یا از کلیدهای جهت‌نما استفاده کنید'
                  : 'Click a card or use arrow keys to explore'
              }
              prevAria={isFa ? 'مهارت قبلی' : 'Previous skill'}
              nextAria={isFa ? 'مهارت بعدی' : 'Next skill'}
            />
          </div>

          <div className="min-w-0 lg:col-span-5">
            <SkillDetailPanel
              skill={selectedSkill}
              skillIndex={activeIndex}
              totalCount={visibleSkills.length}
              lang={lang}
              labels={{
                proficiencyLabel: baseCopy.proficiencyLabel,
                capabilitiesLabel: baseCopy.capabilitiesLabel,
                yearsSuffix: baseCopy.yearsSuffix,
                selectedBadge: isFa ? 'تکنولوژی منتخب' : 'Selected Stack',
              }}
            />
          </div>
        </div>
      </div>

      {/* Matching Bottom HUD Footer */}
      <footer
        className="relative z-20 mx-auto mt-6 flex w-full max-w-[1560px] shrink-0 flex-col items-center gap-2 border-t border-white/[0.06] pt-4 lg:grid lg:grid-cols-3 lg:items-center"
        style={{ fontFamily: 'var(--font-mono-cyber)' }}
      >
        <p className="text-center text-[10.5px] font-medium tracking-[0.16em] text-white/48 lg:justify-self-start lg:text-left">
          {baseCopy.hudLeft}
        </p>

        <a
          href="#services"
          onClick={scrollToNext}
          aria-label={baseCopy.hudScroll}
          className="group flex flex-col items-center gap-1 text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 lg:justify-self-center"
        >
          <ArrowDown
            className="cyber-scroll-arrow h-3.5 w-3.5 text-[#00D9FF]"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span
            className="text-[10.5px] font-medium tracking-[0.18em]"
            style={{
              fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
            }}
          >
            {baseCopy.hudScroll}
          </span>
        </a>

        <p className="text-center text-[10.5px] font-medium tracking-[0.16em] text-white/48 tabular-nums lg:justify-self-end lg:text-right">
          SYS_TIME: <span className="text-white">{sysTime}</span> // {baseCopy.hudLatency}
        </p>
      </footer>
    </section>
  );
};
