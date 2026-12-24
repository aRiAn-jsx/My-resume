import React from 'react';
import type { SiteLanguage } from '../../utils/i18n';
import type { ProjectWorkItem } from '../../utils/portfolioData';
import type { DeskDecorationKey, ProjectScene } from '../../utils/projectSceneData';
import { MonitorFrame } from './MonitorFrame';

interface DeskSceneProps {
  project: ProjectWorkItem;
  scene: ProjectScene;
  lang: SiteLanguage;
  screenshotSrc: string;
  getAssetSrc: (project: ProjectWorkItem) => string;
  stageRef: React.RefObject<HTMLDivElement | null>;
  monitorRef: React.RefObject<HTMLDivElement | null>;
  deskRef: React.RefObject<HTMLDivElement | null>;
  onInspect: () => void;
  inspectLabel: string;
  entranceSweepActive?: boolean;
}

const KEY_ROWS = [12, 11, 10, 5] as const;

/** Minimal botanical plant in matte ceramic planter (for Koudiran / nature scenes) */
const PlantAccessory: React.FC<{ accentRgb: string }> = ({ accentRgb }) => (
  <svg
    viewBox="0 0 72 86"
    fill="none"
    className="h-[68px] w-[58px] drop-shadow-[0_14px_18px_rgba(0,0,0,0.72)] xl:h-[78px] xl:w-[66px]"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ws-pot" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#262C36" />
        <stop offset="55%" stopColor="#12161E" />
        <stop offset="100%" stopColor="#090B10" />
      </linearGradient>
      <linearGradient id="ws-leaf-a" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={`rgba(${accentRgb}, 0.85)`} />
        <stop offset="100%" stopColor="#0E4A2D" />
      </linearGradient>
      <linearGradient id="ws-leaf-b" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={`rgba(${accentRgb}, 0.68)`} />
        <stop offset="100%" stopColor="#0A3320" />
      </linearGradient>
    </defs>
    {/* Leaves */}
    <path d="M36 52C34 32 22 20 12 18C14 34 22 46 36 52Z" fill="url(#ws-leaf-b)" />
    <path d="M36 52C38 30 50 18 62 15C58 32 50 45 36 52Z" fill="url(#ws-leaf-a)" />
    <path d="M36 50C31 28 31 12 36 4C41 14 41 28 36 50Z" fill="url(#ws-leaf-a)" />
    <path d="M34 52C24 38 14 34 6 36C14 46 24 52 34 52Z" fill="url(#ws-leaf-b)" opacity="0.88" />
    <path d="M38 52C48 39 58 35 66 37C58 47 48 52 38 52Z" fill="url(#ws-leaf-b)" opacity="0.85" />
    {/* Soft leaf rim highlight */}
    <path d="M36 48C35 28 35 16 36 6" stroke="rgba(220,255,232,0.45)" strokeWidth="0.9" />
    {/* Planter rim & vessel */}
    <rect x="18" y="51" width="36" height="5" rx="2.5" fill="#2A313D" />
    <path d="M20 55H52L47 79C46.5 81 44.8 82.5 42.8 82.5H29.2C27.2 82.5 25.5 81 25 79L20 55Z" fill="url(#ws-pot)" />
    <ellipse cx="36" cy="55" rx="14" ry="1.8" fill="#0B1310" />
    <path d="M22 57H50" stroke={`rgba(${accentRgb}, 0.25)`} strokeWidth="0.8" />
  </svg>
);

