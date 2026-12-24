import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { gsap } from '../utils/gsapSetup';
import type { SiteLanguage } from '../utils/i18n';
import {
  computeSpatialCardTransform,
  computeUniverseParallax,
  formatArsenalNumber,
  getSkillVisualTheme,
  wrapCircularOffset,
} from '../utils/skillArsenalMath';
import { SKILL_CATEGORIES, type SkillItem } from '../utils/skillsData';
import { SkillBrandIcon } from './SkillBrandIcon';

interface SkillUniverse3DProps {
  skills: ReadonlyArray<SkillItem>;
  activeIndex: number;
  lang: SiteLanguage;
  onSelect: (skillId: string) => void;
  onStep: (delta: number) => void;
  hintLabel: string;
  prevAria: string;
  nextAria: string;
}

/**
 * Curved CSS 3D Floating Skill Universe (desktop lg+) + dedicated touch-snap mobile carousel (< lg).
 * Active technology glides smoothly to the foreground while neighbors curve backward with perspective depth.
 */
export const SkillUniverse3D: React.FC<SkillUniverse3DProps> = ({
  skills,
  activeIndex,
  lang,
  onSelect,
  onStep,
  hintLabel,
  prevAria,
  nextAria,
}) => {
  const isFa = lang === 'fa';
  const stageRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<HTMLDivElement | null>(null);
  const mobileRailRef = useRef<HTMLDivElement | null>(null);
  const [compact, setCompact] = useState(false);
  const [sweepKey, setSweepKey] = useState(0);

  const activeSkill = skills[activeIndex] ?? skills[0];
  const activeTheme = activeSkill ? getSkillVisualTheme(activeSkill) : null;

  // Trigger brief specular optical light sweep across the newly focused foreground card
  useEffect(() => {
    setSweepKey((k) => k + 1);
  }, [activeSkill?.id]);

  // Track compact desktop width (1024..1279) so 3D curve spacing stays balanced
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1279px)');
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Natural pointer-responsive parallax via GSAP quickTo (rotateX ±3deg, rotateY ±5deg)
  useEffect(() => {
    const stage = stageRef.current;
    const rig = rigRef.current;
    if (!stage || !rig) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rxTo = gsap.quickTo(rig, 'rotationX', { duration: 0.45, ease: 'power3.out' });
    const ryTo = gsap.quickTo(rig, 'rotationY', { duration: 0.45, ease: 'power3.out' });
    const xTo = gsap.quickTo(rig, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(rig, 'y', { duration: 0.45, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      const { rotateX, rotateY, shiftX, shiftY } = computeUniverseParallax(normX, normY);
      rxTo(rotateX);
      ryTo(rotateY);
      xTo(shiftX);
      yTo(shiftY);
      stage.style.setProperty('--u-mx', `${((e.clientX - rect.left) / rect.width * 100).toFixed(1)}%`);
      stage.style.setProperty('--u-my', `${((e.clientY - rect.top) / rect.height * 100).toFixed(1)}%`);
    };

    const onLeave = () => {
      rxTo(0);
      ryTo(0);
      xTo(0);
      yTo(0);
    };

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);
    return () => {
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // Scroll active mobile card neatly into center of the snap rail (including on resize / reveal)
  const hasCenteredMobileRef = useRef(false);
  useEffect(() => {
    const rail = mobileRailRef.current;
    if (!rail || !activeSkill) return;

    const centerActiveCard = (behavior: ScrollBehavior) => {
      if (rail.clientWidth === 0) return;
      const card = rail.querySelector<HTMLElement>(`[data-mobile-skill-id="${activeSkill.id}"]`);
      if (!card) return;
      const targetLeft = card.offsetLeft - (rail.clientWidth - card.clientWidth) / 2;
      rail.scrollTo({ left: Math.max(0, targetLeft), behavior });
      hasCenteredMobileRef.current = true;
    };

    centerActiveCard(hasCenteredMobileRef.current ? 'smooth' : 'auto');

    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      centerActiveCard('auto');
    });
    ro.observe(rail);
    return () => ro.disconnect();
  }, [activeSkill?.id, skills.length]);

  // Keyboard arrow navigation when focused inside the universe
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onStep(isFa ? -1 : 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onStep(isFa ? 1 : -1);
    }
  };

  return (
    <div className="flex w-full flex-col justify-between gap-4">
      {/* DESKTOP (lg+): TRUE CSS 3D CURVED SPATIAL UNIVERSE */}
      <div
        ref={stageRef}
        dir="ltr"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        data-testid="skills-universe-3d"
        aria-label={isFa ? 'مجموعه سه‌بعدی مهارت‌ها' : '3D Skill Universe'}
        className="arsenal-universe-stage relative hidden h-[492px] w-full flex-col items-center justify-between overflow-clip rounded-[24px] py-4 outline-none focus-visible:ring-1 focus-visible:ring-[#00D9FF]/45 lg:flex xl:h-[522px]"
      >
        {/* Subtle horizontal light sweep used during cinematic entrance */}
        <span
          aria-hidden="true"
          className="arsenal-entrance-sweep pointer-events-none absolute inset-y-0 left-0 z-[60] w-[34%]"
        />

        {/* Deep soft elliptical studio floor shadow beneath floating card collection */}
        <div
          aria-hidden="true"
          className="arsenal-floor-shadow pointer-events-none absolute bottom-[34px] left-1/2 z-[1] h-[68px] w-[76%] -translate-x-1/2 rounded-full"
        />

        {/* Thin elliptical cyan/crimson light trail beneath the floating cards */}
        <div
          aria-hidden="true"
          className="arsenal-floor-ring pointer-events-none absolute bottom-[44px] left-1/2 z-[2] h-[94px] w-[82%] rounded-full"
          style={
            {
              '--ring-rgb': activeTheme?.rgb ?? '0, 217, 255',
            } as React.CSSProperties
          }
        />

        {/* Soft blurred CSS floor reflection directly beneath the active card */}
        <div
          aria-hidden="true"
          className="arsenal-floor-reflection pointer-events-none absolute bottom-[26px] left-1/2 z-[3] h-[54px] w-[260px] -translate-x-1/2 rounded-full xl:w-[290px]"
          style={
            {
              '--ring-rgb': activeTheme?.rgb ?? '0, 217, 255',
            } as React.CSSProperties
          }
        />

        {/* Pointer-responsive 3D rig (flat stacking context so z-index strictly controls layering & clicks) */}
        <div
          ref={rigRef}
          dir="ltr"
          className="arsenal-3d-rig relative z-10 flex flex-1 w-full items-center justify-center"
        >
          {skills.map((skill, idx) => {
            const offset = wrapCircularOffset(idx, activeIndex, skills.length);
            const t = computeSpatialCardTransform(offset, compact);
            const isActive = offset === 0;
            const theme = getSkillVisualTheme(skill);
            const catLabel =
              SKILL_CATEGORIES.find((c) => c.id === skill.category)?.label[lang] ?? '';

            const absOff = Math.abs(offset);
            const rimRgb = theme.tone === 'crimson' ? '0, 217, 255' : '255, 49, 85';
            const cardEdgeRgb =
              absOff === 1 && theme.tone === 'cyan' ? '255, 49, 85' : theme.rgb;
            const cardEdgePrimary = cardEdgeRgb === '255, 49, 85' ? '#FF3155' : theme.primary;
            const cardEdgeSecondary = cardEdgeRgb === '255, 49, 85' ? '#9E112A' : theme.secondary;

            return (
              <button
                key={skill.id}
                type="button"
                aria-pressed={isActive}
                aria-hidden={!t.visible}
                tabIndex={t.visible ? 0 : -1}
                data-testid={`skill-card-${skill.id}`}
                data-offset={offset}
                onClick={() => onSelect(skill.id)}
                className={`arsenal-card-3d group absolute inset-0 m-auto flex h-[354px] w-[254px] flex-col justify-between overflow-hidden rounded-[22px] p-5 text-start outline-none focus-visible:ring-1 focus-visible:ring-[#00D9FF] xl:h-[382px] xl:w-[276px] ${
                  isActive ? 'arsenal-card-3d-active arsenal-card-float' : 'cursor-pointer'
                }`}
                style={
                  {
                    '--card-rgb': cardEdgeRgb,
                    '--card-rim-rgb': rimRgb,
                    '--card-accent': cardEdgePrimary,
                    zIndex: t.zIndex,
                    opacity: t.visible ? t.opacity : 0,
                    pointerEvents: t.visible ? 'auto' : 'none',
                    filter: isActive
                      ? 'none'
                      : absOff === 1
                        ? 'brightness(0.92)'
                        : absOff === 2
                          ? 'brightness(0.76) blur(0.35px)'
                          : `brightness(0.56) blur(${Math.max(0.85, t.blurPx)}px)`,
                    transform: `perspective(1400px) translate3d(${t.x}px, ${t.y - 6}px, 0px) rotateY(${t.rotateY}deg) scale(${t.scale})`,
                  } as React.CSSProperties
                }
                dir={isFa ? 'rtl' : 'ltr'}
              >
                {/* Specular reflection sweep triggered on focus change */}
                {isActive && (
                  <span
                    key={sweepKey}
                    aria-hidden="true"
                    className="arsenal-card-sweep pointer-events-none absolute inset-0 z-20"
                  />
                )}

                {/* Top directional edge highlight */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 top-0 h-[1.5px]"
                  style={{
                    background: `linear-gradient(90deg, transparent 0%, rgba(${cardEdgeRgb}, ${isActive ? 0.95 : 0.52}) 42%, rgba(${rimRgb}, ${isActive ? 0.72 : 0.2}) 76%, transparent 100%)`,
                  }}
                />

                {/* Top Row: Index / Total + Category */}
                <div className="relative z-10 flex w-full items-center justify-between gap-2">
                  <span
                    dir="ltr"
                    className="text-[11.5px] font-semibold tabular-nums"
                    style={{
                      color: isActive ? '#F8FAFC' : 'rgba(248,250,252,0.68)',
                      fontFamily: 'var(--font-mono-cyber)',
                    }}
                  >
                    {formatArsenalNumber(skill.code, isFa)}
                    <span className="text-white/42"> / {formatArsenalNumber(skills.length, isFa)}</span>
                  </span>
                  <span
                    className="truncate text-[10px] font-medium tracking-[0.04em]"
                    style={{
                      color: isActive ? cardEdgePrimary : 'rgba(203,213,225,0.68)',
                      fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                    }}
                  >
                    {catLabel}
                  </span>
                </div>

                {/* Centerpiece: Large Brand Icon Socket + Bold Title + Subtitle */}
                <div className="relative z-10 my-auto flex flex-col items-center pt-2 text-center">
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 xl:h-[74px] xl:w-[74px]"
                    style={{
                      background: `radial-gradient(circle at 30% 25%, rgba(${cardEdgeRgb}, ${isActive ? 0.34 : 0.2}) 0%, rgba(10, 16, 28, 0.88) 76%)`,
                      borderColor: `rgba(${cardEdgeRgb}, ${isActive ? 0.72 : 0.38})`,
                      boxShadow: isActive
                        ? `0 14px 34px -10px rgba(${cardEdgeRgb}, 0.52), inset 0 1px 0 rgba(255,255,255,0.28)`
                        : 'inset 0 1px 0 rgba(255,255,255,0.14)',
                    }}
                  >
                    <SkillBrandIcon
                      skillId={skill.id}
                      color={isActive ? '#F8FAFC' : cardEdgePrimary}
                      className="h-8 w-8 xl:h-9 xl:w-9"
                    />
                  </div>
                  <h4
                    className="mt-4 text-[22px] font-extrabold leading-tight tracking-tight text-[#F8FAFC] xl:text-[25px]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {skill.name}
                  </h4>
                  <p
                    className="mt-2 line-clamp-2 max-w-[215px] text-[12px] leading-relaxed text-[#CBD5E1]/90 xl:text-[12.5px]"
                    style={{ fontFamily: 'var(--font-sans-cyber)' }}
                  >
                    {skill.subtitle[lang]}
                  </p>
                </div>

                {/* Bottom: Crisp Percentage + Minimal Luminous Progress Bar with Glowing Tip Orb */}
                <div className="relative z-10 flex flex-col gap-2 border-t border-white/[0.09] pt-3">
                  <div className="flex items-center justify-between text-[11.5px]">
                    <span className="text-[#CBD5E1]/80">
                      {formatArsenalNumber(skill.years, isFa)} {isFa ? 'سال' : 'yrs'}
                    </span>
                    <span
                      dir="ltr"
                      className="text-[14px] font-bold tabular-nums text-[#F8FAFC]"
                      style={{ fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)' }}
                    >
                      {formatArsenalNumber(skill.level, isFa)}%
                    </span>
                  </div>
                  <div className="relative h-[4px] w-full rounded-full bg-white/[0.11]">
                    <div
                      className="relative h-full rounded-full"
                      style={{
                        width: `${skill.level}%`,
                        background: `linear-gradient(90deg, ${cardEdgeSecondary} 0%, ${cardEdgePrimary} 88%, #FFFFFF 100%)`,
                      }}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className={`arsenal-progress-orb absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white ${
                            isFa ? '-left-1' : '-right-1'
                          }`}
                          style={{ color: cardEdgePrimary }}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Desktop Minimal Spatial Controls */}
        <div
          dir={isFa ? 'rtl' : 'ltr'}
          className="relative z-30 mt-3 flex w-full items-center justify-between px-6 pb-2"
        >
          <span
            className="text-[11.5px] text-[#94A3B8]/80"
            style={{ fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)' }}
          >
            {hintLabel}
          </span>

          <div dir="ltr" className="flex items-center gap-2">
            <button
              type="button"
              data-testid="skills-prev-btn"
              onClick={() => onStep(-1)}
              aria-label={prevAria}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.03] text-white/75 transition-all duration-200 hover:-translate-x-0.5 hover:border-[#00D9FF]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} />
            </button>
            <button
              type="button"
              data-testid="skills-next-btn"
              onClick={() => onStep(1)}
              aria-label={nextAria}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.03] text-white/75 transition-all duration-200 hover:translate-x-0.5 hover:border-[#00D9FF]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET (< lg): DEDICATED SWIPEABLE SNAP CAROUSEL */}
      <div className="flex flex-col gap-3 lg:hidden">
        <div
          ref={mobileRailRef}
          dir="ltr"
          data-testid="skills-mobile-rail"
          className="no-scrollbar flex w-full snap-x snap-mandatory gap-3.5 overflow-x-auto px-[12%] py-3"
        >
          {skills.map((skill, idx) => {
            const isActive = idx === activeIndex;
            const theme = getSkillVisualTheme(skill);
            return (
              <button
                key={`mob-${skill.id}`}
                type="button"
                data-mobile-skill-id={skill.id}
                aria-pressed={isActive}
                onClick={() => onSelect(skill.id)}
                dir={isFa ? 'rtl' : 'ltr'}
                className="arsenal-mobile-card flex w-[76vw] max-w-[280px] shrink-0 snap-center flex-col justify-between rounded-[18px] p-5 text-start transition-all duration-300"
                style={
                  {
                    '--card-rgb': theme.rgb,
                    opacity: isActive ? 1 : 0.56,
                    transform: isActive ? 'scale(1)' : 'scale(0.93)',
                    borderColor: isActive
                      ? `rgba(${theme.rgb}, 0.54)`
                      : 'rgba(255,255,255,0.08)',
                  } as React.CSSProperties
                }
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
                      style={{
                        background: `radial-gradient(circle at 30% 25%, rgba(${theme.rgb}, 0.26) 0%, rgba(8,13,20,0.92) 76%)`,
                        borderColor: `rgba(${theme.rgb}, 0.44)`,
                      }}
                    >
                      <SkillBrandIcon skillId={skill.id} color={theme.primary} className="h-5.5 w-5.5" />
                    </div>
                    <div className="min-w-0">
                      <h4
                        className="truncate text-[17.5px] font-bold leading-tight text-[#F8FAFC]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {skill.name}
                      </h4>
                      <span
                        className="mt-0.5 block truncate text-[10.5px] font-medium"
                        style={{
                          color: isActive ? theme.primary : '#94A3B8',
                          fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                        }}
                      >
                        {SKILL_CATEGORIES.find((c) => c.id === skill.category)?.label[lang] ?? ''}
                      </span>
                    </div>
                  </div>
                  <span
                    dir="ltr"
                    className="shrink-0 text-[11px] font-semibold tabular-nums text-[#94A3B8]"
                    style={{ fontFamily: 'var(--font-mono-cyber)' }}
                  >
                    {formatArsenalNumber(skill.code, isFa)}
                  </span>
                </div>

                <p
                  className="mt-3.5 line-clamp-2 text-[12px] leading-relaxed text-[#CBD5E1]/90"
                  style={{ fontFamily: 'var(--font-sans-cyber)' }}
                >
                  {skill.subtitle[lang]}
                </p>

                <div className="mt-4 flex items-center gap-2.5">
                  <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${skill.level}%`, background: theme.primary }}
                    />
                  </div>
                  <span
                    dir="ltr"
                    className="text-[11px] font-semibold tabular-nums text-[#F8FAFC]"
                    style={{ fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)' }}
                  >
                    {formatArsenalNumber(skill.level, isFa)}%
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile Accessible Prev / Next Controls */}
        <div dir="ltr" className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label={prevAria}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-white/80"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span
            dir="ltr"
            className="text-[12px] tabular-nums text-[#94A3B8]"
            style={{ fontFamily: 'var(--font-mono-cyber)' }}
          >
            {formatArsenalNumber(
              `${String(activeIndex + 1).padStart(2, '0')} / ${String(skills.length).padStart(2, '0')}`,
              isFa
            )}
          </span>
          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label={nextAria}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-white/80"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
