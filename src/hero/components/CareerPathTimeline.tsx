import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../utils/gsapSetup';
import type { SiteLanguage } from '../utils/i18n';
import {
  CAREER_MILESTONES,
  PATH_CENTER_X,
  PATH_COPY,
  PATH_END_Y,
  PATH_START_Y,
  PATH_SVG_HEIGHT,
  PATH_SVG_WIDTH,
  WINDING_SPINE_PATH,
  computeMilestoneStatus,
  computePathCardTilt,
  computeTangentAngleDeg,
  type CareerMilestone,
} from '../utils/careerPathData';

interface CareerPathTimelineProps {
  lang: SiteLanguage;
}

interface CardProps {
  milestone: CareerMilestone;
  lang: SiteLanguage;
  side: 'left' | 'right' | 'mobile';
  isHovered: boolean;
  onHoverChange: (id: string | null) => void;
  setCardRef: (id: string, el: HTMLElement | null) => void;
}

const MilestoneGlassCard: React.FC<CardProps> = ({
  milestone,
  lang,
  side,
  isHovered,
  onHoverChange,
  setCardRef,
}) => {
  const isFa = lang === 'fa';
  const copy = PATH_COPY[lang];
  const { entry, category, accent, accentRgb } = milestone;
  const localRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const assignRef = useCallback(
    (node: HTMLElement | null) => {
      localRef.current = node;
      setCardRef(entry.id, node);
    },
    [entry.id, setCardRef]
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = localRef.current;
    if (!el || e.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current !== null) return;

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const node = localRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = Math.max(0, Math.min(rect.width, clientX - rect.left));
      const py = Math.max(0, Math.min(rect.height, clientY - rect.top));
      const normX = (px / rect.width) * 2 - 1;
      const normY = (py / rect.height) * 2 - 1;
      const { rotateX, rotateY } = computePathCardTilt(normX, normY, 2.0);
      node.style.setProperty('--cp-mx', `${px.toFixed(1)}px`);
      node.style.setProperty('--cp-my', `${py.toFixed(1)}px`);
      node.style.setProperty('--cp-rx', `${rotateX}deg`);
      node.style.setProperty('--cp-ry', `${rotateY}deg`);
      node.style.setProperty('--cp-active', '1');
      node.setAttribute('data-pointer-active', 'true');
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const el = localRef.current;
    if (el) {
      el.style.setProperty('--cp-rx', '0deg');
      el.style.setProperty('--cp-ry', '0deg');
      el.style.setProperty('--cp-active', '0');
      el.removeAttribute('data-pointer-active');
    }
    onHoverChange(null);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const edgeSideClass =
    side === 'left'
      ? 'right-0'
      : side === 'right'
        ? 'left-0'
        : isFa
          ? 'right-0'
          : 'left-0';

  return (
    <article
      ref={assignRef}
      tabIndex={0}
      dir={isFa ? 'rtl' : 'ltr'}
      data-testid={`path-card-${entry.id}`}
      data-milestone-side={side}
      data-milestone-category={category}
      data-hovered={isHovered ? 'true' : 'false'}
      onPointerEnter={() => onHoverChange(entry.id)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onFocus={() => onHoverChange(entry.id)}
      onBlur={() => onHoverChange(null)}
      style={
        {
          '--cp-accent': accent,
          '--cp-accent-rgb': accentRgb,
        } as React.CSSProperties
      }
      className="path-glass-card group relative w-full overflow-hidden rounded-[18px] p-5 text-start outline-none focus-visible:ring-1 focus-visible:ring-white/45 sm:p-6"
    >
      {/* Branch-facing illuminated cyan / crimson glass edge reflection */}
      <span
        aria-hidden="true"
        className={`path-card-edge pointer-events-none absolute inset-y-4 w-[2px] rounded-full ${edgeSideClass}`}
        style={{
          background: `linear-gradient(to bottom, transparent 0%, ${accent} 32%, ${accent} 68%, transparent 100%)`,
        }}
      />

      {/* Pointer-reactive specular glass spotlight */}
      <span
        aria-hidden="true"
        className="path-glass-specular pointer-events-none absolute inset-0 z-[1]"
      />

      <div className="relative z-[2] flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className="text-[11px] font-medium tracking-[0.12em] uppercase"
            style={{
              color: accent,
              fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
            }}
          >
            {category === 'experience' ? copy.experienceTag : copy.educationTag}
          </span>
          <span
            dir={isFa ? 'rtl' : 'ltr'}
            className="text-[12px] font-medium tabular-nums text-white/75"
            style={{
              fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
              unicodeBidi: 'isolate',
            }}
          >
            {entry.period[lang]}
          </span>
        </div>

        <h4
          className="text-[18px] font-bold leading-snug text-white sm:text-[19px]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {entry.title[lang]}
        </h4>

        <p
          className="text-[13px] font-medium text-white/60"
          style={{ fontFamily: 'var(--font-sans-cyber)' }}
        >
          {entry.organizationPrefix[lang]} ·{' '}
          <span className="text-white/88">{entry.organization[lang]}</span>
        </p>

        <p
          className="mt-0.5 text-[14px] leading-[1.7] text-white/72"
          style={{ fontFamily: 'var(--font-sans-cyber)' }}
        >
          {entry.description[lang]}
        </p>
      </div>
    </article>
  );
};

/**
 * Minimalist black silhouette of a developer seen from behind,
 * gazing up along the luminous winding white career path they walked.
 * Sculpted with subtle dual rim light (crimson left, electric cyan right).
 */
const PathSilhouetteFigure: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 220 260"
    fill="none"
    aria-hidden="true"
    className={`path-silhouette-svg pointer-events-none select-none ${className}`}
  >
    <defs>
      <radialGradient id="pathSilHaloRed" cx="38%" cy="46%" r="48%">
        <stop offset="0%" stopColor="#FF3155" stopOpacity="0.34" />
        <stop offset="45%" stopColor="#FF3155" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#FF3155" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="pathSilHaloCyan" cx="62%" cy="46%" r="48%">
        <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.34" />
        <stop offset="45%" stopColor="#00D9FF" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#00D9FF" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="pathSilRimLeft" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#FF3155" stopOpacity="0.95" />
        <stop offset="42%" stopColor="#FF3155" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#FF3155" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="pathSilRimRight" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.95" />
        <stop offset="42%" stopColor="#00D9FF" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#00D9FF" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="pathSilBody" x1="110" y1="24" x2="110" y2="244" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0A0D14" />
        <stop offset="46%" stopColor="#040508" />
        <stop offset="100%" stopColor="#010204" />
      </linearGradient>
      <radialGradient id="pathSilFloorShadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#000000" stopOpacity="0.92" />
        <stop offset="65%" stopColor="#000000" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="pathSilCrown" cx="50%" cy="12%" r="48%">
        <stop offset="0%" stopColor="#F5F7FA" stopOpacity="0.72" />
        <stop offset="52%" stopColor="#F5F7FA" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#F5F7FA" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Soft feathered dual atmospheric halos — ignite when arrow arrives */}
    <g className="path-sil-halos">
      <circle cx="88" cy="116" r="82" fill="url(#pathSilHaloRed)" />
      <circle cx="132" cy="116" r="82" fill="url(#pathSilHaloCyan)" />
    </g>

    {/* Grounded soft floor contact shadow */}
    <ellipse cx="110" cy="240" rx="52" ry="7" fill="url(#pathSilFloorShadow)" />

    {/* Sleek editorial silhouette from behind — subtle hooded jacket, relaxed posture gazing up */}
    <path
      d="M110 34 C119.5 34 126.5 41.5 125.5 52 C124.8 59.5 121.8 64.5 119.5 68.5 C129 71.5 140.5 76.5 144.5 87.5 L148.5 124 C149.2 133.5 146 142.5 141.5 147.5 L138 150 L135 170 L132 238 L119 239 L114 176 L110 168 L106 176 L101 239 L88 238 L85 170 L82 150 L78.5 147.5 C74 142.5 70.8 133.5 71.5 124 L75.5 87.5 C79.5 76.5 91 71.5 100.5 68.5 C98.2 64.5 95.2 59.5 94.5 52 C93.5 41.5 100.5 34 110 34 Z"
      fill="url(#pathSilBody)"
    />

    {/* Subtle folded hood seam */}
    <path
      d="M99 70 C104 78.5 116 78.5 121 70"
      stroke="rgba(245,247,250,0.2)"
      strokeWidth="1.2"
      strokeLinecap="round"
    />

    {/* Illuminated rim contours & crown catch-light — dormant until arrow arrives */}
    <g className="path-sil-rims">
      {/* Left crimson rim light contour */}
      <path
        d="M103 35.5 C97 38.5 94 44.5 94.5 52 C95.2 59.5 98.2 64.5 100.5 68.5 C91 71.5 79.5 76.5 75.5 87.5 L71.5 124 C70.8 133.5 74 142.5 78.5 147.5 M85 170 L88 238"
        stroke="url(#pathSilRimLeft)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right electric cyan rim light contour */}
      <path
        d="M117 35.5 C123 38.5 126 44.5 125.5 52 C124.8 59.5 121.8 64.5 119.5 68.5 C129 71.5 140.5 76.5 144.5 87.5 L148.5 124 C149.2 133.5 146 142.5 141.5 147.5 M135 170 L132 238"
        stroke="url(#pathSilRimRight)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Soft white crown catch-light reflecting the overhead winding path */}
      <path
        d="M99 39.5 C103.5 34.2 116.5 34.2 121 39.5"
        stroke="url(#pathSilCrown)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </g>

    {/* Minimal jacket hem & spine shadow seam */}
    <path
      d="M84 156 Q110 163 136 156"
      stroke="rgba(255,255,255,0.08)"
      strokeWidth="1"
      fill="none"
    />
    <path
      d="M110 168 L110 186"
      stroke="rgba(255,255,255,0.06)"
      strokeWidth="1"
    />
  </svg>
);

/**
 * Finds normalized arc-length fraction [0..1] along the SVG spine where a given
 * (x, y) milestone anchor sits so branches ignite right as the white arrow arrives.
 */
function locateAnchorFractions(spine: SVGPathElement, totalLen: number): number[] {
  const sampleCount = 240;
  const pts: Array<{ t: number; x: number; y: number }> = [];
  for (let i = 0; i <= sampleCount; i += 1) {
    const t = i / sampleCount;
    const pt = spine.getPointAtLength(totalLen * t);
    pts.push({ t, x: pt.x, y: pt.y });
  }
  return CAREER_MILESTONES.map((m) => {
    let bestT = m.triggerProgress;
    let bestDist = Infinity;
    for (const pt of pts) {
      const dx = pt.x - m.anchorX;
      const dy = pt.y - m.anchorY;
      const dist = dx * dx + dy * dy;
      if (dist < bestDist) {
        bestDist = dist;
        bestT = pt.t;
      }
    }
    return bestT;
  });
}

/**
 * "THE PATH" — Cinematic scroll-driven career timeline.
 * One luminous white winding arrow draws downward through the center;
 * crimson left branches reveal Education & Certifications,
 * electric cyan right branches reveal Work Experience,
 * culminating in dual red/blue bottom lighting with a black silhouette looking back up.
 */
export const CareerPathTimeline: React.FC<CareerPathTimelineProps> = ({ lang }) => {
  const isFa = lang === 'fa';
  const copy = PATH_COPY[lang];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const desktopStageRef = useRef<HTMLDivElement | null>(null);
  const spineGlowRef = useRef<SVGPathElement | null>(null);
  const spineMainRef = useRef<SVGPathElement | null>(null);
  const arrowHeadRef = useRef<SVGGElement | null>(null);
  const sparkRef = useRef<HTMLDivElement | null>(null);
  const finaleRef = useRef<HTMLDivElement | null>(null);

  const branchRefs = useRef<Map<string, SVGPathElement>>(new Map());
  const branchArrowRefs = useRef<Map<string, SVGPolygonElement>>(new Map());
  const nodeRingRefs = useRef<Map<string, SVGCircleElement>>(new Map());
  const nodeCoreRefs = useRef<Map<string, SVGCircleElement>>(new Map());
  const desktopCardRefs = useRef<Map<string, HTMLElement>>(new Map());
  const mobileSpineRef = useRef<SVGLineElement | null>(null);
  const mobileCardRefs = useRef<Map<string, HTMLElement>>(new Map());

  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const setDesktopCardRef = useCallback((id: string, el: HTMLElement | null) => {
    if (el) desktopCardRefs.current.set(id, el);
    else desktopCardRefs.current.delete(id);
  }, []);

  const setMobileCardRef = useCallback((id: string, el: HTMLElement | null) => {
    if (el) mobileCardRefs.current.set(id, el);
    else mobileCardRefs.current.delete(id);
  }, []);

  const leftMilestones = useMemo(
    () => CAREER_MILESTONES.filter((m) => m.side === 'left'),
    []
  );
  const rightMilestones = useMemo(
    () => CAREER_MILESTONES.filter((m) => m.side === 'right'),
    []
  );

  useEffect(() => {
    const root = rootRef.current;
    const desktopStage = desktopStageRef.current;
    const spineMain = spineMainRef.current;
    const spineGlow = spineGlowRef.current;
    const arrowHead = arrowHeadRef.current;
    if (!root || !desktopStage || !spineMain || !spineGlow || !arrowHead) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const totalLen = spineMain.getTotalLength();
    const fractions = locateAnchorFractions(spineMain, totalLen);

    // Precompute branch path lengths once
    const branchLengths = new Map<string, number>();
    CAREER_MILESTONES.forEach((m) => {
      const b = branchRefs.current.get(m.entry.id);
      if (b) branchLengths.set(m.entry.id, b.getTotalLength());
    });

    const applyProgress = (rawProgress: number) => {
      const p = Math.max(0, Math.min(1, rawProgress));
      const dashOffset = totalLen * (1 - p);
      spineMain.style.strokeDasharray = `${totalLen}`;
      spineMain.style.strokeDashoffset = `${dashOffset}`;
      spineGlow.style.strokeDasharray = `${totalLen}`;
      spineGlow.style.strokeDashoffset = `${dashOffset}`;

      // Keep the white arrowhead glued to the drawing tip with exact tangent angle
      const headLen = Math.max(2, totalLen * p);
      const ptCurr = spineMain.getPointAtLength(headLen);
      const ptPrev = spineMain.getPointAtLength(Math.max(0, headLen - 4));
      const angle = computeTangentAngleDeg(ptPrev.x, ptPrev.y, ptCurr.x, ptCurr.y);
      arrowHead.setAttribute(
        'transform',
        `translate(${ptCurr.x.toFixed(1)}, ${ptCurr.y.toFixed(1)}) rotate(${angle.toFixed(1)})`
      );
      arrowHead.style.opacity = p > 0.008 ? '1' : '0.45';

      // Spark dims slightly once the white arrow launches away
      if (sparkRef.current) {
        sparkRef.current.style.opacity = p > 0.06 ? '0.8' : '1';
      }

      // Per-milestone branching & card reveal
      CAREER_MILESTONES.forEach((m, idx) => {
        const trigger = fractions[idx];
        const status = computeMilestoneStatus(p, trigger, 0.14);
        const localT = Math.max(0, Math.min(1, (p - (trigger - 0.02)) / 0.09));
        const eased = 1 - Math.pow(1 - localT, 3);

        const branchEl = branchRefs.current.get(m.entry.id);
        const bLen = branchLengths.get(m.entry.id) ?? 120;
        if (branchEl) {
          branchEl.style.strokeDasharray = `${bLen}`;
          branchEl.style.strokeDashoffset = `${bLen * (1 - eased)}`;
          branchEl.style.opacity = localT > 0.02 ? '1' : '0';
        }

        const arrowPoly = branchArrowRefs.current.get(m.entry.id);
        if (arrowPoly) {
          arrowPoly.style.opacity = eased > 0.72 ? String((eased - 0.72) / 0.28) : '0';
        }

        const ring = nodeRingRefs.current.get(m.entry.id);
        const core = nodeCoreRefs.current.get(m.entry.id);
        if (ring) {
          ring.style.opacity = localT > 0.04 ? String(status === 'active' ? 0.92 : 0.42) : '0.16';
          ring.style.transform =
            status === 'active' ? 'scale(1.22)' : localT > 0.04 ? 'scale(1)' : 'scale(0.8)';
        }
        if (core) {
          core.style.opacity = localT > 0.02 ? '1' : '0.28';
        }

        const card = desktopCardRefs.current.get(m.entry.id);
        if (card) {
          const revealT = Math.max(0, Math.min(1, (p - (trigger + 0.005)) / 0.075));
          const cardEase = 1 - Math.pow(1 - revealT, 3);
          const clipAmt = (1 - cardEase) * 14;
          const driftX = (m.side === 'left' ? 18 : -18) * (1 - cardEase);
          // Never trap below readable opacity once scrolled near/past
          card.style.opacity = String(0.18 + cardEase * 0.82);
          card.style.clipPath =
            m.side === 'left'
              ? `inset(0% 0% 0% ${clipAmt.toFixed(1)}% round 18px)`
              : `inset(0% ${clipAmt.toFixed(1)}% 0% 0% round 18px)`;
          card.style.setProperty('--cp-tx', `${driftX.toFixed(1)}px`);
          card.dataset.status = status;
        }
      });

      // Finale illumination pass — ignites strictly after the white arrow arrives
      if (finaleRef.current) {
        const arrived = p >= 0.965;
        finaleRef.current.style.setProperty('--finale-t', arrived ? '1' : '0');
        finaleRef.current.dataset.finaleReady = arrived ? 'true' : 'false';
      }
    };

    if (prefersReducedMotion) {
      applyProgress(1);
      mobileCardRefs.current.forEach((card) => {
        card.style.opacity = '1';
        card.style.transform = 'none';
      });
      if (mobileSpineRef.current) {
        mobileSpineRef.current.style.strokeDashoffset = '0';
      }
      return;
    }

    const ctx = gsap.context(() => {
      // Initial Spark state (top of path visible right away)
      applyProgress(0.055);

      const scrubState = { p: 0.055 };
      gsap.to(scrubState, {
        p: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: desktopStage,
          start: 'top 76%',
          end: 'bottom 78%',
          scrub: 0.45,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            applyProgress(Math.max(0.04, self.progress));
          },
          onLeave: () => {
            applyProgress(1);
          },
        },
      });

      // Subtle Spark entrance reveal on the concept heading
      gsap.fromTo(
        '.path-concept-reveal',
        { y: 18, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: root,
            start: 'top 86%',
            once: true,
          },
        }
      );

      // Mobile vertical timeline progressive reveal (never traps cards invisible)
      const mobileCards = Array.from(mobileCardRefs.current.values());
      mobileCards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 20, opacity: 0.45 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // Mobile (< lg) finale ignition when scrolled into view
      const finaleNode = finaleRef.current;
      let finaleObserver: IntersectionObserver | null = null;
      if (finaleNode && window.innerWidth < 1024 && 'IntersectionObserver' in window) {
        finaleObserver = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              finaleNode.style.setProperty('--finale-t', '1');
              finaleNode.dataset.finaleReady = 'true';
              finaleObserver?.disconnect();
            }
          },
          { threshold: 0.35 }
        );
        finaleObserver.observe(finaleNode);
      }

      // Refresh after layout settles so ScrollTrigger coordinates stay crisp
      window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => {
        finaleObserver?.disconnect();
      };
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      data-testid="career-path-timeline"
      className="relative mt-14 w-full sm:mt-16 lg:mt-20"
    >
      {/* PHASE A — CONCEPT INTRO & DUAL DIMENSION LEGEND */}
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <span
          className="path-concept-reveal text-[11.5px] font-medium tracking-[0.22em] text-white/70 uppercase sm:text-[12px]"
          style={{
            fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
          }}
        >
          {copy.conceptTag}
        </span>
        <p
          className="path-concept-reveal mt-2.5 max-w-xl text-[14px] leading-relaxed text-white/58 sm:text-[15px]"
          style={{ fontFamily: 'var(--font-sans-cyber)' }}
        >
          {copy.conceptSub}
        </p>

        {/* Subtle two-dimension legend strictly anchored left=crimson / right=cyan */}
        <div
          dir="ltr"
          className="path-concept-reveal mt-7 hidden w-full max-w-[680px] items-center justify-between gap-4 border-b border-white/[0.08] pb-4 lg:flex"
        >
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#FF3155]"
              style={{ boxShadow: '0 0 12px rgba(255,49,85,0.75)' }}
            />
            <span
              className="text-[12.5px] font-medium text-white/78"
              style={{ fontFamily: 'var(--font-sans-cyber)' }}
            >
              {copy.leftLegend}
            </span>
          </div>

          <div className="h-px flex-1 bg-gradient-to-r from-[#FF3155]/30 via-white/25 to-[#00D9FF]/30" />

          <div className="flex items-center gap-2.5">
            <span
              className="text-[12.5px] font-medium text-white/78"
              style={{ fontFamily: 'var(--font-sans-cyber)' }}
            >
              {copy.rightLegend}
            </span>
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#00D9FF]"
              style={{ boxShadow: '0 0 12px rgba(0,217,255,0.75)' }}
            />
          </div>
        </div>
      </div>

      {/* DESKTOP — UNBOXED SERPENTINE WINDING WHITE ARROW TIMELINE */}
      <div
        ref={desktopStageRef}
        dir="ltr"
        data-testid="path-desktop-stage"
        className="relative mx-auto mt-10 hidden w-full max-w-[1340px] lg:block"
        style={{ height: `${PATH_SVG_HEIGHT}px` }}
      >
        {/* Top Spark origin particle */}
        <div
          ref={sparkRef}
          aria-hidden="true"
          className="path-spark-origin pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
          style={{ top: `${PATH_START_Y}px` }}
        >
          <span className="path-spark-ring block h-7 w-7 rounded-full border border-white/40" />
          <span
            className="absolute left-1/2 top-1/2 block h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5F7FA]"
            style={{
              boxShadow: '0 0 14px 3px rgba(245,247,250,0.85), 0 0 28px 6px rgba(245,247,250,0.3)',
            }}
          />
        </div>

        {/* Center 1:1 Distortion-Free Winding SVG Spine & Curved Branches */}
        <svg
          width={PATH_SVG_WIDTH}
          height={PATH_SVG_HEIGHT}
          viewBox={`0 0 ${PATH_SVG_WIDTH} ${PATH_SVG_HEIGHT}`}
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2 overflow-visible"
        >
          <defs>
            <filter id="pathWhiteGlow" x="-40%" y="-10%" width="180%" height="120%">
              <feGaussianBlur stdDeviation="3.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="pathBranchGlow" x="-30%" y="-60%" width="160%" height="220%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle full guide trajectory so the eye senses the serpentine shape ahead */}
          <path
            d={WINDING_SPINE_PATH}
            stroke="rgba(245, 247, 250, 0.1)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="4 8"
          />

          {/* Curved white branches from nodes -> card edges */}
          {CAREER_MILESTONES.map((m) => {
            const isActiveHover = hoveredId === m.entry.id;
            return (
              <g key={`branch-${m.entry.id}`}>
                {/* Faint guide track */}
                <path
                  d={m.branchPath}
                  stroke="rgba(245,247,250,0.08)"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                {/* Animated luminous white branch */}
                <path
                  ref={(el) => {
                    if (el) branchRefs.current.set(m.entry.id, el);
                    else branchRefs.current.delete(m.entry.id);
                  }}
                  d={m.branchPath}
                  stroke={isActiveHover ? '#FFFFFF' : '#F5F7FA'}
                  strokeWidth={isActiveHover ? '2.4' : '1.5'}
                  strokeLinecap="round"
                  filter={isActiveHover ? 'url(#pathBranchGlow)' : undefined}
                  style={{
                    opacity: 0,
                    transition: 'stroke-width 220ms ease, stroke 220ms ease',
                  }}
                />
                {/* Directional white arrowhead arriving at the card edge */}
                <polygon
                  ref={(el) => {
                    if (el) branchArrowRefs.current.set(m.entry.id, el);
                    else branchArrowRefs.current.delete(m.entry.id);
                  }}
                  points={m.arrowPoints}
                  fill={isActiveHover ? m.accent : '#F5F7FA'}
                  style={{ opacity: 0, transition: 'fill 220ms ease' }}
                />
              </g>
            );
          })}

          {/* Soft white glow trail underneath the primary winding line */}
          <path
            ref={spineGlowRef}
            d={WINDING_SPINE_PATH}
            stroke="rgba(245, 247, 250, 0.42)"
            strokeWidth="5.5"
            strokeLinecap="round"
            filter="url(#pathWhiteGlow)"
          />

          {/* Primary luminous WHITE serpentine spine (#F5F7FA) */}
          <path
            ref={spineMainRef}
            d={WINDING_SPINE_PATH}
            stroke="#F5F7FA"
            strokeWidth="2.1"
            strokeLinecap="round"
          />

          {/* Milestone anchor nodes sitting mathematically ON the winding spine */}
          {CAREER_MILESTONES.map((m) => {
            const isActiveHover = hoveredId === m.entry.id;
            return (
              <g key={`node-${m.entry.id}`}>
                <circle
                  ref={(el) => {
                    if (el) nodeRingRefs.current.set(m.entry.id, el);
                    else nodeRingRefs.current.delete(m.entry.id);
                  }}
                  cx={m.anchorX}
                  cy={m.anchorY}
                  r={isActiveHover ? '12' : '9'}
                  fill="none"
                  stroke={isActiveHover ? m.accent : 'rgba(245, 247, 250, 0.55)'}
                  strokeWidth={isActiveHover ? '1.6' : '1.1'}
                  style={{
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                    transition: 'r 220ms ease, stroke 220ms ease, transform 280ms ease, opacity 280ms ease',
                  }}
                />
                <circle
                  ref={(el) => {
                    if (el) nodeCoreRefs.current.set(m.entry.id, el);
                    else nodeCoreRefs.current.delete(m.entry.id);
                  }}
                  cx={m.anchorX}
                  cy={m.anchorY}
                  r="4"
                  fill={isActiveHover ? m.accent : '#F5F7FA'}
                  style={{ transition: 'fill 220ms ease, opacity 280ms ease' }}
                />
              </g>
            );
          })}

          {/* Dynamic leading white arrowhead tracking the scroll tip */}
          <g
            ref={arrowHeadRef}
            transform={`translate(${PATH_CENTER_X}, ${PATH_START_Y}) rotate(90)`}
            filter="url(#pathWhiteGlow)"
          >
            <path
              d="M 10 0 L -7 -6.5 L -3.5 0 L -7 6.5 Z"
              fill="#F5F7FA"
            />
          </g>
        </svg>

        {/* Left Column: Education & Certifications (crimson #FF3155 accent) */}
        <div
          className="absolute left-0 top-0 h-full"
          style={{ width: `calc(50% - ${PATH_SVG_WIDTH / 2}px)` }}
        >
          {leftMilestones.map((m) => (
            <div
              key={m.entry.id}
              className="absolute inset-x-0 -translate-y-1/2 pr-2"
              style={{ top: `${m.anchorY}px` }}
            >
              <MilestoneGlassCard
                milestone={m}
                lang={lang}
                side="left"
                isHovered={hoveredId === m.entry.id}
                onHoverChange={setHoveredId}
                setCardRef={setDesktopCardRef}
              />
            </div>
          ))}
        </div>

        {/* Right Column: Work Experience (electric cyan #00D9FF accent) */}
        <div
          className="absolute right-0 top-0 h-full"
          style={{ width: `calc(50% - ${PATH_SVG_WIDTH / 2}px)` }}
        >
          {rightMilestones.map((m) => (
            <div
              key={m.entry.id}
              className="absolute inset-x-0 -translate-y-1/2 pl-2"
              style={{ top: `${m.anchorY}px` }}
            >
              <MilestoneGlassCard
                milestone={m}
                lang={lang}
                side="right"
                isHovered={hoveredId === m.entry.id}
                onHoverChange={setHoveredId}
                setCardRef={setDesktopCardRef}
              />
            </div>
          ))}
        </div>
      </div>

      {/* MOBILE & TABLET (< lg) — SINGLE VERTICAL LUMINOUS WHITE ARROW TIMELINE */}
      <div className="relative mx-auto mt-10 w-full max-w-xl lg:hidden">
        {/* Right-edge rail for RTL Persian / Left-edge rail for LTR English */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-2 bottom-2 w-[2px] ${
            isFa ? 'right-[14px]' : 'left-[14px]'
          }`}
        >
          <svg
            width="2"
            height="100%"
            preserveAspectRatio="none"
            className="h-full w-full overflow-visible"
          >
            <line
              ref={mobileSpineRef}
              x1="1"
              y1="0"
              x2="1"
              y2="100%"
              stroke="#F5F7FA"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 6px rgba(245,247,250,0.65))' }}
            />
          </svg>
        </div>

        <ol className="flex flex-col gap-6">
          {CAREER_MILESTONES.map((m) => (
            <li
              key={`mob-${m.entry.id}`}
              className={`relative flex items-center ${isFa ? 'pr-11' : 'pl-11'}`}
            >
              {/* Node on the white spine */}
              <span
                aria-hidden="true"
                className={`absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border border-white/80 bg-[#050608] ${
                  isFa ? 'right-[9px]' : 'left-[9px]'
                }`}
                style={{
                  boxShadow: `0 0 10px ${m.accent}`,
                  borderColor: m.accent,
                }}
              />
              {/* Short crisp white horizontal branch */}
              <span
                aria-hidden="true"
                className={`absolute top-1/2 h-[1.5px] w-6 -translate-y-1/2 bg-[#F5F7FA]/80 ${
                  isFa ? 'right-[20px]' : 'left-[20px]'
                }`}
              />
              <MilestoneGlassCard
                milestone={m}
                lang={lang}
                side="mobile"
                isHovered={hoveredId === m.entry.id}
                onHoverChange={setHoveredId}
                setCardRef={setMobileCardRef}
              />
            </li>
          ))}
        </ol>
      </div>

      {/* PHASE E — THE FINALE: DUAL RED/BLUE BOTTOM LIGHTING + SILHOUETTE LOOKING UP AT THE PATH */}
      <div
        ref={finaleRef}
        data-testid="path-finale"
        data-finale-ready="false"
        style={{ '--finale-t': '0' } as React.CSSProperties}
        className="path-finale relative mx-auto -mt-1 flex w-full max-w-[1340px] flex-col items-center justify-end overflow-visible pt-4 pb-20 sm:pt-6 sm:pb-24 lg:-mt-[28px] lg:pt-0 lg:pb-28"
      >
        {/* Dual atmospheric bottom lighting pools — crimson left & electric cyan right */}
        <div
          aria-hidden="true"
          className="path-finale-red pointer-events-none absolute bottom-10 left-1/2 h-[240px] w-[540px] rounded-full sm:w-[620px]"
        />
        <div
          aria-hidden="true"
          className="path-finale-cyan pointer-events-none absolute bottom-10 left-1/2 h-[240px] w-[540px] rounded-full sm:w-[620px]"
        />

        {/* Silhouette figure standing on the illuminated horizon gazing back up the white path */}
        <div className="relative z-10 flex flex-col items-center">
          <PathSilhouetteFigure className="h-[224px] w-[190px] sm:h-[256px] sm:w-[216px]" />

          {/* Crisp dual-lit horizon floor plane directly beneath the figure */}
          <div
            aria-hidden="true"
            className="path-finale-horizon -mt-[18px] h-px w-[300px] sm:w-[500px] lg:w-[740px]"
          />

          <div
            dir={isFa ? 'rtl' : 'ltr'}
            className="path-finale-caption mt-6 flex flex-col items-center gap-1 text-center"
          >
            <p
              className="text-[15px] font-semibold tracking-[0.02em] text-white/92 sm:text-[16px]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {copy.finaleLine}
            </p>
            <span
              dir={isFa ? 'rtl' : 'ltr'}
              className="text-[12px] font-medium tabular-nums text-white/55"
              style={{
                fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                unicodeBidi: 'isolate',
              }}
            >
              {copy.finaleSpan}
            </span>
          </div>
        </div>
      </div>

      {/* Preserve unused constant reference check for tooling */}
      <span className="sr-only" data-path-end-y={PATH_END_Y} />
    </div>
  );
};