/** Glass botanical terrarium dome (secondary Koudiran / nature prop) */
const TerrariumAccessory: React.FC<{ accentRgb: string; secondaryRgb: string }> = ({
  accentRgb,
  secondaryRgb,
}) => (
  <svg
    viewBox="0 0 66 66"
    fill="none"
    className="h-[54px] w-[54px] drop-shadow-[0_14px_18px_rgba(0,0,0,0.72)] xl:h-[62px] xl:w-[62px]"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="ws-terra-glow" cx="50%" cy="62%" r="55%">
        <stop offset="0%" stopColor={`rgba(${accentRgb}, 0.48)`} />
        <stop offset="100%" stopColor="rgba(10,20,16,0.12)" />
      </radialGradient>
    </defs>
    {/* Wood coaster base */}
    <ellipse cx="33" cy="56" rx="21" ry="4.5" fill="#181C24" />
    <ellipse cx="33" cy="54.5" rx="19" ry="3.8" fill="#272D38" />
    {/* Glass dome */}
    <circle cx="33" cy="34" r="19" fill="url(#ws-terra-glow)" stroke={`rgba(${secondaryRgb}, 0.28)`} strokeWidth="1.1" />
    {/* Moss & miniature sprout inside */}
    <path d="M18 44C24 39 42 39 48 44C45 50 21 50 18 44Z" fill="#0F3A26" />
    <path d="M33 42C31 33 27 28 24 27C28 31 30 36 33 42Z" fill={`rgba(${accentRgb}, 0.82)`} />
    <path d="M33 42C35 32 39 27 42 25C38 30 36 36 33 42Z" fill={`rgba(${accentRgb}, 0.72)`} />
    {/* Specular glass reflection arc */}
    <path d="M21 27C24 20 31 17 38 19" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

/** Frosted minimal glowing desktop light cube (for Nilix & tech themes) */
const LightCubeAccessory: React.FC<{ accentRgb: string; secondaryRgb: string }> = ({
  accentRgb,
  secondaryRgb,
}) => (
  <svg
    viewBox="0 0 60 60"
    fill="none"
    className="h-[46px] w-[46px] drop-shadow-[0_12px_20px_rgba(0,0,0,0.8)] xl:h-[52px] xl:w-[52px]"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ws-cube-top" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={`rgba(${accentRgb}, 0.55)`} />
        <stop offset="100%" stopColor={`rgba(${secondaryRgb}, 0.28)`} />
      </linearGradient>
      <linearGradient id="ws-cube-left" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={`rgba(${accentRgb}, 0.42)`} />
        <stop offset="100%" stopColor="rgba(10,16,28,0.86)" />
      </linearGradient>
      <linearGradient id="ws-cube-right" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={`rgba(${secondaryRgb}, 0.35)`} />
        <stop offset="100%" stopColor="rgba(8,10,18,0.9)" />
      </linearGradient>
    </defs>
    {/* Glow base halo */}
    <ellipse cx="30" cy="49" rx="19" ry="5" fill={`rgba(${accentRgb}, 0.26)`} />
    {/* Isometric cube */}
    <polygon points="30,10 50,21 30,32 10,21" fill="url(#ws-cube-top)" stroke="rgba(255,255,255,0.38)" strokeWidth="0.9" />
    <polygon points="10,21 30,32 30,50 10,39" fill="url(#ws-cube-left)" stroke={`rgba(${accentRgb}, 0.35)`} strokeWidth="0.8" />
    <polygon points="30,32 50,21 50,39 30,50" fill="url(#ws-cube-right)" stroke={`rgba(${secondaryRgb}, 0.32)`} strokeWidth="0.8" />
  </svg>
);

/** Studio reference headphones resting on minimal stand (for Nilix / technology) */
const HeadphonesAccessory: React.FC<{ accentRgb: string; secondaryRgb: string }> = ({
  accentRgb,
  secondaryRgb,
}) => (
  <svg
    viewBox="0 0 68 78"
    fill="none"
    className="h-[62px] w-[54px] drop-shadow-[0_14px_20px_rgba(0,0,0,0.82)] xl:h-[70px] xl:w-[62px]"
    aria-hidden="true"
  >
    {/* Stand base & stem */}
    <ellipse cx="34" cy="70" rx="16" ry="3.5" fill="#181D27" />
    <rect x="32.2" y="20" width="3.6" height="50" rx="1.8" fill="#2A3140" />
    {/* Headband arc */}
    <path d="M16 42C16 24 23 14 34 14C45 14 52 24 52 42" stroke="#2D3546" strokeWidth="5.5" strokeLinecap="round" />
    <path d="M19 36C20 22 25 16 34 16C43 16 48 22 49 36" stroke={`rgba(${accentRgb}, 0.38)`} strokeWidth="1.2" strokeLinecap="round" />
    {/* Left & right earcups */}
    <rect x="11" y="37" width="11" height="21" rx="5.5" fill="#10141E" stroke={`rgba(${accentRgb}, 0.45)`} strokeWidth="1.1" />
    <rect x="46" y="37" width="11" height="21" rx="5.5" fill="#10141E" stroke={`rgba(${secondaryRgb}, 0.45)`} strokeWidth="1.1" />
    <line x1="16.5" y1="42" x2="16.5" y2="53" stroke={`rgba(${accentRgb}, 0.72)`} strokeWidth="1.2" strokeLinecap="round" />
    <line x1="51.5" y1="42" x2="51.5" y2="53" stroke={`rgba(${secondaryRgb}, 0.72)`} strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const DeskAccessoryItem: React.FC<{
  kind: DeskDecorationKey;
  accentRgb: string;
  secondaryRgb: string;
}> = ({ kind, accentRgb, secondaryRgb }) => {
  switch (kind) {
    case 'plant':
      return <PlantAccessory accentRgb={accentRgb} />;
    case 'terrarium':
      return <TerrariumAccessory accentRgb={accentRgb} secondaryRgb={secondaryRgb} />;
    case 'headphones':
      return <HeadphonesAccessory accentRgb={accentRgb} secondaryRgb={secondaryRgb} />;
    case 'light-cube':
      return <LightCubeAccessory accentRgb={accentRgb} secondaryRgb={secondaryRgb} />;
    case 'film-lens':
      return (
        <svg viewBox="0 0 64 56" fill="none" className="h-[46px] w-[52px] drop-shadow-[0_12px_18px_rgba(0,0,0,0.82)]" aria-hidden="true">
          <ellipse cx="32" cy="48" rx="19" ry="4" fill="#0B0E14" />
          <rect x="16" y="16" width="32" height="31" rx="5" fill="#12151D" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          <circle cx="32" cy="31" r="11" fill="#07090F" stroke={`rgba(${accentRgb}, 0.65)`} strokeWidth="1.4" />
          <circle cx="32" cy="31" r="6" fill={`rgba(${accentRgb}, 0.16)`} stroke="rgba(255,255,255,0.22)" strokeWidth="0.9" />
          <circle cx="29" cy="28" r="1.8" fill="rgba(255,255,255,0.55)" />
        </svg>
      );
    case 'optical-prism':
    case 'compass':
    case 'orbital-sphere':
      return (
        <svg viewBox="0 0 60 60" fill="none" className="h-[48px] w-[48px] drop-shadow-[0_12px_18px_rgba(0,0,0,0.82)]" aria-hidden="true">
          <ellipse cx="30" cy="51" rx="14" ry="3.5" fill={`rgba(${accentRgb}, 0.24)`} />
          <circle cx="30" cy="29" r="16" fill={`rgba(${accentRgb}, 0.08)`} stroke={`rgba(${accentRgb}, 0.45)`} strokeWidth="1.2" />
          <ellipse cx="30" cy="29" rx="18" ry="6" transform="rotate(-18 30 29)" stroke={`rgba(${secondaryRgb}, 0.5)`} strokeWidth="1" />
          <circle cx="25" cy="23" r="3" fill="rgba(255,255,255,0.28)" />
        </svg>
      );
  }
};

/**
 * Independently composited cinematic dark developer desk workspace.
 * Desktop renders the full layered environment (monitor + light bar + dark wood desk +
 * stitched desk mat + mechanical keyboard + sculpted wireless mouse + project-themed props).
 * Tablet simplifies decorations and perspective.
 * Mobile hides desk hardware completely so the viewport focuses cleanly on the monitor.
 */
export const DeskScene: React.FC<DeskSceneProps> = ({
  project,
  scene,
  lang,
  screenshotSrc,
  getAssetSrc,
  stageRef,
  monitorRef,
  deskRef,
  onInspect,
  inspectLabel,
  entranceSweepActive = false,
}) => {
  const leftProp = scene.decorations[0];
  const rightProp = scene.decorations[1];

  return (
    <div
      ref={stageRef}
      data-testid="portfolio-featured-visual"
      data-ambient-theme={scene.ambientTheme}
      className="workspace-stage relative flex w-full flex-col items-center justify-end"
    >
      {/* Upper Monitor Layer */}
      <div className="relative z-20 w-full max-w-[490px] md:max-w-[490px] lg:max-w-[500px] xl:max-w-[548px]">
        <MonitorFrame
          project={project}
          scene={scene}
          lang={lang}
          screenshotSrc={screenshotSrc}
          getAssetSrc={getAssetSrc}
          monitorRef={monitorRef}
          onInspect={onInspect}
          inspectLabel={inspectLabel}
          entranceSweepActive={entranceSweepActive}
        />
      </div>

      {/* Lower Independently Composited Desk Surface (Tablet simplified, Desktop full, Mobile hidden) */}
      <div
        ref={deskRef}
        aria-hidden="true"
        className="workspace-desk-plane pointer-events-none relative z-10 -mt-2.5 hidden w-full max-w-[700px] flex-col items-center will-change-transform md:flex lg:max-w-[760px]"
      >
        {/* Perspective Brushed Dark Desk Slab */}
        <div className="workspace-desk-surface relative h-[76px] w-full overflow-hidden rounded-b-[14px] lg:h-[94px]">
          {/* Dynamic soft screen-bounce reflection across the desk top */}
          <div
            className="absolute inset-x-[10%] -top-5 h-16 rounded-full blur-2xl transition-[background,opacity] duration-[900ms]"
            style={{
              background: `radial-gradient(ellipse at center, rgba(${scene.accentRgb}, ${scene.deskGlowOpacity}) 0%, rgba(${scene.secondaryRgb}, 0.16) 55%, transparent 80%)`,
            }}
          />

          {/* Subtle dark wood grain lines */}
          <div className="workspace-desk-grain absolute inset-0 opacity-40" />

          {/* Matte felt desk mat centered beneath monitor & keyboard */}
          <div className="workspace-desk-mat absolute inset-x-[14%] bottom-[10px] top-[14px] rounded-[10px] border border-white/[0.1] bg-[#070A10]/86 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] lg:inset-x-[13%] lg:bottom-[12px]" />

          {/* Low-Profile Backlit Mechanical Keyboard */}
          <div className="workspace-keyboard absolute bottom-[18px] left-1/2 -translate-x-1/2 lg:bottom-[22px]">
            {/* Keyboard underglow */}
            <div
              className="pointer-events-none absolute -inset-x-4 -bottom-2 h-4 rounded-full opacity-60 blur-md transition-[background] duration-700"
              style={{
                background: `linear-gradient(90deg, rgba(0, 207, 255, 0.38) 0%, rgba(${scene.accentRgb}, 0.52) 50%, rgba(255, 49, 85, 0.34) 100%)`,
              }}
            />
            <div className="workspace-keyboard-chassis relative flex w-[200px] flex-col gap-[2.5px] rounded-[6px] border border-white/[0.14] bg-[#131822] p-[4.5px] shadow-[0_10px_22px_rgba(0,0,0,0.9)] lg:w-[254px] lg:gap-[3px] lg:p-[5.5px]">
              {KEY_ROWS.map((count, rowIdx) => (
                <div key={rowIdx} className="flex justify-center gap-[2.5px] lg:gap-[3px]">
                  {Array.from({ length: count }).map((_, keyIdx) => {
                    const isSpace = rowIdx === 3 && keyIdx === 2;
                    return (
                      <span
                        key={keyIdx}
                        className={`h-[4.5px] rounded-[1.5px] border border-white/[0.09] bg-[#202736] lg:h-[5.5px] ${
                          isSpace ? 'w-[70px] lg:w-[90px]' : 'flex-1'
                        }`}
                        style={{
                          boxShadow:
                            rowIdx === 0 && (keyIdx === 0 || keyIdx === count - 1)
                              ? `0 0 6px rgba(${scene.accentRgb}, 0.48)`
                              : 'inset 0 1px 0 rgba(255,255,255,0.1)',
                        }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Sculpted Minimal Wireless Mouse (right side of desk mat) */}
          <div className="workspace-mouse absolute bottom-[22px] left-[calc(50%+128px)] hidden lg:block">
            <div
              className="relative h-[20px] w-[34px] rounded-[12px] border border-white/[0.14] bg-gradient-to-b from-[#2A3242] to-[#0E121B] shadow-[0_8px_16px_rgba(0,0,0,0.9)]"
              style={{ transform: 'perspective(260px) rotateX(38deg)' }}
            >
              <span
                className="mx-auto mt-[4px] block h-[5px] w-[2px] rounded-full transition-colors duration-700"
                style={{
                  backgroundColor: scene.accentColor,
                  boxShadow: `0 0 6px rgba(${scene.accentRgb}, 0.85)`,
                }}
              />
            </div>
          </div>

          {/* Desk Front Edge Bevel Rim */}
          <div
            className="absolute inset-x-0 bottom-0 h-[3.5px] transition-[background] duration-700"
            style={{
              background: `linear-gradient(90deg, rgba(0,207,255,0.2) 0%, rgba(${scene.accentRgb}, 0.42) 50%, rgba(255,49,85,0.22) 100%)`,
            }}
          />
        </div>

        {/* Left & Right Project-Specific Ambient Accessories (Desktop only) */}
        {leftProp && (
          <div
            key={`left-${scene.id}-${leftProp}`}
            className="workspace-prop-in absolute bottom-[30px] left-[3.5%] z-30 hidden lg:block"
          >
            <DeskAccessoryItem
              kind={leftProp}
              accentRgb={scene.accentRgb}
              secondaryRgb={scene.secondaryRgb}
            />
            <div className="mx-auto -mt-1 h-2 w-12 rounded-full bg-black/80 blur-sm" />
          </div>
        )}

        {rightProp && (
          <div
            key={`right-${scene.id}-${rightProp}`}
            className="workspace-prop-in absolute bottom-[32px] right-[3.5%] z-30 hidden lg:block"
          >
            <DeskAccessoryItem
              kind={rightProp}
              accentRgb={scene.accentRgb}
              secondaryRgb={scene.secondaryRgb}
            />
            <div className="mx-auto -mt-1 h-2 w-12 rounded-full bg-black/80 blur-sm" />
          </div>
        )}

        {/* Deep grounded contact shadow beneath front edge of desk */}
        <div className="h-4 w-[92%] rounded-full bg-black/85 blur-lg" />
      </div>
    </div>
  );
};
