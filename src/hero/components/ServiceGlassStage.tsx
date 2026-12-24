import React from 'react';
import type { ServiceItem } from '../utils/portfolioSectionsData';
import type { SiteLanguage } from '../utils/i18n';

interface ServiceGlassStageProps {
  service: ServiceItem;
  lang: SiteLanguage;
}

/**
 * Renders the supplied transparent 3D glass illustration inside an exact
 * aspect-locked stage with a dedicated, non-distorting SVG/CSS motion overlay
 * synchronized to the physical landmarks of each artwork.
 */
export const ServiceGlassStage: React.FC<ServiceGlassStageProps> = ({
  service,
  lang,
}) => {
  return (
    <div
      className="living-stage relative mx-auto w-full select-none"
      style={{
        aspectRatio: service.artworkAspect,
        transform:
          'translate3d(calc(var(--lg-px, 0px) * 1.1), calc(var(--lg-py, 0px) * 1.1), 24px)',
      }}
    >
      {/* Subtle local back-halo anchored behind the 3D glass sculpture */}
      <div
        aria-hidden="true"
        className="living-stage-halo pointer-events-none absolute inset-[10%] rounded-full opacity-55 blur-[36px] transition-opacity duration-500"
        style={{
          background:
            service.id === 'backend'
              ? 'radial-gradient(circle at 48% 58%, rgba(255, 42, 75, 0.34) 0%, rgba(158, 17, 42, 0.14) 48%, transparent 74%)'
              : service.id === 'network'
              ? 'radial-gradient(circle at 50% 56%, rgba(255, 42, 75, 0.24) 0%, rgba(0, 229, 255, 0.2) 52%, transparent 76%)'
              : service.id === 'uiux'
              ? 'radial-gradient(circle at 28% 52%, rgba(255, 42, 75, 0.18) 0%, rgba(0, 229, 255, 0.24) 55%, transparent 76%)'
              : 'radial-gradient(circle at 52% 52%, rgba(0, 229, 255, 0.28) 0%, rgba(0, 119, 255, 0.14) 52%, transparent 76%)',
        }}
      />

      {/* Original transparent 3D glass illustration — never bent or distorted */}
      <img
        src={service.artworkSrc}
        alt={service.artworkAlt[lang]}
        loading="eager"
        decoding="async"
        draggable={false}
        className="living-stage-img relative z-10 h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
      />

      {/* Service-specific non-distorting SVG + CSS living overlay */}
      {service.id === 'frontend' && (
        <svg
          viewBox="0 0 1536 1024"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id="fe-scan-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0" />
              <stop offset="50%" stopColor="#E0FBFF" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
            </linearGradient>
            <clipPath id="fe-browser-clip">
              <polygon points="366,334 1236,274 1258,792 384,894" />
            </clipPath>
            <radialGradient id="fe-dot-glow">
              <stop offset="0%" stopColor="#E0FBFF" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#00E5FF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Cyan scan line gliding across the glass browser plane */}
          <g clipPath="url(#fe-browser-clip)">
            <rect
              className="living-fe-scan"
              x="240"
              y="220"
              width="120"
              height="740"
              fill="url(#fe-scan-grad)"
              transform="skewX(-12)"
            />
          </g>

          {/* Subtle awakening highlights on window dots & chart peak */}
          <circle className="living-fe-dot living-fe-dot-1" cx="428" cy="362" r="24" fill="url(#fe-dot-glow)" />
          <circle className="living-fe-dot living-fe-dot-2" cx="486" cy="356" r="24" fill="url(#fe-dot-glow)" />
          <circle className="living-fe-dot living-fe-dot-3" cx="545" cy="350" r="24" fill="url(#fe-dot-glow)" />

          {/* Chart wave peak pulse & floating pixel shimmer */}
          <circle className="living-fe-peak" cx="722" cy="520" r="46" fill="url(#fe-dot-glow)" />
          <circle className="living-fe-pixel living-fe-pixel-1" cx="1310" cy="230" r="32" fill="url(#fe-dot-glow)" />
          <circle className="living-fe-pixel living-fe-pixel-2" cx="1366" cy="156" r="24" fill="url(#fe-dot-glow)" />
        </svg>
      )}

      {service.id === 'backend' && (
        <svg
          viewBox="0 0 1672 941"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
        >
          <defs>
            <radialGradient id="be-crimson-glow">
              <stop offset="0%" stopColor="#FFE4E9" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#FF2A4B" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#FF2A4B" stopOpacity="0" />
            </radialGradient>
            <filter id="be-soft-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Crimson light pulse traveling precisely along the physical cable */}
          <path
            d="M 842 608 C 918 594, 962 678, 1078 616"
            stroke="#FF2A4B"
            strokeWidth="6"
            strokeLinecap="round"
            className="living-be-pulse"
            filter="url(#be-soft-glow)"
          />
          <path
            d="M 842 608 C 918 594, 962 678, 1078 616"
            stroke="#FFE5EA"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="living-be-pulse"
          />

          {/* Server blade activity shimmer bars */}
          <line x1="398" y1="354" x2="492" y2="368" stroke="#FF5E78" strokeWidth="6" strokeLinecap="round" className="living-be-led living-be-led-1" />
          <line x1="398" y1="486" x2="492" y2="500" stroke="#FF5E78" strokeWidth="6" strokeLinecap="round" className="living-be-led living-be-led-2" />
          <line x1="398" y1="620" x2="492" y2="634" stroke="#FF5E78" strokeWidth="6" strokeLinecap="round" className="living-be-led living-be-led-3" />

          {/* Synchronized port flash & arriving database glow */}
          <circle cx="842" cy="608" r="24" fill="url(#be-crimson-glow)" className="living-be-port" />
          <ellipse cx="1256" cy="542" rx="176" ry="42" stroke="#FF4A66" strokeWidth="5" className="living-be-db-ring living-be-db-ring-1" filter="url(#be-soft-glow)" />
          <ellipse cx="1256" cy="642" rx="176" ry="42" stroke="#FF4A66" strokeWidth="5" className="living-be-db-ring living-be-db-ring-2" filter="url(#be-soft-glow)" />
        </svg>
      )}

      {service.id === 'uiux' && (
        <svg
          viewBox="0 0 1536 1024"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
        >
          <defs>
            <radialGradient id="ui-cyan-glow">
              <stop offset="0%" stopColor="#ECFEFF" stopOpacity="0.98" />
              <stop offset="40%" stopColor="#00E5FF" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
            </radialGradient>
            <filter id="ui-soft-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Progressive self-drawing cyan Bezier curve following exact artboard path */}
          <path
            d="M 382 718 C 562 712, 650 532, 832 514 C 980 510, 1022 612, 1170 594"
            stroke="#00E5FF"
            strokeWidth="5"
            strokeLinecap="round"
            pathLength="1"
            className="living-ui-bezier"
            filter="url(#ui-soft-glow)"
          />
          <path
            d="M 382 718 C 562 712, 650 532, 832 514 C 980 510, 1022 612, 1170 594"
            stroke="#E0FBFF"
            strokeWidth="2"
            strokeLinecap="round"
            pathLength="1"
            className="living-ui-bezier"
          />

          {/* Tangent handles revealing sequentially */}
          <line
            x1="590"
            y1="470"
            x2="1065"
            y2="456"
            stroke="#7DF4FF"
            strokeWidth="2.5"
            strokeDasharray="1"
            pathLength="1"
            className="living-ui-tangent"
          />

          {/* Anchor & tangent node pulses */}
          <circle cx="382" cy="718" r="28" fill="url(#ui-cyan-glow)" className="living-ui-node living-ui-node-1" />
          <circle cx="832" cy="514" r="34" fill="url(#ui-cyan-glow)" className="living-ui-node living-ui-node-2" />
          <circle cx="590" cy="470" r="22" fill="url(#ui-cyan-glow)" className="living-ui-node living-ui-node-3" />
          <circle cx="1065" cy="456" r="22" fill="url(#ui-cyan-glow)" className="living-ui-node living-ui-node-3" />
          <circle cx="1170" cy="594" r="28" fill="url(#ui-cyan-glow)" className="living-ui-node living-ui-node-4" />

          {/* Moving specular shimmer around the fountain pen nib tip */}
          <circle cx="844" cy="448" r="38" fill="url(#ui-cyan-glow)" className="living-ui-nib" />
        </svg>
      )}

      {service.id === 'network' && (
        <svg
          viewBox="0 0 1671 941"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
        >
          <defs>
            <radialGradient id="net-red-glow">
              <stop offset="0%" stopColor="#FFE4E9" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#FF2A4B" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#FF2A4B" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="net-cyan-glow">
              <stop offset="0%" stopColor="#ECFEFF" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#00E5FF" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
            </radialGradient>
            <filter id="net-soft-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 3 physical pipe conduits with alternating cyan/crimson light pulses */}
          <line
            x1="835"
            y1="396"
            x2="835"
            y2="275"
            stroke="#FF2A4B"
            strokeWidth="5"
            strokeLinecap="round"
            pathLength="1"
            className="living-net-pulse living-net-pulse-1"
            filter="url(#net-soft-glow)"
          />
          <line
            x1="660"
            y1="595"
            x2="450"
            y2="702"
            stroke="#00E5FF"
            strokeWidth="5"
            strokeLinecap="round"
            pathLength="1"
            className="living-net-pulse living-net-pulse-2"
            filter="url(#net-soft-glow)"
          />
          <line
            x1="1012"
            y1="595"
            x2="1222"
            y2="702"
            stroke="#00E5FF"
            strokeWidth="5"
            strokeLinecap="round"
            pathLength="1"
            className="living-net-pulse living-net-pulse-3"
            filter="url(#net-soft-glow)"
          />

          {/* Central hub pulse ring */}
          <ellipse
            cx="835"
            cy="558"
            rx="192"
            ry="44"
            stroke="#FF3E5E"
            strokeWidth="4"
            className="living-net-hub-ring"
            filter="url(#net-soft-glow)"
          />

          {/* Sequential peripheral node activation glows */}
          <circle cx="835" cy="200" r="88" fill="url(#net-cyan-glow)" className="living-net-node living-net-node-1" />
          <circle cx="355" cy="738" r="88" fill="url(#net-cyan-glow)" className="living-net-node living-net-node-2" />
          <circle cx="1315" cy="738" r="88" fill="url(#net-cyan-glow)" className="living-net-node living-net-node-3" />

          {/* Tiny crimson port flashes on central hub */}
          <circle cx="835" cy="410" r="18" fill="url(#net-red-glow)" className="living-net-port living-net-port-1" />
          <circle cx="660" cy="595" r="18" fill="url(#net-red-glow)" className="living-net-port living-net-port-2" />
          <circle cx="1012" cy="595" r="18" fill="url(#net-red-glow)" className="living-net-port living-net-port-3" />
        </svg>
      )}
    </div>
  );
};
