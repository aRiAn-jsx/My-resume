import React from 'react';
import type { SiteLanguage } from '../../utils/i18n';
import type { ProjectWorkItem } from '../../utils/portfolioData';
import type { ProjectScene } from '../../utils/projectSceneData';
import { MonitorScreen } from './MonitorScreen';

interface MonitorFrameProps {
  project: ProjectWorkItem;
  scene: ProjectScene;
  lang: SiteLanguage;
  screenshotSrc: string;
  getAssetSrc: (project: ProjectWorkItem) => string;
  monitorRef: React.RefObject<HTMLDivElement | null>;
  onInspect: () => void;
  inspectLabel: string;
  entranceSweepActive?: boolean;
}

/**
 * Stationary anodized obsidian-titanium desktop monitor chassis.
 * Includes a floating LED monitor light bar casting a soft downward desk cone,
 * top camera sensor, brushed aluminum chin indicator, and tapered machined stand
 * seated cleanly on the developer desk plane.
 */
export const MonitorFrame: React.FC<MonitorFrameProps> = ({
  project,
  scene,
  lang,
  screenshotSrc,
  getAssetSrc,
  monitorRef,
  onInspect,
  inspectLabel,
  entranceSweepActive = false,
}) => {
  return (
    <div
      ref={monitorRef}
      className="workspace-monitor-assembly relative z-20 flex w-full flex-col items-center will-change-transform"
    >
      {/* Subtle project-colored LED bias glow cast directly onto the studio wall behind monitor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -top-8 bottom-8 -z-10 rounded-[36px] blur-[58px] transition-[background,opacity] duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:-inset-x-10"
        style={{
          background: `radial-gradient(ellipse 68% 58% at 38% 48%, rgba(${scene.accentRgb}, 0.42) 0%, transparent 66%), radial-gradient(ellipse 64% 58% at 70% 56%, rgba(${scene.secondaryRgb}, 0.3) 0%, transparent 70%)`,
          opacity: 0.78,
        }}
      />

      {/* Floating Monitor Light Bar (Desktop & Tablet) */}
      <div
        aria-hidden="true"
        className="workspace-lightbar pointer-events-none relative z-30 mb-[-4px] hidden w-[48%] flex-col items-center md:flex"
      >
        {/* Brushed aluminum cylindrical light bar */}
        <div
          className="relative h-[8px] w-full rounded-full shadow-[0_6px_20px_rgba(0,0,0,0.9)]"
          style={{
            background:
              'linear-gradient(180deg, #4B5568 0%, #1F2532 52%, #0D1017 100%)',
            border: '1px solid rgba(255,255,255,0.22)',
          }}
        >
          {/* Thin luminous diffuser strip on underside */}
          <span
            className="absolute inset-x-2 bottom-[-1px] h-[2.5px] rounded-full transition-colors duration-700"
            style={{
              background: `linear-gradient(90deg, transparent 0%, ${scene.lightBarTint} 16%, rgba(255,255,255,0.95) 50%, ${scene.lightBarTint} 84%, transparent 100%)`,
              boxShadow: `0 2px 16px ${scene.lightBarTint}, 0 0 10px rgba(255,255,255,0.35)`,
            }}
          />
        </div>
        {/* Center mounting clamp resting cleanly on top bezel */}
        <div
          className="h-[6px] w-11 rounded-b-[4px] border-x border-b border-white/16 bg-[#181D28]"
          style={{ boxShadow: '0 4px 10px rgba(0,0,0,0.75)' }}
        />
        {/* Soft downward volumetric light cone across bezel/upper desk */}
        <div
          className="absolute top-[8px] h-14 w-[145%] -z-10 opacity-55 blur-md transition-[background] duration-700"
          style={{
            background: `linear-gradient(180deg, ${scene.lightBarTint} 0%, transparent 100%)`,
            clipPath: 'polygon(18% 0%, 82% 0%, 100% 100%, 0% 100%)',
          }}
        />
      </div>

      {/* Main Display Housing (clickable to open project case study drawer) */}
      <button
        type="button"
        onClick={onInspect}
        aria-label={`${inspectLabel}: ${project.title[lang]}`}
        className="group relative w-full cursor-pointer rounded-[14px] p-[1.5px] text-left shadow-[0_36px_80px_-20px_rgba(0,0,0,0.94)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 sm:rounded-[18px]"
        style={{
          background:
            'linear-gradient(145deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 44%, rgba(255,255,255,0.2) 100%)',
        }}
      >
        {/* Outer Anodized Chassis Bezel */}
        <div className="relative overflow-hidden rounded-[13px] bg-[#0A0D14] p-[6px] pb-[18px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.14)] sm:rounded-[17px] sm:p-[8px] sm:pb-[21px]">
          {/* Subtle top edge accent rim light */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px opacity-55 transition-colors duration-700"
            style={{
              background: `linear-gradient(90deg, transparent 0%, rgba(${scene.accentRgb}, 0.55) 50%, transparent 100%)`,
            }}
          />

          {/* Top webcam lens sensor */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[3px] z-30 h-[3.5px] w-[3.5px] -translate-x-1/2 rounded-full bg-[#1C2434] ring-1 ring-white/18 sm:top-[4px] sm:h-[4px] sm:w-[4px]"
          />

          {/* Dynamic 16:10 Project Screen */}
          <MonitorScreen
            project={project}
            scene={scene}
            lang={lang}
            screenshotSrc={screenshotSrc}
            getAssetSrc={getAssetSrc}
            entranceSweepActive={entranceSweepActive}
          />

          {/* Bottom chin bar: minimalist emblem + live accent power LED */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[18px] items-center justify-between px-3.5 sm:h-[21px] sm:px-4"
          >
            <span className="h-[2px] w-4 rounded-full bg-white/10" />
            <span
              className="text-[7px] font-semibold tracking-[0.28em] text-white/30 sm:text-[7.5px]"
              style={{ fontFamily: 'var(--font-mono-cyber)' }}
            >
              MR.JS1 STUDIO
            </span>
            <span
              className="h-[4px] w-[4px] rounded-full transition-colors duration-700"
              style={{
                backgroundColor: scene.accentColor,
                boxShadow: `0 0 8px rgba(${scene.accentRgb}, 0.95)`,
              }}
            />
          </div>
        </div>
      </button>

      {/* Machined Aluminum Tapered Neck & Beveled Base Stand */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 flex flex-col items-center"
      >
        <div
          className="relative h-7 w-12 shadow-[inset_0_5px_9px_rgba(0,0,0,0.88)] sm:h-9 sm:w-14"
          style={{
            background:
              'linear-gradient(90deg, #0E1119 0%, #313A4C 22%, #64728A 50%, #232A38 78%, #0C0F16 100%)',
            clipPath: 'polygon(14% 0%, 86% 0%, 100% 100%, 0% 100%)',
          }}
        />

        <div
          className="relative -mt-px h-2 w-32 rounded-t-[3px] rounded-b-[10px] sm:h-2.5 sm:w-44"
          style={{
            background:
              'linear-gradient(180deg, rgba(160,174,192,0.5) 0%, rgba(52,62,80,0.72) 46%, rgba(12,16,24,0.98) 100%)',
            boxShadow:
              '0 10px 26px -4px rgba(0, 0, 0, 0.95), inset 0 1px 0 rgba(255, 255, 255, 0.32)',
          }}
        />

        {/* Soft ambient shadow under stand base */}
        <div
          className="-mt-0.5 h-3 w-52 rounded-full opacity-70 blur-md transition-[background] duration-700 sm:w-72"
          style={{
            background: `radial-gradient(ellipse at center, rgba(${scene.accentRgb}, 0.28) 0%, rgba(0,0,0,0.85) 68%, transparent 100%)`,
          }}
        />
      </div>
    </div>
  );
};
