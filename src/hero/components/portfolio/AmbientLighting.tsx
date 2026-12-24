import React from 'react';
import type { ProjectScene } from '../../utils/projectSceneData';

interface AmbientLightingProps {
  scene: ProjectScene;
  ambientLayerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Layered volumetric workspace lighting system.
 * Keeps the global portfolio identity (near-black #05070B, electric cyan #00CFFF,
 * controlled crimson #FF3155) while smoothly tinting the studio backlight and desk
 * aura to the currently selected project's accent colors.
 */
export const AmbientLighting: React.FC<AmbientLightingProps> = ({
  scene,
  ambientLayerRef,
}) => {
  return (
    <div
      aria-hidden="true"
      className="workspace-ambient pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Near-black architectural studio base */}
      <div className="absolute inset-0 bg-[#05070B]" />

      {/* Subtle architectural perspective grid */}
      <div className="workspace-studio-grid absolute inset-0 opacity-65" />

      {/* Parallaxed volumetric lighting pools */}
      <div
        ref={ambientLayerRef}
        className="workspace-ambient-pools absolute -inset-12 will-change-transform"
      >
        {/* Global left cyan edge wash (subtle, keeps portfolio identity) */}
        <div
          className="absolute -left-[8%] top-[12%] h-[58%] w-[44%] rounded-full blur-[130px] transition-opacity duration-1000"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 207, 255, 0.16) 0%, rgba(0, 120, 200, 0.05) 48%, transparent 74%)',
          }}
        />

        {/* Global right crimson edge wash (subtle, controlled) */}
        <div
          className="absolute -right-[10%] bottom-[8%] h-[54%] w-[42%] rounded-full blur-[135px] transition-opacity duration-1000"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 49, 85, 0.15) 0%, rgba(180, 24, 58, 0.05) 48%, transparent 74%)',
          }}
        />

        {/* Dynamic project-specific halo behind the studio monitor */}
        <div
          className="workspace-project-aura absolute right-[10%] top-[14%] h-[54%] w-[52%] rounded-full blur-[120px] transition-[background,opacity] duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            background: `radial-gradient(ellipse 64% 58% at 52% 48%, rgba(${scene.accentRgb}, 0.28) 0%, rgba(${scene.secondaryRgb}, 0.14) 44%, transparent 74%)`,
          }}
        />

        {/* Warm/cool secondary bounce behind desk edge */}
        <div
          className="workspace-project-bounce absolute bottom-[18%] right-[16%] h-[28%] w-[46%] rounded-full blur-[95px] transition-[background,opacity] duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            background: `radial-gradient(ellipse at center, rgba(${scene.accentRgb}, 0.18) 0%, rgba(${scene.secondaryRgb}, 0.08) 54%, transparent 78%)`,
          }}
        />
      </div>

      {/* Subtle overhead studio vignette & soft room horizon */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 84% 72% at 58% 44%, transparent 32%, rgba(5, 7, 11, 0.68) 78%, rgba(5, 7, 11, 0.96) 100%)',
        }}
      />

      {/* Top & bottom seamless seam fades */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#05070B] via-[#05070B]/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#05070B] via-[#05070B]/78 to-transparent" />

      {/* Subtle ambient dust / bokeh grain */}
      <div className="workspace-film-grain absolute inset-0" />
    </div>
  );
};
