import React from 'react';
import type { SkillVisualTheme } from '../utils/skillArsenalMath';

interface SkillVisualProps {
  skillId: string;
  theme: SkillVisualTheme;
  /** Compact inline exhibit mode used in the V2 detail panel header */
  compact?: boolean;
}

/**
 * 14 bespoke, lightweight animated SVG technology exhibits tuned to the
 * obsidian / electric-cyan (#00D9FF) / crimson (#FF3155) studio lighting system.
 * Zero WebGL overhead — crisp GPU-friendly vector motion disabled under reduced-motion.
 */
export const SkillVisual: React.FC<SkillVisualProps> = ({
  skillId,
  theme,
  compact = false,
}) => {
  const c = theme.primary;
  const alt = theme.tone === 'crimson' ? '#00D9FF' : '#FF3155';

  const renderGraphic = () => {
    switch (skillId) {
      case 'react':
        return (
          <svg viewBox="0 0 220 150" fill="none" className="h-full w-full" aria-hidden="true">
            <defs>
              <radialGradient id="sv2ReactGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={c} stopOpacity="0.65" />
                <stop offset="55%" stopColor={c} stopOpacity="0.14" />
                <stop offset="100%" stopColor={c} stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="110" cy="75" r="54" fill="url(#sv2ReactGlow)" />
            <g className="arsenal-svg-orbit" style={{ transformOrigin: '110px 75px' }}>
              <ellipse cx="110" cy="75" rx="74" ry="26" stroke={c} strokeOpacity="0.72" strokeWidth="1.6" />
              <circle cx="184" cy="75" r="3.4" fill="#F8FAFC" />
            </g>
            <g className="arsenal-svg-orbit-rev" style={{ transformOrigin: '110px 75px' }}>
              <ellipse
                cx="110"
                cy="75"
                rx="74"
                ry="26"
                stroke={c}
                strokeOpacity="0.52"
                strokeWidth="1.4"
                transform="rotate(60 110 75)"
              />
              <ellipse
                cx="110"
                cy="75"
                rx="74"
                ry="26"
                stroke="#F8FAFC"
                strokeOpacity="0.38"
                strokeWidth="1.2"
                transform="rotate(-60 110 75)"
              />
              <circle cx="72" cy="18" r="2.8" fill={alt} />
            </g>
            <circle cx="110" cy="75" r="7.5" fill={c} fillOpacity="0.32" className="arsenal-svg-pulse" />
            <circle cx="110" cy="75" r="4.2" fill="#F8FAFC" />
          </svg>
        );

      case 'nextjs':
        return (
          <svg viewBox="0 0 220 150" fill="none" className="h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id="sv2NextTop" x1="50" y1="20" x2="170" y2="85" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={c} stopOpacity="0.48" />
                <stop offset="100%" stopColor="#0A1422" stopOpacity="0.82" />
              </linearGradient>
            </defs>
            <line x1="110" y1="18" x2="110" y2="132" stroke={c} strokeOpacity="0.35" strokeDasharray="3 5" />
            <g className="arsenal-svg-float-slow">
              <polygon points="44,104 110,74 176,104 110,134" fill={c} fillOpacity="0.1" stroke={c} strokeOpacity="0.42" strokeWidth="1.2" />
            </g>
            <g className="arsenal-svg-float">
              <polygon points="48,79 110,50 172,79 110,108" fill="rgba(12,24,38,0.72)" stroke={c} strokeOpacity="0.68" strokeWidth="1.4" />
            </g>
            <g className="arsenal-svg-float-fast">
              <polygon points="54,52 110,25 166,52 110,79" fill="url(#sv2NextTop)" stroke="#F8FAFC" strokeOpacity="0.72" strokeWidth="1.5" />
              <circle cx="110" cy="52" r="3" fill="#F8FAFC" className="arsenal-svg-pulse" />
            </g>
          </svg>
        );

      case 'bootstrap':
        return (
          <svg viewBox="0 0 220 150" fill="none" className="h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id="sv2Bs1" x1="40" y1="20" x2="180" y2="90" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0.22" />
              </linearGradient>
              <linearGradient id="sv2Bs2" x1="40" y1="50" x2="180" y2="115" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.34" />
              </linearGradient>
              <linearGradient id="sv2Bs3" x1="40" y1="80" x2="180" y2="140" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.46" />
                <stop offset="100%" stopColor="#C026D3" stopOpacity="0.28" />
              </linearGradient>
            </defs>
            <g className="arsenal-svg-float-slow">
              <polygon points="44,102 110,70 176,102 110,134" fill="url(#sv2Bs3)" stroke="#C084FC" strokeOpacity="0.78" strokeWidth="1.4" />
            </g>
            <g className="arsenal-svg-float">
              <polygon points="44,77 110,45 176,77 110,109" fill="url(#sv2Bs2)" stroke="#60A5FA" strokeOpacity="0.82" strokeWidth="1.5" />
            </g>
            <g className="arsenal-svg-float-fast">
              <polygon points="44,52 110,20 176,52 110,84" fill="url(#sv2Bs1)" stroke="#67E8F9" strokeOpacity="0.95" strokeWidth="1.6" />
              <path d="M77,52 L110,36 L143,52 L110,68 Z" stroke="#F8FAFC" strokeOpacity="0.38" strokeWidth="1" />
            </g>
          </svg>
        );

      case 'tailwind':
        return (
          <svg viewBox="0 0 220 150" fill="none" className="h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id="sv2TwA" x1="12" y1="75" x2="208" y2="75" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={c} stopOpacity="0.1" />
                <stop offset="45%" stopColor={c} stopOpacity="0.95" />
                <stop offset="80%" stopColor="#F8FAFC" stopOpacity="0.75" />
                <stop offset="100%" stopColor={alt} stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="sv2TwFill" x1="110" y1="30" x2="110" y2="128" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={c} stopOpacity="0.28" />
                <stop offset="100%" stopColor={c} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M12 96 C 54 32, 92 126, 134 62 C 166 16, 188 94, 208 50 L 208 134 L 12 134 Z" fill="url(#sv2TwFill)" />
            <path d="M12 96 C 54 32, 92 126, 134 62 C 166 16, 188 94, 208 50" stroke="url(#sv2TwA)" strokeWidth="2.8" strokeLinecap="round" className="arsenal-svg-flow" />
            <path d="M12 72 C 56 14, 96 106, 138 42 C 170 -2, 190 72, 208 30" stroke={c} strokeOpacity="0.48" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M12 114 C 54 58, 96 138, 138 82 C 168 42, 188 106, 208 72" stroke={c} strokeOpacity="0.28" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        );

      case 'typescript':
        return (
          <svg viewBox="0 0 220 150" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="34" y="24" width="152" height="102" rx="14" fill="rgba(8,18,32,0.72)" stroke={c} strokeOpacity="0.42" strokeWidth="1.4" />
            <path d="M74 52 C60 52, 60 66, 52 75 C60 84, 60 98, 74 98" stroke={c} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M146 52 C160 52, 160 66, 168 75 C160 84, 160 98, 146 98" stroke={c} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <g stroke={c} strokeOpacity="0.55" strokeWidth="1.3">
              <line x1="88" y1="58" x2="132" y2="58" />
              <line x1="88" y1="75" x2="122" y2="94" />
              <line x1="132" y1="58" x2="122" y2="94" />
            </g>
            <circle cx="88" cy="58" r="5" fill="#081220" stroke="#F8FAFC" strokeWidth="1.6" />
            <circle cx="132" cy="58" r="6" fill={c} fillOpacity="0.32" stroke={c} strokeWidth="1.8" className="arsenal-svg-pulse" />
            <circle cx="88" cy="75" r="4.5" fill={c} />
            <circle cx="122" cy="94" r="5.5" fill="#081220" stroke={alt} strokeWidth="1.6" />
          </svg>
        );

      case 'javascript':
        return (
          <svg viewBox="0 0 220 150" fill="none" className="h-full w-full" aria-hidden="true">
            <g stroke={c} strokeOpacity="0.28" strokeWidth="1.6" strokeLinecap="round">
              <path d="M18 46 H92 L116 70 H202" />
              <path d="M18 75 H202" />
              <path d="M18 104 H88 L112 80 H202" />
            </g>
            <path d="M18 46 H92 L116 70 H202" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="34 190" className="arsenal-svg-flow" />
            <path d="M18 104 H88 L112 80 H202" stroke="#F8FAFC" strokeOpacity="0.72" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="24 190" className="arsenal-svg-flow-slow" />
            <rect x="92" y="54" width="38" height="42" rx="9" fill="rgba(10,20,34,0.88)" stroke={c} strokeOpacity="0.82" strokeWidth="1.5" />
            <circle cx="111" cy="75" r="5.5" fill={c} className="arsenal-svg-pulse" />
            <circle cx="48" cy="75" r="3.2" fill="#F8FAFC" />
            <circle cx="172" cy="70" r="3.2" fill={c} />
          </svg>
        );

      case 'php':
        return (
          <svg viewBox="0 0 220 150" fill="none" className="h-full w-full" aria-hidden="true">
            <g stroke={c} strokeOpacity="0.45" strokeWidth="1.4">
              <line x1="70" y1="75" x2="110" y2="75" />
              <line x1="110" y1="75" x2="152" y2="75" />
            </g>
            <line x1="70" y1="75" x2="152" y2="75" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="16 84" className="arsenal-svg-flow" />
            <rect x="26" y="42" width="44" height="66" rx="9" fill="rgba(26,10,16,0.78)" stroke={c} strokeOpacity="0.55" strokeWidth="1.4" />
            <rect x="88" y="34" width="44" height="82" rx="10" fill="rgba(32,12,18,0.86)" stroke={c} strokeOpacity="0.92" strokeWidth="1.6" />
            <rect x="150" y="48" width="44" height="54" rx="9" fill="rgba(26,10,16,0.78)" stroke={alt} strokeOpacity="0.6" strokeWidth="1.4" />
            <line x1="36" y1="58" x2="60" y2="58" stroke={c} strokeWidth="2" strokeLinecap="round" />
            <line x1="36" y1="70" x2="54" y2="70" stroke="rgba(248,250,252,0.4)" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="110" cy="60" r="4.5" fill={c} className="arsenal-svg-pulse" />
            <line x1="99" y1="78" x2="121" y2="78" stroke="#F8FAFC" strokeOpacity="0.62" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="99" y1="90" x2="115" y2="90" stroke={c} strokeOpacity="0.62" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="172" cy="75" r="5" fill={alt} fillOpacity="0.3" stroke={alt} strokeWidth="1.6" />
          </svg>
        );

      case 'laravel':
        return (
          <svg viewBox="0 0 220 150" fill="none" className="h-full w-full" aria-hidden="true">
            <g className="arsenal-svg-float-slow">
              <polygon points="48,88 76,72 104,88 76,104" fill={c} fillOpacity="0.22" stroke={c} strokeOpacity="0.82" strokeWidth="1.4" />
              <polygon points="48,88 76,104 76,128 48,112" fill="rgba(42,10,18,0.78)" stroke={c} strokeOpacity="0.58" strokeWidth="1.2" />
              <polygon points="76,104 104,88 104,112 76,128" fill="rgba(22,6,12,0.9)" stroke={c} strokeOpacity="0.68" strokeWidth="1.2" />
            </g>
            <g className="arsenal-svg-float">
              <polygon points="116,84 144,68 172,84 144,100" fill={c} fillOpacity="0.28" stroke={c} strokeOpacity="0.9" strokeWidth="1.4" />
              <polygon points="116,84 144,100 144,124 116,108" fill="rgba(42,10,18,0.8)" stroke={c} strokeOpacity="0.58" strokeWidth="1.2" />
              <polygon points="144,100 172,84 172,108 144,124" fill="rgba(22,6,12,0.9)" stroke={c} strokeOpacity="0.7" strokeWidth="1.2" />
            </g>
            <g className="arsenal-svg-float-fast">
              <polygon points="82,42 110,26 138,42 110,58" fill={c} fillOpacity="0.38" stroke="#F8FAFC" strokeOpacity="0.82" strokeWidth="1.4" />
              <polygon points="82,42 110,58 110,82 82,66" fill="rgba(50,12,22,0.84)" stroke={c} strokeOpacity="0.7" strokeWidth="1.2" />
              <polygon points="110,58 138,42 138,66 110,82" fill="rgba(24,8,14,0.92)" stroke={c} strokeOpacity="0.82" strokeWidth="1.2" />
            </g>
          </svg>
        );

      case 'databases':
        return (
          <svg viewBox="0 0 220 150" fill="none" className="h-full w-full" aria-hidden="true">
            <path d="M56 46 V108 C56 120 80 129 110 129 C140 129 164 120 164 108 V46" stroke={c} strokeOpacity="0.45" strokeWidth="1.3" />
            <g className="arsenal-svg-float-slow">
              <ellipse cx="110" cy="108" rx="54" ry="16" fill={c} fillOpacity="0.14" stroke={c} strokeOpacity="0.55" strokeWidth="1.3" />
            </g>
            <g className="arsenal-svg-float">
              <ellipse cx="110" cy="77" rx="54" ry="16" fill="rgba(24,10,16,0.8)" stroke={c} strokeOpacity="0.78" strokeWidth="1.4" />
              <circle cx="144" cy="77" r="3" fill={alt} className="arsenal-svg-pulse" />
            </g>
            <g className="arsenal-svg-float-fast">
              <ellipse cx="110" cy="46" rx="54" ry="16" fill="rgba(34,12,20,0.88)" stroke="#F8FAFC" strokeOpacity="0.68" strokeWidth="1.5" />
              <circle cx="144" cy="46" r="3.4" fill={c} className="arsenal-svg-pulse" />
            </g>
            <line x1="110" y1="46" x2="110" y2="108" stroke={c} strokeOpacity="0.32" strokeDasharray="3 4" />
          </svg>
        );

      case 'rest-apis':
        return (
          <svg viewBox="0 0 220 150" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="20" y="54" width="48" height="42" rx="10" fill="rgba(10,20,34,0.8)" stroke={alt} strokeOpacity="0.78" strokeWidth="1.5" />
            <rect x="152" y="54" width="48" height="42" rx="10" fill="rgba(28,10,18,0.84)" stroke={c} strokeOpacity="0.82" strokeWidth="1.5" />
            <path d="M68 65 H152" stroke={alt} strokeWidth="2" strokeDasharray="18 68" className="arsenal-svg-flow" />
            <path d="M152 85 H68" stroke={c} strokeWidth="2" strokeDasharray="18 68" className="arsenal-svg-flow-slow" />
            <circle cx="110" cy="75" r="14" fill="rgba(14,18,28,0.9)" stroke="#F8FAFC" strokeOpacity="0.58" strokeWidth="1.4" />
            <circle cx="110" cy="75" r="4.5" fill={c} className="arsenal-svg-pulse" />
          </svg>
        );

      case 'gsap':
        return (
          <svg viewBox="0 0 220 150" fill="none" className="h-full w-full" aria-hidden="true">
            <line x1="20" y1="114" x2="200" y2="114" stroke="rgba(248,250,252,0.14)" strokeWidth="1" />
            <line x1="64" y1="36" x2="112" y2="36" stroke={c} strokeOpacity="0.45" strokeDasharray="3 4" />
            <path d="M22 114 C 66 114, 72 36, 114 36 C 156 36, 156 104, 198 62" stroke={c} strokeWidth="2.6" strokeLinecap="round" className="arsenal-svg-flow" />
            <circle cx="22" cy="114" r="4" fill="#080D14" stroke={c} strokeWidth="1.8" />
            <circle cx="114" cy="36" r="5.5" fill="#F8FAFC" className="arsenal-svg-pulse" />
            <circle cx="64" cy="36" r="3" fill={alt} />
            <circle cx="198" cy="62" r="4.5" fill={c} />
          </svg>
        );

      case 'ui-ux':
        return (
          <svg viewBox="0 0 220 150" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="24" y="24" width="172" height="102" rx="12" fill="rgba(12,18,28,0.78)" stroke="rgba(248,250,252,0.2)" strokeWidth="1.3" />
            <rect x="38" y="38" width="84" height="74" rx="8" stroke={c} strokeOpacity="0.72" strokeWidth="1.4" />
            <path d="M46 96 C 68 48, 92 104, 114 54" stroke="#00D9FF" strokeWidth="2" strokeLinecap="round" />
            <rect x="134" y="38" width="48" height="32" rx="6" fill={c} fillOpacity="0.18" stroke={c} strokeOpacity="0.52" />
            <rect x="134" y="80" width="48" height="32" rx="6" stroke="rgba(248,250,252,0.26)" />
            <circle cx="80" cy="74" r="4" fill="#F8FAFC" className="arsenal-svg-pulse" />
          </svg>
        );

      case 'network':
        return (
          <svg viewBox="0 0 220 150" fill="none" className="h-full w-full" aria-hidden="true">
            <circle cx="110" cy="75" r="52" stroke={c} strokeOpacity="0.18" strokeDasharray="3 6" className="arsenal-svg-orbit" style={{ transformOrigin: '110px 75px' }} />
            <circle cx="110" cy="75" r="28" stroke={c} strokeOpacity="0.38" />
            <g stroke={c} strokeOpacity="0.52" strokeWidth="1.3">
              <line x1="110" y1="75" x2="54" y2="40" />
              <line x1="110" y1="75" x2="58" y2="112" />
              <line x1="110" y1="75" x2="168" y2="42" />
              <line x1="110" y1="75" x2="164" y2="112" />
            </g>
            <circle cx="110" cy="75" r="10" fill={c} fillOpacity="0.24" stroke={c} strokeWidth="1.8" className="arsenal-svg-pulse" />
            <circle cx="110" cy="75" r="3.4" fill="#F8FAFC" />
            <circle cx="54" cy="40" r="5" fill="#080D14" stroke={c} strokeWidth="1.6" />
            <circle cx="58" cy="112" r="5" fill="#080D14" stroke={alt} strokeWidth="1.6" />
            <circle cx="168" cy="42" r="5" fill="#080D14" stroke={c} strokeWidth="1.6" />
            <circle cx="164" cy="112" r="5" fill="#080D14" stroke={alt} strokeWidth="1.6" />
          </svg>
        );

      case 'git-deploy':
      default:
        return (
          <svg viewBox="0 0 220 150" fill="none" className="h-full w-full" aria-hidden="true">
            <line x1="28" y1="50" x2="192" y2="50" stroke={c} strokeOpacity="0.55" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M64 50 C 86 50, 86 100, 114 100 H 148 C 166 100, 166 50, 192 50" stroke={alt} strokeOpacity="0.82" strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="44" cy="50" r="5.5" fill="#080D14" stroke={c} strokeWidth="1.8" />
            <circle cx="64" cy="50" r="5.5" fill={c} />
            <circle cx="128" cy="50" r="5.5" fill="#080D14" stroke="#F8FAFC" strokeWidth="1.6" />
            <circle cx="126" cy="100" r="6" fill={alt} fillOpacity="0.32" stroke={alt} strokeWidth="1.8" className="arsenal-svg-pulse" />
            <circle cx="192" cy="50" r="6" fill="#F8FAFC" />
          </svg>
        );
    }
  };

  if (compact) {
    return (
      <div className="relative flex h-[112px] w-[144px] shrink-0 items-center justify-center sm:h-[128px] sm:w-[172px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full opacity-55 blur-2xl"
          style={{
            background: `radial-gradient(circle, rgba(${theme.rgb}, 0.28) 0%, transparent 72%)`,
          }}
        />
        <div className="relative z-10 h-full w-full">{renderGraphic()}</div>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-[126px] w-full items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#050910]/65 px-4 sm:h-[136px]"
      style={{
        boxShadow: `inset 0 0 42px -18px ${theme.glow}`,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: `radial-gradient(ellipse 60% 70% at 50% 50%, rgba(${theme.rgb}, 0.18) 0%, transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full w-full max-w-[260px]">{renderGraphic()}</div>
    </div>
  );
};
