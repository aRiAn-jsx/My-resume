import React, { useState } from 'react';

interface GlitchPortraitProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  auraRef: React.RefObject<HTMLDivElement | null>;
  mainImgRef: React.RefObject<HTMLDivElement | null>;
  glitchCyanRef: React.RefObject<HTMLImageElement | null>;
  glitchRedRef: React.RefObject<HTMLImageElement | null>;
}

/**
 * Centered high-contrast black-and-white glitch portrait seamlessly blended into
 * #030305 via radial masking, backed by electric-blue (left) & crimson-red (right) rim auras
 * and RGB chromatic glitch slice layers controlled by GSAP.
 */
export const GlitchPortrait: React.FC<GlitchPortraitProps> = ({
  containerRef,
  auraRef,
  mainImgRef,
  glitchCyanRef,
  glitchRedRef,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none relative mx-auto flex items-center justify-center will-change-transform"
    >
      {/* Dual-tone ambient rim-light aura behind portrait */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center will-change-transform"
      >
        <div
          className="absolute -left-[12%] top-[14%] h-[68%] w-[56%] rounded-full blur-[78px] mix-blend-screen"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 163, 255, 0.56) 0%, rgba(0, 119, 255, 0.24) 48%, rgba(0, 0, 0, 0) 76%)',
          }}
        />
        <div
          className="absolute -right-[12%] top-[14%] h-[68%] w-[56%] rounded-full blur-[78px] mix-blend-screen"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 30, 60, 0.58) 0%, rgba(230, 0, 35, 0.24) 48%, rgba(0, 0, 0, 0) 76%)',
          }}
        />
      </div>

      {/* Masked Portrait Stack (transparent 3:4 portrait with glasses & denim jacket) */}
      <div
        ref={mainImgRef}
        className="cyber-portrait-mask relative z-10 h-[min(62vh,510px)] sm:h-[min(70vh,610px)] lg:h-[min(96vh,880px)] w-auto max-w-[96vw] aspect-[3/4] select-none will-change-[transform,clip-path,opacity]"
      >
        {!imgFailed ? (
          <>
            <img
              src="/assets/aistudio/Gemini_Generated_Image_ac5wb1ac5wb1ac5w_bfa2a3bc.webp"
              alt="MR.JS1 — Creative Developer Glitch Portrait"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-contain object-top"
            />
            {/* RGB Cyan Chromatic Glitch Layer (animated on entrance & 6s idle twitch) */}
            <img
              ref={glitchCyanRef}
              src="/assets/aistudio/Gemini_Generated_Image_ac5wb1ac5wb1ac5w_bfa2a3bc.webp"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-contain object-top opacity-0 mix-blend-screen will-change-[transform,clip-path,opacity]"
              style={{
                filter: 'drop-shadow(-4px 0 0 rgba(0, 163, 255, 0.95)) saturate(1.8)',
              }}
            />
            {/* RGB Crimson Chromatic Glitch Layer (animated on entrance & 6s idle twitch) */}
            <img
              ref={glitchRedRef}
              src="/assets/aistudio/Gemini_Generated_Image_ac5wb1ac5wb1ac5w_bfa2a3bc.webp"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-contain object-top opacity-0 mix-blend-screen will-change-[transform,clip-path,opacity]"
              style={{
                filter: 'drop-shadow(4px 0 0 rgba(255, 30, 60, 0.95)) saturate(1.8)',
              }}
            />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#00A3FF]/15 via-[#0b0d14] to-[#FF1E3C]/15 text-center">
            <span
              className="text-[28px] font-bold tracking-[0.22em] text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              ERROR 404
            </span>
            <span
              className="mt-2 text-[11px] tracking-[0.2em] text-white/60"
              style={{ fontFamily: 'var(--font-mono-cyber)' }}
            >
              MR.JS1 // CREATIVE DEV
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
