import React, { useEffect, useRef, useState } from 'react';
import type { SiteLanguage } from '../../utils/i18n';
import type { ProjectWorkItem } from '../../utils/portfolioData';
import {
  SCREEN_TRANSITION_TIMING,
  type ProjectScene,
} from '../../utils/projectSceneData';

interface MonitorScreenProps {
  project: ProjectWorkItem;
  scene: ProjectScene;
  lang: SiteLanguage;
  screenshotSrc: string;
  getAssetSrc: (project: ProjectWorkItem) => string;
  entranceSweepActive?: boolean;
}

type ScreenTransitionState = {
  current: ProjectWorkItem;
  outgoing: ProjectWorkItem | null;
  phase: 'idle' | 'switching';
  sweepKey: number;
};

/**
 * Dynamic 16:10 monitor glass screen executing the 5-phase project switch:
 * 1. Outgoing screenshot fades and scales down slightly
 * 2. Brief screen darken veil pulses gently
 * 3. Soft diagonal light sweep glides across the glass
 * 4. Incoming screenshot fades and settles cleanly into view
 * 5. Ambient border/indicator glow shifts to the new project's accent color
 */
export const MonitorScreen: React.FC<MonitorScreenProps> = ({
  project,
  scene,
  lang,
  screenshotSrc,
  getAssetSrc,
  entranceSweepActive = false,
}) => {
  const [imgFailedMap, setImgFailedMap] = useState<Record<string, boolean>>({});
  const [transition, setTransition] = useState<ScreenTransitionState>({
    current: project,
    outgoing: null,
    phase: 'idle',
    sweepKey: 0,
  });
  const timerRef = useRef<number | null>(null);
  const displayDomain = project.liveUrl.replace(/^https?:\/\//, '');

  useEffect(() => {
    if (project.id === transition.current.id) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (prefersReducedMotion) {
      setTransition((prev) => ({
        current: project,
        outgoing: null,
        phase: 'idle',
        sweepKey: prev.sweepKey,
      }));
      return;
    }

    setTransition((prev) => ({
      current: project,
      outgoing: prev.current,
      phase: 'switching',
      sweepKey: prev.sweepKey + 1,
    }));

    timerRef.current = window.setTimeout(() => {
      setTransition((prev) => ({
        ...prev,
        outgoing: null,
        phase: 'idle',
      }));
      timerRef.current = null;
    }, SCREEN_TRANSITION_TIMING.totalSwitchMs);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [project, transition.current.id]);

  const currentFailed = !!imgFailedMap[transition.current.id];
  const outgoing = transition.outgoing;
  const outgoingFailed = outgoing ? !!imgFailedMap[outgoing.id] : false;

  return (
    <div className="relative overflow-hidden rounded-[8px] bg-[#04060A] ring-1 ring-white/[0.09] sm:rounded-[10px]">
      {/* Slim dark studio browser bar */}
      <div
        dir="ltr"
        className="relative z-20 flex h-5 items-center justify-between border-b border-white/[0.07] bg-[#0B0E16]/95 px-2.5 sm:h-6 sm:px-3"
      >
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/22" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/16" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/16" />
        </div>
        <span
          className="max-w-[65%] truncate text-[8.5px] font-medium tracking-[0.14em] text-white/48 sm:text-[9.5px]"
          style={{ fontFamily: 'var(--font-mono-cyber)' }}
        >
          {displayDomain}
        </span>
        <span
          className="h-1.5 w-1.5 rounded-full transition-colors duration-700"
          style={{
            backgroundColor: scene.accentColor,
            boxShadow: `0 0 9px rgba(${scene.accentRgb}, 0.9)`,
          }}
        />
      </div>

      {/* 16:10 Screen Viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#05070B]">
        {/* Incoming / active screenshot */}
        {!currentFailed && screenshotSrc ? (
          <img
            key={`active-${transition.current.id}`}
            src={getAssetSrc(transition.current)}
            alt={transition.current.title[lang]}
            referrerPolicy="no-referrer"
            draggable={false}
            onError={() =>
              setImgFailedMap((prev) => ({
                ...prev,
                [transition.current.id]: true,
              }))
            }
            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] ${
              transition.phase === 'switching' ? 'workspace-screen-incoming' : ''
            }`}
            style={{
              objectPosition:
                transition.current.id === 'hodhod-agency' ||
                transition.current.id === 'ilia-holding'
                  ? 'center center'
                  : 'center top',
            }}
          />
        ) : (
          <div
            className="absolute inset-0 flex h-full w-full flex-col justify-end p-5"
            style={{ background: transition.current.sectionTheme.sectionGradient }}
          >
            <span
              className="text-[11px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: scene.accentColor }}
            >
              {transition.current.categoryLabel[lang]}
            </span>
            <span className="mt-1 text-xl font-black text-white">
              {transition.current.title[lang]}
            </span>
          </div>
        )}

        {/* Phase 1: Outgoing screenshot fades & scales down smoothly */}
        {outgoing && !outgoingFailed && (
          <img
            key={`outgoing-${outgoing.id}-${transition.sweepKey}`}
            src={getAssetSrc(outgoing)}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            draggable={false}
            className="workspace-screen-outgoing pointer-events-none absolute inset-0 z-[2] h-full w-full object-cover object-top"
          />
        )}

        {/* Phase 2: Brief subtle screen darken veil during switch */}
        {transition.phase === 'switching' && (
          <div
            key={`darken-${transition.sweepKey}`}
            aria-hidden="true"
            className="workspace-screen-darken pointer-events-none absolute inset-0 z-[4] bg-[#03050A]"
          />
        )}

        {/* Phase 3: Soft diagonal glass light sweep on switch or entrance */}
        {(transition.phase === 'switching' || entranceSweepActive) && (
          <div
            key={`sweep-${transition.sweepKey}-${entranceSweepActive ? 'init' : 'sw'}`}
            aria-hidden="true"
            className="workspace-screen-sweep pointer-events-none absolute inset-y-0 left-0 z-[5] w-[52%]"
            style={{
              background: `linear-gradient(108deg, transparent 0%, rgba(${scene.accentRgb}, 0.14) 36%, rgba(255, 255, 255, 0.24) 52%, transparent 100%)`,
            }}
          />
        )}

        {/* Gentle permanent tempered-glass specular reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[6]"
          style={{
            background:
              'linear-gradient(126deg, rgba(255,255,255,0.085) 0%, rgba(255,255,255,0.015) 24%, transparent 46%, rgba(255,255,255,0.028) 100%)',
          }}
        />

        {/* Delicate inner monitor edge shadow for glass depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[7] shadow-[inset_0_0_26px_rgba(0,0,0,0.44)]"
        />

        {/* Soft bottom-edge accent bounce inside screen bezel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[7] h-px opacity-55 transition-colors duration-700"
          style={{
            background: `linear-gradient(90deg, transparent 0%, rgba(${scene.accentRgb}, 0.72) 50%, transparent 100%)`,
          }}
        />
      </div>
    </div>
  );
};
