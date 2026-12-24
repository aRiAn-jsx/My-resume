import React from 'react';

const ASSET_BG = '/assets/aistudio/01-background_b3387f04.png';
const ASSET_CHARACTER = '/assets/aistudio/03-character_8d92b188.png';
const ASSET_CODE = '/assets/aistudio/04-code_249e6c2d.png';

interface AboutCodeCharacterProps {
  side: 'left' | 'right';
}

/**
 * Coordinate-locked 16:9 (1671×941) About Me character composition.
 * Shifts horizontally between right (`en`) and left (`fa`) while keeping `04-code`
 * un-mirrored so syntax-highlighted React code always reads naturally left-to-right.
 */
export const AboutCodeCharacter: React.FC<AboutCodeCharacterProps> = ({ side }) => {
  const isLeft = side === 'left';

  return (
    <div
      data-testid="about-code-character"
      data-side={side}
      className="pointer-events-none relative h-full w-full overflow-hidden select-none"
    >
      {/* Locked 1671:941 stage shifted cleanly by active language side */}
      <div
        className={`relative h-full aspect-[1671/941] max-w-none transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:h-[min(100%,61vw)] lg:absolute lg:bottom-0 ${
          isLeft ? 'lg:left-0' : 'lg:left-[47%]'
        }`}
      >
        {/* Layer 1: Mood-lit backdrop feathered cleanly toward editorial copy */}
        <img
          src={ASSET_BG}
          alt=""
          aria-hidden="true"
          className={`${
            isLeft ? 'about-bg-mask-left' : 'about-bg-mask-right'
          } pointer-events-none absolute inset-0 z-[1] h-full w-full object-fill opacity-75`}
        />

        {/* Layer 2: Soft vertical dual-tone neon aura illuminating the rising code skyline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[12%] top-[4%] z-[2] h-[44%] w-[34%] rounded-full opacity-75 blur-[44px]"
          style={{
            background:
              'linear-gradient(95deg, rgba(0, 229, 255, 0.32) 0%, rgba(56, 189, 248, 0.18) 52%, rgba(255, 42, 75, 0.26) 100%)',
          }}
        />

        {/* Layer 3: Hooded Developer Character anchored to jagged skyline crown */}
        <img
          src={ASSET_CHARACTER}
          alt="Arian Javan (MR.JS1) hooded full-stack developer silhouette"
          className={`about-parallax-character ${
            isLeft ? 'about-character-mask-left' : 'about-character-mask-right'
          } pointer-events-none absolute inset-0 z-[4] h-full w-full object-fill brightness-[1.05] contrast-[1.08]`}
        />

        {/* Layer 4: Vertical React/JS Code Skyline inverted & screen-blended (never horizontally mirrored) */}
        <img
          src={ASSET_CODE}
          alt=""
          aria-hidden="true"
          data-testid="about-code-skyline"
          className="about-parallax-code about-code-layer cyber-code-drift pointer-events-none absolute inset-0 z-[6] h-full w-full object-fill"
        />
      </div>
    </div>
  );
};
