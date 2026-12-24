import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, CornerRightDown } from 'lucide-react';
import {
  computeScrambleFrame,
  createInitialSmokeUniforms,
  formatSystemClock,
  LATERAL_SMOKE_TIMING,
  type SmokeUniformState,
} from '../utils/cyberEffects';
import { SITE_COPY, type SiteLanguage } from '../utils/i18n';
import { GlitchPortrait } from './GlitchPortrait';
import { MagneticPillButton } from './MagneticPillButton';
import { VolumetricSmokeCanvas } from './VolumetricSmokeCanvas';

interface CyberHeroProps {
  lang: SiteLanguage;
}

export const CyberHero: React.FC<CyberHeroProps> = ({ lang }) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const scanlineRef = useRef<HTMLDivElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const portraitAuraRef = useRef<HTMLDivElement | null>(null);
  const portraitMainRef = useRef<HTMLDivElement | null>(null);
  const glitchCyanRef = useRef<HTMLImageElement | null>(null);
  const glitchRedRef = useRef<HTMLImageElement | null>(null);
  const leftTextLayerRef = useRef<HTMLDivElement | null>(null);
  const rightTextLayerRef = useRef<HTMLDivElement | null>(null);
  const smokeLayerRef = useRef<HTMLDivElement | null>(null);
  const smokeUniformsRef = useRef<SmokeUniformState>(createInitialSmokeUniforms(false));
  const ctaWrapRef = useRef<HTMLDivElement | null>(null);
  const ctaSheenRef = useRef<HTMLSpanElement | null>(null);
  const hudRef = useRef<HTMLDivElement | null>(null);
  const decodeDoneRef = useRef<boolean>(false);

  const copy = SITE_COPY[lang].hero;

  const [sysTime, setSysTime] = useState<string>(() => formatSystemClock(new Date()));
  const [leftMeta1, setLeftMeta1] = useState<string>(copy.leftMeta1);
  const [leftMeta2, setLeftMeta2] = useState<string>(copy.leftMeta2);
  const [rightMeta1, setRightMeta1] = useState<string>(copy.rightMeta1);
  const [rightMeta2, setRightMeta2] = useState<string>(copy.rightMeta2);

  useEffect(() => {
    if (decodeDoneRef.current) {
      setLeftMeta1(copy.leftMeta1);
      setLeftMeta2(copy.leftMeta2);
      setRightMeta1(copy.rightMeta1);
      setRightMeta2(copy.rightMeta2);
    }
  }, [copy.leftMeta1, copy.leftMeta2, copy.rightMeta1, copy.rightMeta2]);

  useEffect(() => {
    const updateClock = () => setSysTime(formatSystemClock(new Date()));
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const initialCopy = SITE_COPY[lang].hero;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        Object.assign(smokeUniformsRef.current, createInitialSmokeUniforms(true));
        decodeDoneRef.current = true;
        return;
      }

      Object.assign(smokeUniformsRef.current, createInitialSmokeUniforms(false));

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        gridRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: 'power2.out' },
        0
      ).fromTo(
        scanlineRef.current,
        { yPercent: -10, opacity: 0.75 },
        { yPercent: 110, opacity: 0, duration: 0.55, ease: 'power2.inOut' },
        0
      );

      tl.fromTo(
        portraitMainRef.current,
        {
          opacity: 0,
          scale: 1.04,
          clipPath: 'inset(48% 0% 48% 0%)',
        },
        {
          opacity: 1,
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.65,
          ease: 'power4.out',
        },
        0.25
      )
        .fromTo(
          portraitAuraRef.current,
          { opacity: 0, scale: 0.76 },
          { opacity: 1, scale: 1, duration: 0.85, ease: 'power3.out' },
          0.3
        )
        .to(
          glitchCyanRef.current,
          { opacity: 0.7, x: -10, clipPath: 'inset(30% 0% 42% 0%)', duration: 0.055 },
          0.48
        )
        .to(
          glitchRedRef.current,
          { opacity: 0.7, x: 10, clipPath: 'inset(42% 0% 28% 0%)', duration: 0.055 },
          0.48
        )
        .to(
          glitchCyanRef.current,
          { x: 6, clipPath: 'inset(18% 0% 62% 0%)', duration: 0.05 },
          0.54
        )
        .to(
          glitchRedRef.current,
          { x: -7, clipPath: 'inset(56% 0% 18% 0%)', duration: 0.05 },
          0.54
        )
        .to(
          [glitchCyanRef.current, glitchRedRef.current],
          { opacity: 0, x: 0, duration: 0.08 },
          0.6
        );

      const smokeUniforms = smokeUniformsRef.current;
      smokeUniforms.burst = LATERAL_SMOKE_TIMING.initialGlow;
      tl.to(
        smokeUniforms,
        {
          reveal: 1,
          duration: LATERAL_SMOKE_TIMING.revealDuration,
          ease: 'power3.out',
        },
        0.4
      )
        .to(
          smokeUniforms,
          {
            expansion: 1,
            duration: LATERAL_SMOKE_TIMING.driftDuration,
            ease: 'power3.out',
          },
          0.4
        )
        .to(
          smokeUniforms,
          {
            burst: LATERAL_SMOKE_TIMING.settledGlow,
            duration: LATERAL_SMOKE_TIMING.glowDuration,
            ease: 'sine.inOut',
          },
          0.52
        );

      tl.fromTo(
        '.hero-left-line',
        { x: -48, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.78, stagger: 0.1, ease: 'power4.out' },
        0.65
      ).fromTo(
        '.hero-right-line',
        { x: 48, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.78, stagger: 0.1, ease: 'power4.out' },
        0.65
      );

      const decodeProxy = { progress: 0 };
      let tick = 0;
      tl.to(
        decodeProxy,
        {
          progress: 1,
          duration: 0.75,
          ease: 'power2.out',
          onUpdate: () => {
            if (decodeDoneRef.current) return;
            tick += 1;
            const p = decodeProxy.progress;
            setLeftMeta1(computeScrambleFrame(initialCopy.leftMeta1, p, tick));
            setLeftMeta2(
              computeScrambleFrame(initialCopy.leftMeta2, Math.max(0, (p - 0.15) / 0.85), tick + 3)
            );
            setRightMeta1(computeScrambleFrame(initialCopy.rightMeta1, p, tick + 5));
            setRightMeta2(
              computeScrambleFrame(initialCopy.rightMeta2, Math.max(0, (p - 0.15) / 0.85), tick + 7)
            );
          },
          onComplete: () => {
            decodeDoneRef.current = true;
          },
        },
        0.72
      );

      tl.fromTo(
        ctaWrapRef.current,
        { scale: 0.9, opacity: 0, y: 12 },
        { scale: 1, opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
        1.12
      )
        .fromTo(
          ctaSheenRef.current,
          { xPercent: -160 },
          { xPercent: 310, duration: 0.65, ease: 'power2.inOut' },
          1.28
        )
        .fromTo(
          hudRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' },
          1.2
        );
    }, root);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scrollToSection = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEnterExperience = (
    event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>
  ) => {
    event.preventDefault();
    scrollToSection('#about-us');
  };

  const isFa = lang === 'fa';

  return (
    <section
      ref={heroRef}
      id="home"
      dir="ltr"
      aria-label="MR.JS1 Creative Developer Hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#030305] pt-20 text-white sm:pt-24"
    >
      {/* Layer 0: Subtle 64px architectural grid + radial vignette + boot scanline */}
      <div
        ref={gridRef}
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute inset-0 z-[1]"
      />
      <div
        aria-hidden="true"
        className="cyber-vignette pointer-events-none absolute inset-0 z-[2]"
      />
      <div
        ref={scanlineRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[4] h-[2px] bg-gradient-to-r from-transparent via-[#00A3FF]/70 to-transparent opacity-0 shadow-[0_0_24px_rgba(0,163,255,0.8)]"
      />

      {/* Layer 1: Real-Time WebGL2 Volumetric Smoke / Mist */}
      <VolumetricSmokeCanvas
        smokeLayerRef={smokeLayerRef}
        uniformsRef={smokeUniformsRef}
        className="z-[6] cyber-hero-smoke-fade"
      />

      {/* Layer 2: Center Stage — Split Hero Typography + Centerpiece Glitch Portrait + CTA */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1680px] flex-1 flex-col items-center justify-center px-5 py-3 sm:px-8 lg:px-10">
        <div className="relative flex w-full flex-col items-center justify-center lg:grid lg:grid-cols-12 lg:items-center">
          {/* Left Typography Block */}
          <div
            ref={leftTextLayerRef}
            dir={isFa ? 'rtl' : 'ltr'}
            className="relative z-20 flex w-full flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left"
          >
            <h1
              className="flex flex-col items-center font-extrabold uppercase tracking-[-0.02em] text-white drop-shadow-[0_4px_24px_rgba(3,3,5,0.75)] lg:items-start"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="overflow-hidden pb-1">
                <span className="hero-left-line block text-4xl leading-[0.98] text-white md:text-5xl xl:text-6xl">
                  {copy.leftTitleLine1}
                </span>
              </span>
              <span className="overflow-hidden pt-1">
                <span className="hero-left-line block text-4xl leading-[0.98] text-white md:text-5xl xl:text-6xl">
                  {copy.leftTitleLine2}
                </span>
              </span>
            </h1>
            <div
              className="mt-4 flex flex-col gap-1 text-[11px] tracking-[0.12em] sm:text-[11.5px] lg:mt-5"
              style={{ fontFamily: 'var(--font-mono-cyber)' }}
            >
              <p className="text-white/85 [text-shadow:0_1px_12px_rgba(3,3,5,0.95)]">{leftMeta1}</p>
              <p className="text-white/55 [text-shadow:0_1px_12px_rgba(3,3,5,0.95)]">{leftMeta2}</p>
            </div>
          </div>

          {/* Centerpiece Portrait */}
          <div className="mb-1 mt-4 flex w-full items-center justify-center lg:pointer-events-none lg:absolute lg:inset-0 lg:z-10 lg:my-0 lg:translate-y-10">
            <GlitchPortrait
              containerRef={portraitWrapRef}
              auraRef={portraitAuraRef}
              mainImgRef={portraitMainRef}
              glitchCyanRef={glitchCyanRef}
              glitchRedRef={glitchRedRef}
            />
          </div>

          <div className="hidden lg:col-span-2 lg:block" aria-hidden="true" />

          {/* Right Typography Block */}
          <div
            ref={rightTextLayerRef}
            dir={isFa ? 'rtl' : 'ltr'}
            className="relative z-20 mt-2 flex w-full flex-col items-center text-center lg:col-span-5 lg:mt-0 lg:items-end lg:text-right"
          >
            <div
              className="flex flex-col items-center font-extrabold uppercase tracking-[-0.02em] text-white drop-shadow-[0_4px_24px_rgba(3,3,5,0.75)] lg:items-end"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="overflow-hidden pb-1">
                <span className="hero-right-line block text-4xl leading-[0.98] text-white md:text-5xl xl:text-6xl">
                  {copy.rightTitleLine1}
                </span>
              </span>
              <span className="overflow-hidden pt-1">
                <span className="hero-right-line block text-4xl leading-[0.98] text-white md:text-5xl xl:text-6xl">
                  {copy.rightTitleLine2}
                </span>
              </span>
            </div>
            <div
              className="mt-4 flex flex-col gap-1 text-[11px] tracking-[0.12em] sm:text-[11.5px] lg:mt-5"
              style={{ fontFamily: 'var(--font-mono-cyber)' }}
            >
              <p className="text-white/85 [text-shadow:0_1px_12px_rgba(3,3,5,0.95)]">{rightMeta1}</p>
              <p className="text-white/55 [text-shadow:0_1px_12px_rgba(3,3,5,0.95)]">{rightMeta2}</p>
            </div>
          </div>
        </div>

        {/* Center-Bottom CTA Pill */}
        <div
          ref={ctaWrapRef}
          className="relative z-30 mt-5 flex flex-col items-center lg:absolute lg:bottom-[9.5%] lg:left-1/2 lg:mt-0 lg:-translate-x-1/2"
        >
          <MagneticPillButton
            href="#about-us"
            onClick={handleEnterExperience}
            sheenRef={ctaSheenRef}
            ariaLabel={copy.ctaAria}
            className="px-8 py-4 text-[12.5px] font-medium tracking-[0.14em] text-white sm:px-9 sm:py-4 sm:text-[13px]"
          >
            <span
              style={{
                fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
              }}
            >
              {copy.cta}
            </span>
            <CornerRightDown
              className="h-4 w-4 text-white/95"
              strokeWidth={2}
              aria-hidden="true"
            />
          </MagneticPillButton>
        </div>
      </div>

      {/* Bottom transition fade (melts completely to #030305 beneath HUD so zero hard edge meets #about-us) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-44 bg-gradient-to-t from-[#030305] via-[#030305]/72 to-transparent"
      />

      {/* Layer 3: Bottom HUD */}
      <footer
        ref={hudRef}
        className="relative z-30 flex w-full flex-col items-center gap-3 px-5 pb-8 pt-2 sm:px-8 sm:pb-10 lg:grid lg:grid-cols-3 lg:items-end lg:px-10 lg:pb-10"
        style={{ fontFamily: 'var(--font-mono-cyber)' }}
      >
        <p className="text-center text-[11px] font-medium tracking-[0.16em] text-white/90 [text-shadow:0_1px_14px_rgba(3,3,5,0.95)] lg:justify-self-start lg:text-left">
          {copy.hudLeft}
        </p>

        <a
          href="#about-us"
          onClick={handleEnterExperience}
          className="group flex flex-col items-center gap-1.5 text-white/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00A3FF] lg:justify-self-center"
          aria-label={copy.hudScroll}
        >
          <span
            aria-hidden="true"
            className="hidden h-7 w-0 border-l border-dashed border-white/55 lg:block"
          />
          <ArrowDown
            className="cyber-scroll-arrow h-4 w-4 text-white/90 group-hover:text-[#00A3FF]"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="text-[11px] font-medium tracking-[0.16em] text-white/90 [text-shadow:0_1px_14px_rgba(3,3,5,0.95)] group-hover:text-white">
            {copy.hudScroll}
          </span>
        </a>

        <p className="text-center text-[11px] font-medium tracking-[0.16em] text-white/90 tabular-nums [text-shadow:0_1px_14px_rgba(3,3,5,0.95)] lg:justify-self-end lg:text-right">
          SYS_TIME: <span className="text-white">{sysTime}</span> // {copy.hudLatency}
        </p>
      </footer>
    </section>
  );
};
