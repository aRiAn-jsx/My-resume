import React, { useEffect, useId, useRef } from 'react';
import { ArrowDownLeft } from 'lucide-react';
import { gsap } from '../utils/gsapSetup';
import {
  computeLiquidGlassTransform,
  easeLiquidEntrance,
  LIQUID_GLASS_LIMITS,
} from '../utils/liquidGlassMath';

interface LiquidGlassCtaButtonProps {
  label: string;
  ariaLabel: string;
  dir: 'ltr' | 'rtl';
  onClick: () => void;
  entranceTriggerRef?: React.RefObject<HTMLElement | null>;
  className?: string;
}

/**
 * Apple Liquid Glass inspired interactive CTA button ("داستان و مسیر من" / "My Story"):
 * - Independent refraction (SVG feTurbulence + feDisplacementMap), translucent blur (15px),
 *   specular upper edge, dynamic `--lg-x` / `--lg-y` radial highlight, and right-to-left sweep.
 * - GSAP magnetic pull (<=4px), subtle 3D tilt (<=3deg), press compression (0.965),
 *   pointer-originating liquid ripple, and 420ms dual-arrow bottom-left masked exit/entry.
 */
export const LiquidGlassCtaButton: React.FC<LiquidGlassCtaButtonProps> = ({
  label,
  ariaLabel,
  dir,
  onClick,
  entranceTriggerRef,
  className = '',
}) => {
  const rawId = useId();
  const filterId = `liquid-glass-refract-${rawId.replace(/:/g, '')}`;

  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const sweepRef = useRef<HTMLSpanElement | null>(null);
  const rippleRef = useRef<HTMLSpanElement | null>(null);
  const flashRef = useRef<HTMLSpanElement | null>(null);
  const arrowWrapRef = useRef<HTMLSpanElement | null>(null);

  const quickMotionRef = useRef<{
    x: ((val: number) => gsap.core.Tween) | null;
    y: ((val: number) => gsap.core.Tween) | null;
    rx: ((val: number) => gsap.core.Tween) | null;
    ry: ((val: number) => gsap.core.Tween) | null;
  }>({ x: null, y: null, rx: null, ry: null });

  const finePointerRef = useRef(false);
  const reducedMotionRef = useRef(false);

  // Initialize pointer capability, GSAP quickTo physics, and 850ms cinematic entrance
  useEffect(() => {
    const btn = buttonRef.current;
    if (!btn) return;

    reducedMotionRef.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    finePointerRef.current =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !reducedMotionRef.current;

    if (finePointerRef.current) {
      quickMotionRef.current = {
        x: gsap.quickTo(btn, 'x', { duration: 0.36, ease: 'power3.out' }),
        y: gsap.quickTo(btn, 'y', { duration: 0.36, ease: 'power3.out' }),
        rx: gsap.quickTo(btn, 'rotationX', { duration: 0.4, ease: 'power3.out' }),
        ry: gsap.quickTo(btn, 'rotationY', { duration: 0.4, ease: 'power3.out' }),
      };
      gsap.set(btn, { transformPerspective: 700, transformOrigin: '50% 50%' });
    }

    if (reducedMotionRef.current) {
      gsap.set(btn, { opacity: 1, y: 0, scale: 1 });
      if (arrowWrapRef.current) {
        gsap.set(arrowWrapRef.current, { opacity: 1, scale: 1 });
      }
      return;
    }

    let revealed = false;
    const playEntrance = () => {
      if (revealed) return;
      revealed = true;

      const tl = gsap.timeline();
      tl.fromTo(
        btn,
        { y: 12, scale: 0.96, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: LIQUID_GLASS_LIMITS.entranceDurationSec,
          ease: easeLiquidEntrance,
        },
        0
      );

      if (arrowWrapRef.current) {
        tl.fromTo(
          arrowWrapRef.current,
          { opacity: 0, x: 4, y: -4 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
          },
          0.18
        );
      }

      if (sweepRef.current) {
        tl.fromTo(
          sweepRef.current,
          { xPercent: 145, opacity: 0.9 },
          { xPercent: -155, opacity: 0, duration: 0.85, ease: 'power2.out' },
          0.16
        );
      }
    };

    const observerTarget = entranceTriggerRef?.current || btn;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          playEntrance();
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(observerTarget);

    return () => {
      observer.disconnect();
      gsap.killTweensOf([btn, sweepRef.current, rippleRef.current, flashRef.current, arrowWrapRef.current]);
    };
  }, [entranceTriggerRef]);

  const handlePointerEnter = () => {
    const btn = buttonRef.current;
    if (!btn) return;
    btn.dataset.hovered = 'true';

    if (!reducedMotionRef.current && sweepRef.current) {
      gsap.fromTo(
        sweepRef.current,
        { xPercent: 145, opacity: 0.85 },
        { xPercent: -155, opacity: 0, duration: 0.72, ease: 'power2.out' }
      );
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const btn = buttonRef.current;
    if (!btn || !finePointerRef.current || e.pointerType !== 'mouse') return;

    const rect = btn.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;

    const next = computeLiquidGlassTransform(localX, localY, rect.width, rect.height);

    // Zero React re-renders: update specular coordinates directly via CSS variables
    btn.style.setProperty('--lg-x', `${next.cursorXPercent}%`);
    btn.style.setProperty('--lg-y', `${next.cursorYPercent}%`);

    quickMotionRef.current.x?.(next.tx);
    quickMotionRef.current.y?.(next.ty);
    quickMotionRef.current.rx?.(next.rotateX);
    quickMotionRef.current.ry?.(next.rotateY);
  };

  const handlePointerLeave = () => {
    const btn = buttonRef.current;
    if (!btn) return;
    btn.dataset.hovered = 'false';
    btn.dataset.pressed = 'false';

    if (finePointerRef.current) {
      quickMotionRef.current.x?.(0);
      quickMotionRef.current.y?.(0);
      quickMotionRef.current.rx?.(0);
      quickMotionRef.current.ry?.(0);
    }
    if (!reducedMotionRef.current) {
      gsap.to(btn, { scale: 1, duration: 0.34, ease: 'power3.out' });
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const btn = buttonRef.current;
    if (!btn) return;
    btn.dataset.pressed = 'true';

    const rect = btn.getBoundingClientRect();
    const hasCoords = e.clientX !== 0 || e.clientY !== 0;
    const relX = hasCoords ? ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100 : 50;
    const relY = hasCoords ? ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100 : 50;

    btn.style.setProperty('--ripple-x', `${relX.toFixed(1)}%`);
    btn.style.setProperty('--ripple-y', `${relY.toFixed(1)}%`);

    if (!reducedMotionRef.current) {
      gsap.to(btn, {
        scale: LIQUID_GLASS_LIMITS.pressScale,
        duration: 0.14,
        ease: 'power2.out',
      });

      if (rippleRef.current) {
        gsap.fromTo(
          rippleRef.current,
          { scale: 0.08, opacity: 0.52 },
          { scale: 2.3, opacity: 0, duration: 0.62, ease: 'power2.out' }
        );
      }

      if (flashRef.current) {
        gsap.fromTo(
          flashRef.current,
          { opacity: 0.42 },
          { opacity: 0, duration: 0.36, ease: 'power2.out' }
        );
      }
    }
  };

  const handlePointerUp = () => {
    const btn = buttonRef.current;
    if (!btn) return;
    btn.dataset.pressed = 'false';

    if (!reducedMotionRef.current) {
      gsap.to(btn, {
        scale: 1,
        duration: 0.38,
        ease: 'power3.out',
      });
    }
  };

  return (
    <>
      {/* Isolated SVG Refraction Filter (applied only to internal distortion layer, never text/icons) */}
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
        <defs>
          <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.014 0.028"
              numOctaves={2}
              seed={7}
              result="liquidNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="liquidNoise"
              scale={5}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <button
        ref={buttonRef}
        type="button"
        dir={dir}
        data-testid="liquid-glass-story-cta"
        aria-label={ariaLabel}
        onClick={onClick}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`liquid-glass-cta group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-[13.5px] font-semibold text-[#EBF8FF] will-change-transform select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#448CD0] sm:px-8 ${className}`}
      >
        {/* Layer 1: Independent Liquid Refraction Layer (SVG feTurbulence + feDisplacementMap) */}
        <span
          aria-hidden="true"
          className="liquid-glass-refract-layer pointer-events-none absolute inset-[-2px] rounded-full"
          style={{ filter: `url(#${filterId})` }}
        />

        {/* Layer 2: Translucent Frosted Glass Base + Specular Top Rim + Inner Depth Shadows */}
        <span
          aria-hidden="true"
          className="liquid-glass-surface pointer-events-none absolute inset-0 rounded-full"
        />

        {/* Layer 3: Dynamic Cursor-Following Radial Specular Reflection (--lg-x, --lg-y) */}
        <span
          aria-hidden="true"
          className="liquid-glass-cursor-specular pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Layer 4: Subtle Ambient Idle Reflection Sweep (every ~8.5s) */}
        <span
          aria-hidden="true"
          className="liquid-glass-ambient-sweep pointer-events-none absolute inset-y-0 left-[-45%] w-[45%] -skew-x-12"
        />

        {/* Layer 5: Entrance & Hover Right-to-Left Diagonal Light Sweep */}
        <span
          ref={sweepRef}
          aria-hidden="true"
          className="liquid-glass-diagonal-sweep pointer-events-none absolute inset-y-0 left-0 w-[48%] -skew-x-18 opacity-0"
        />

        {/* Layer 6: Click Coordinates Liquid Ripple & Internal Illumination Pulse */}
        <span
          ref={rippleRef}
          aria-hidden="true"
          className="liquid-glass-ripple pointer-events-none absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
          style={{
            left: 'var(--ripple-x, 50%)',
            top: 'var(--ripple-y, 50%)',
          }}
        />
        <span
          ref={flashRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[#EBF8FF]/35 opacity-0"
        />

        {/* Layer 7: Completely Sharp Text & Masked Dual-Arrow Directional Transition */}
        <span
          className="relative z-10 leading-none tracking-[0.02em] text-[#EBF8FF]"
          style={{ fontFamily: 'var(--font-sans-cyber)' }}
        >
          {label}
        </span>

        <span
          ref={arrowWrapRef}
          aria-hidden="true"
          className="liquid-glass-arrow-mask relative z-10 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center overflow-hidden"
        >
          <ArrowDownLeft
            className="liquid-glass-arrow-out h-[16px] w-[16px] text-[#EBF8FF]"
            strokeWidth={2.15}
          />
          <ArrowDownLeft
            className="liquid-glass-arrow-in absolute inset-0 m-auto h-[16px] w-[16px] text-[#EBF8FF]"
            strokeWidth={2.15}
          />
        </span>
      </button>
    </>
  );
};
