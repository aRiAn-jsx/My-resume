import React, { useEffect, useRef, useState } from 'react';
import { gsap } from '../utils/gsapSetup';
import type { SiteLanguage } from '../utils/i18n';
import {
  formatArsenalNumber,
  getSkillVisualTheme,
} from '../utils/skillArsenalMath';
import { SKILL_CATEGORIES, type SkillItem } from '../utils/skillsData';
import { SkillBrandIcon } from './SkillBrandIcon';
import { SkillVisual } from './SkillVisual';

interface SkillDetailPanelProps {
  skill: SkillItem;
  skillIndex: number;
  totalCount: number;
  lang: SiteLanguage;
  labels: {
    proficiencyLabel: string;
    capabilitiesLabel: string;
    yearsSuffix: string;
    selectedBadge: string;
  };
}

/**
 * Right-side Skill Intelligence Panel rendered in smoked optical glass.
 * Interpolates proficiency numerically on every skill change and keeps layout rock-stable.
 */
export const SkillDetailPanel: React.FC<SkillDetailPanelProps> = ({
  skill,
  skillIndex,
  totalCount,
  lang,
  labels,
}) => {
  const isFa = lang === 'fa';
  const theme = getSkillVisualTheme(skill);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const prevLevelRef = useRef<number>(skill.level);
  const [displayLevel, setDisplayLevel] = useState<number>(skill.level);

  const categoryLabel =
    SKILL_CATEGORIES.find((c) => c.id === skill.category)?.label[lang] ?? '';

  const paddedIndex = String(skillIndex + 1).padStart(2, '0');
  const paddedTotal = String(totalCount).padStart(2, '0');

  // Masked staggered content update when selected technology changes
  useEffect(() => {
    const container = contentRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.arsenal-detail-step',
        { y: 8, opacity: 0.62 },
        {
          y: 0,
          opacity: 1,
          duration: 0.28,
          stagger: 0.03,
          ease: 'power2.out',
          overwrite: 'auto',
          clearProps: 'transform,opacity',
        }
      );
    }, container);

    return () => ctx.revert();
  }, [skill.id]);

  // Smooth numerical interpolation for proficiency percentage
  useEffect(() => {
    const fromVal = prevLevelRef.current;
    const toVal = skill.level;
    prevLevelRef.current = toVal;

    if (fromVal === toVal || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayLevel(toVal);
      return;
    }

    const start = performance.now();
    const duration = 520;
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayLevel(Math.round(fromVal + (toVal - fromVal) * eased));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [skill.level]);

  return (
    <aside
      dir={isFa ? 'rtl' : 'ltr'}
      data-testid="skills-spotlight"
      aria-live="polite"
      className="arsenal-detail-panel relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[24px] p-6 sm:p-7"
      style={
        {
          '--arsenal-rgb': theme.rgb,
          '--arsenal-accent': theme.primary,
          borderColor: `rgba(${theme.rgb}, 0.34)`,
        } as React.CSSProperties
      }
    >
      {/* Subtle directional edge & corner illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-48 w-72 -translate-x-1/2 rounded-full opacity-35 blur-[82px] transition-colors duration-500"
        style={{ background: theme.primary }}
      />
      <div
        aria-hidden="true"
        className="arsenal-panel-border-glow pointer-events-none absolute inset-0 rounded-[24px]"
      />

      <div ref={contentRef} className="relative z-10 flex flex-1 flex-col justify-between gap-5">
        <div className="flex flex-col gap-5">
          {/* Top Meta Header: Category Glass Pill + Index */}
          <div className="arsenal-detail-step flex items-center justify-between gap-3">
            <span
              className="inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium tracking-[0.06em]"
              style={{
                color: theme.primary,
                borderColor: `rgba(${theme.rgb}, 0.42)`,
                background: `rgba(${theme.rgb}, 0.1)`,
                fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
              }}
            >
              {categoryLabel}
            </span>
            <span
              dir="ltr"
              className="text-[12px] font-semibold tabular-nums text-[#CBD5E1]"
              style={{ fontFamily: 'var(--font-mono-cyber)' }}
            >
              {formatArsenalNumber(`${paddedIndex} / ${paddedTotal}`, isFa)}
            </span>
          </div>

          {/* Exhibit Showcase Header: Icon + Name + Subtitle paired beside Bespoke Animated SVG on wide screens */}
          <div className="arsenal-detail-step flex flex-col items-stretch justify-between gap-4 xl:flex-row xl:items-center">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-3.5">
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border transition-colors duration-300"
                  style={{
                    background: `radial-gradient(circle at 30% 25%, rgba(${theme.rgb}, 0.3) 0%, rgba(10, 16, 28, 0.9) 76%)`,
                    borderColor: `rgba(${theme.rgb}, 0.6)`,
                    boxShadow: `0 12px 30px -10px ${theme.glow}, inset 0 1px 0 rgba(255,255,255,0.24)`,
                  }}
                >
                  <SkillBrandIcon skillId={skill.id} color="#F8FAFC" className="h-7 w-7" />
                </div>
                <div className="min-w-0">
                  <h3
                    data-testid="skills-spotlight-name"
                    className="truncate text-[23px] font-extrabold tracking-tight text-[#F8FAFC] sm:text-[26px]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {skill.name}
                  </h3>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#94A3B8]">
                    <span
                      className="whitespace-nowrap font-medium tabular-nums"
                      style={{ fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)' }}
                    >
                      {formatArsenalNumber(skill.years, isFa)} {labels.yearsSuffix}
                    </span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span className="truncate text-white/55">{labels.selectedBadge}</span>
                  </div>
                </div>
              </div>
              <p
                className="mt-3 text-[12.5px] leading-snug text-[#CBD5E1]/85"
                style={{ fontFamily: 'var(--font-sans-cyber)' }}
              >
                {skill.subtitle[lang]}
              </p>
            </div>

            <div className="self-center xl:self-auto">
              <SkillVisual skillId={skill.id} theme={theme} compact />
            </div>
          </div>

          {/* Proficiency Bar + Glowing Tip Orb + Interpolated Percentage */}
          <div className="arsenal-detail-step border-t border-white/[0.08] pt-4">
            <div className="flex items-end justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <span
                  className="text-[11px] font-medium text-[#94A3B8]"
                  style={{ fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)' }}
                >
                  {labels.proficiencyLabel}
                </span>
                <span
                  dir="ltr"
                  data-testid="skills-spotlight-level"
                  className="text-[28px] font-extrabold leading-none tabular-nums text-[#F8FAFC]"
                  style={{ fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)' }}
                >
                  {formatArsenalNumber(displayLevel, isFa)}%
                </span>
              </div>

              <div className="relative mb-2 h-[7px] flex-1 rounded-full bg-white/[0.09]">
                <div
                  className="relative h-full rounded-full transition-[width,background] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    width: `${skill.level}%`,
                    background: `linear-gradient(90deg, ${theme.secondary} 0%, ${theme.primary} 82%, #F8FAFC 125%)`,
                    boxShadow: `0 0 18px ${theme.glow}`,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className={`arsenal-progress-orb absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-white ${
                      isFa ? '-left-1.5' : '-right-1.5'
                    }`}
                    style={{ color: theme.primary }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Verbatim Skill Description */}
          <p
            className="arsenal-detail-step border-t border-white/[0.08] pt-4 text-[14px] leading-[1.8] text-[#E2E8F0]/90 sm:text-[14.5px]"
            style={{
              fontFamily: 'var(--font-sans-cyber)',
              textWrap: 'pretty',
            }}
          >
            {skill.detail[lang].replace(/\s+([A-Za-z0-9+.]+\.?)$/g, '\u00A0$1').replace(/([A-Za-z]+)\s+(\d+\.?)/g, '$1\u00A0$2')}
          </p>
        </div>

        {/* Minimal Glass Capabilities Tags */}
        <div className="arsenal-detail-step pt-2">
          <p
            className="mb-2.5 text-[11px] font-medium text-[#94A3B8]"
            style={{ fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)' }}
          >
            {labels.capabilitiesLabel}
          </p>
          <div dir="ltr" className={`flex flex-wrap gap-2 ${isFa ? 'justify-end' : 'justify-start'}`}>
            {skill.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/[0.11] bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#E2E8F0] transition-colors duration-200 hover:border-[#00D9FF]/45 hover:bg-white/[0.08]"
                style={{ fontFamily: 'var(--font-mono-cyber)' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};
