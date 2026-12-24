import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import workEcommerceImg from '../../assets/images/work_ecommerce_platform_1797407265085.jpg';
import workDashboardImg from '../../assets/images/work_admin_dashboard_1797407266214.jpg';
import workSocialImg from '../../assets/images/work_social_network_1797407266564.jpg';
import { gsap } from '../utils/gsapSetup';
import { formatSystemClock } from '../utils/cyberEffects';
import { SITE_COPY, type SiteLanguage } from '../utils/i18n';
import {
  PROJECTS,
  wrapCarouselIndex,
  type PortfolioVisualKey,
  type ProjectWorkItem,
} from '../utils/portfolioData';
import {
  computeDeskParallax,
  ENTRANCE_TIMELINE_SECONDS,
  getProjectScene,
} from '../utils/projectSceneData';
import { MagneticPillButton } from './MagneticPillButton';
import { AmbientLighting } from './portfolio/AmbientLighting';
import { DeskScene } from './portfolio/DeskScene';
import { ProjectCarousel } from './portfolio/ProjectCarousel';
import { ProjectInformation } from './portfolio/ProjectInformation';

interface CyberPortfolioSectionProps {
  lang: SiteLanguage;
}

const IMAGE_ASSET_MAP: Record<PortfolioVisualKey, string> = {
  hodhod: '/assets/aistudio/image_405b7c24.png',
  sahour: workEcommerceImg,
  voyage: workSocialImg,
  koudiran: '/assets/aistudio/image_2acd5971.png',
  nilix: workDashboardImg,
  ilia: '/assets/aistudio/image_feece607.png',
};

const DrawerPreviewImage: React.FC<{
  project: ProjectWorkItem;
  title: string;
  src: string;
}> = ({ project, title, src }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed || !src) {
    return (
      <div
        className="flex h-full w-full items-end p-4"
        style={{ background: project.sectionTheme.sectionGradient }}
      >
        <span className="text-sm font-bold text-white">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={title}
      loading="lazy"
      referrerPolicy="no-referrer"
      draggable={false}
      onError={() => setImgFailed(true)}
      className="h-full w-full object-cover object-top"
    />
  );
};

/**
 * Cinematic Interactive Developer Workspace (#portfolio — Featured Works).
 * Composed from independently animated layers: AmbientLighting, DeskScene,
 * MonitorFrame, MonitorScreen (5-phase transition), ProjectInformation, and
 * ProjectCarousel, plus the existing liquid-glass case study drawer and HUD.
 */
export const CyberPortfolioSection: React.FC<CyberPortfolioSectionProps> = ({ lang }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const ambientLayerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const monitorRef = useRef<HTMLDivElement | null>(null);
  const deskRef = useRef<HTMLDivElement | null>(null);
  const infoGroupRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const cardsTrackRef = useRef<HTMLDivElement | null>(null);
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);
  const hasMountedSwitchRef = useRef(false);

  const parallaxRefs = useRef<{
    monitorX: ((v: number) => void) | null;
    monitorY: ((v: number) => void) | null;
    monitorRotateY: ((v: number) => void) | null;
    monitorRotateX: ((v: number) => void) | null;
    deskX: ((v: number) => void) | null;
    deskY: ((v: number) => void) | null;
    ambientX: ((v: number) => void) | null;
    ambientY: ((v: number) => void) | null;
  }>({
    monitorX: null,
    monitorY: null,
    monitorRotateY: null,
    monitorRotateX: null,
    deskX: null,
    deskY: null,
    ambientX: null,
    ambientY: null,
  });

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [drawerProject, setDrawerProject] = useState<ProjectWorkItem | null>(null);
  const [entranceSweepActive, setEntranceSweepActive] = useState<boolean>(false);
  const [sysTime, setSysTime] = useState<string>(() => formatSystemClock(new Date()));

  const copy = SITE_COPY[lang].portfolioCyber;
  const isFa = lang === 'fa';
  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];
  const activeScene = getProjectScene(activeProject.id);

  const getAssetSrc = useCallback(
    (project: ProjectWorkItem): string => IMAGE_ASSET_MAP[project.visualKey] ?? project.thumbnail,
    []
  );

  // Live HUD clock
  useEffect(() => {
    const updateClock = () => setSysTime(formatSystemClock(new Date()));
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Choreographed 2.5s GSAP ScrollTrigger Entrance + Subtle Parallax + Camera Drift
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let sweepEndTimer: number | null = null;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      // Setup smooth GPU-composited mouse parallax tweens
      if (monitorRef.current) {
        gsap.set(monitorRef.current, { transformPerspective: 1300 });
        parallaxRefs.current.monitorX = gsap.quickTo(monitorRef.current, 'x', {
          duration: 0.75,
          ease: 'power3.out',
        });
        parallaxRefs.current.monitorY = gsap.quickTo(monitorRef.current, 'y', {
          duration: 0.75,
          ease: 'power3.out',
        });
        parallaxRefs.current.monitorRotateY = gsap.quickTo(monitorRef.current, 'rotateY', {
          duration: 0.85,
          ease: 'power3.out',
        });
        parallaxRefs.current.monitorRotateX = gsap.quickTo(monitorRef.current, 'rotateX', {
          duration: 0.85,
          ease: 'power3.out',
        });
      }
      if (deskRef.current) {
        parallaxRefs.current.deskX = gsap.quickTo(deskRef.current, 'x', {
          duration: 0.9,
          ease: 'power3.out',
        });
        parallaxRefs.current.deskY = gsap.quickTo(deskRef.current, 'y', {
          duration: 0.9,
          ease: 'power3.out',
        });
      }
      if (ambientLayerRef.current) {
        parallaxRefs.current.ambientX = gsap.quickTo(ambientLayerRef.current, 'x', {
          duration: 1.1,
          ease: 'power2.out',
        });
        parallaxRefs.current.ambientY = gsap.quickTo(ambientLayerRef.current, 'y', {
          duration: 1.1,
          ease: 'power2.out',
        });
      }

      // 2.5s Choreographed Entrance Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 95%',
          once: true,
        },
      });

      // 0.0–0.5s: dark workspace emerges from shadow
      if (ambientLayerRef.current) {
        tl.fromTo(
          ambientLayerRef.current,
          { opacity: 0.25, scale: 1.04 },
          {
            opacity: 1,
            scale: 1,
            duration: ENTRANCE_TIMELINE_SECONDS.workspaceDuration,
            ease: 'power2.out',
          },
          ENTRANCE_TIMELINE_SECONDS.workspaceStart
        );
      }

      // 0.3–1.2s: monitor appears with subtle upward movement & depth transition
      if (stageRef.current) {
        tl.fromTo(
          stageRef.current,
          { y: 32, scale: 0.96, opacity: 0.15 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: ENTRANCE_TIMELINE_SECONDS.monitorDuration,
            ease: 'power3.out',
          },
          ENTRANCE_TIMELINE_SECONDS.monitorStart
        );
      }

      // 0.8–1.5s: monitor screen illuminates with soft light sweep
      tl.call(
        () => {
          setEntranceSweepActive(true);
          sweepEndTimer = window.setTimeout(() => setEntranceSweepActive(false), 760);
        },
        [],
        ENTRANCE_TIMELINE_SECONDS.screenSweepStart
      );

      // 1.0–1.8s: project title & description reveal with staggered typography
      if (infoGroupRef.current) {
        const infoChildren = Array.from(infoGroupRef.current.children);
        tl.fromTo(
          infoChildren,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.09,
            ease: 'power3.out',
          },
          ENTRANCE_TIMELINE_SECONDS.infoStart
        );
      }

      // 1.4–2.2s: project carousel slides upward with staggered cards
      tl.fromTo(
        '.portfolio-carousel-card',
        { y: 18, opacity: 0.12 },
        {
          y: 0,
          opacity: (i: number) => (i === 0 ? 1 : 0.72),
          duration: 0.44,
          stagger: 0.04,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        },
        1.18
      );

      // 2.0–2.5s: ambient lighting stabilizes cleanly
      tl.fromTo(
        '.workspace-project-aura',
        { opacity: 0.55 },
        {
          opacity: 1,
          duration: ENTRANCE_TIMELINE_SECONDS.ambientSettleDuration,
          ease: 'power2.out',
        },
        ENTRANCE_TIMELINE_SECONDS.ambientSettleStart
      );

      // Subtle optional camera drift on scroll
      if (stageRef.current) {
        gsap.to(stageRef.current, {
          yPercent: -3.5,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    }, root);

    return () => {
      if (sweepEndTimer !== null) {
        window.clearTimeout(sweepEndTimer);
      }
      parallaxRefs.current = {
        monitorX: null,
        monitorY: null,
        monitorRotateY: null,
        monitorRotateX: null,
        deskX: null,
        deskY: null,
        ambientX: null,
        ambientY: null,
      };
      ctx.revert();
    };
  }, []);

  // Subtle title transition & mobile carousel auto-scroll when switching projects
  useEffect(() => {
    if (!hasMountedSwitchRef.current) {
      hasMountedSwitchRef.current = true;
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!prefersReducedMotion && titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { y: 12, opacity: 0.65 },
        { y: 0, opacity: 1, duration: 0.38, ease: 'power3.out' }
      );
    }

    const track = cardsTrackRef.current;
    const cardBtn = track?.querySelector<HTMLElement>(
      `[data-card-index="${activeIndex}"]`
    );
    if (track && cardBtn && track.scrollWidth > track.clientWidth + 8) {
      cardBtn.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [activeIndex]);

  // Keep open drawer synchronized if language toggles
  useEffect(() => {
    if (!drawerProject) return;
    const updated = PROJECTS.find((p) => p.id === drawerProject.id);
    if (updated && updated !== drawerProject) {
      setDrawerProject(updated);
    }
  }, [lang, drawerProject]);

  // Drawer Escape handling & focus restoration
  useEffect(() => {
    if (!drawerProject) return;
    drawerCloseRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerProject]);

  const stepProject = (delta: number) => {
    setActiveIndex((prev) => wrapCarouselIndex(prev + delta, PROJECTS.length));
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const p = parallaxRefs.current;
    if (!p.monitorX || !p.monitorY) return;
    const offsets = computeDeskParallax(
      event.clientX,
      event.clientY,
      window.innerWidth,
      window.innerHeight
    );
    p.monitorX(offsets.monitorX);
    p.monitorY(offsets.monitorY);
    p.monitorRotateY?.(offsets.monitorRotateY);
    p.monitorRotateX?.(offsets.monitorRotateX);
    p.deskX?.(offsets.deskX);
    p.deskY?.(offsets.deskY);
    p.ambientX?.(offsets.ambientX);
    p.ambientY?.(offsets.ambientY);
  };

  const handleMouseLeave = () => {
    const p = parallaxRefs.current;
    p.monitorX?.(0);
    p.monitorY?.(0);
    p.monitorRotateY?.(0);
    p.monitorRotateX?.(0);
    p.deskX?.(0);
    p.deskY?.(0);
    p.ambientX?.(0);
    p.ambientY?.(0);
  };

  const handleStageKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepProject(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepProject(-1);
    }
  };

  const scrollToNextSection = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const nextEl =
      document.querySelector('#skills') ||
      document.querySelector('#resume') ||
      document.querySelector('#contact');
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const themeVars = {
    backgroundColor: '#05070B',
    color: '#FFFFFF',
    '--pf-accent-a': activeScene.accentColor,
    '--pf-accent-mid': activeScene.accentColor,
    '--pf-accent-b': activeScene.secondaryColor,
    '--pf-glow-a': `rgba(${activeScene.accentRgb}, 0.45)`,
    '--pf-glow-b': `rgba(${activeScene.secondaryRgb}, 0.36)`,
    '--pf-pill-bg': `linear-gradient(135deg, rgba(${activeScene.accentRgb}, 0.88) 0%, rgba(11, 16, 28, 0.94) 100%)`,
    '--ws-accent-rgb': activeScene.accentRgb,
    '--ws-secondary-rgb': activeScene.secondaryRgb,
  } as React.CSSProperties;

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      dir={isFa ? 'rtl' : 'ltr'}
      tabIndex={0}
      data-active-project={activeProject.id}
      data-ambient-theme={activeScene.ambientTheme}
      data-theme-mode="dark"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleStageKeyDown}
      aria-label={copy.selectedHeading}
      style={themeVars}
      className="workspace-section relative flex min-h-screen w-full scroll-mt-4 flex-col justify-between overflow-hidden bg-[#05070B] pb-24 text-white focus:outline-none md:pb-0 lg:h-screen lg:min-h-[820px]"
    >
      {/* Layer 0 & 1: Atmospheric Studio Lighting */}
      <AmbientLighting scene={activeScene} ambientLayerRef={ambientLayerRef} />

      {/* Layer 2: Upper Developer Workspace Stage (Info + Independently Layered Desk/Monitor) */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1620px] flex-1 items-center px-5 pt-20 pb-2 sm:px-8 md:pt-[96px] lg:px-12 lg:pt-[86px] lg:pb-1">
        <div className="flex w-full flex-col-reverse items-center gap-6 md:gap-7 lg:flex-row lg:items-center lg:gap-10 xl:gap-14">
          <ProjectInformation
            project={activeProject}
            scene={activeScene}
            totalProjects={PROJECTS.length}
            lang={lang}
            eyebrowText={activeProject.categoryLabel[lang]}
            viewLiveCta={copy.viewLiveCta}
            caseStudyAria={copy.caseStudyAria}
            prevAria={copy.prevAria}
            nextAria={copy.nextAria}
            infoGroupRef={infoGroupRef}
            titleRef={titleRef}
            onOpenCaseStudy={() => setDrawerProject(activeProject)}
            onPrev={() => stepProject(-1)}
            onNext={() => stepProject(1)}
          />

          <div className="w-full lg:w-[60%] xl:w-[61%]">
            <DeskScene
              project={activeProject}
              scene={activeScene}
              lang={lang}
              screenshotSrc={getAssetSrc(activeProject)}
              getAssetSrc={getAssetSrc}
              stageRef={stageRef}
              monitorRef={monitorRef}
              deskRef={deskRef}
              onInspect={() => setDrawerProject(activeProject)}
              inspectLabel={copy.caseStudyAria}
              entranceSweepActive={entranceSweepActive}
            />
          </div>
        </div>
      </div>

      {/* Layer 3: Bottom Interactive Project Carousel */}
      <ProjectCarousel
        projects={PROJECTS}
        activeIndex={activeIndex}
        activeScene={activeScene}
        lang={lang}
        selectedHeading={copy.selectedHeading}
        itemsCountLabel={copy.itemsCountLabel}
        trackRef={cardsTrackRef}
        getAssetSrc={getAssetSrc}
        onSelect={(idx) => setActiveIndex(idx)}
      />

      {/* Layer 4: Matching Bottom HUD Footer */}
      <footer
        className="relative z-30 mx-auto flex w-full max-w-[1620px] shrink-0 flex-col items-center gap-2 px-5 pb-5 pt-1 sm:px-8 sm:pb-5 lg:grid lg:grid-cols-3 lg:items-end lg:px-12 lg:pb-5"
        style={{ fontFamily: 'var(--font-mono-cyber)' }}
      >
        <p className="text-center text-[10.5px] font-medium tracking-[0.16em] text-white/50 lg:justify-self-start lg:text-left">
          {copy.hudLeft}
        </p>

        <a
          href="#skills"
          onClick={scrollToNextSection}
          aria-label={copy.hudScroll}
          className="group flex flex-col items-center gap-1 text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 lg:justify-self-center"
        >
          <ArrowDown
            className="cyber-scroll-arrow h-3.5 w-3.5 transition-colors duration-700"
            style={{ color: activeScene.accentColor }}
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="text-[10.5px] font-medium tracking-[0.18em]">
            {copy.hudScroll}
          </span>
        </a>

        <p className="text-center text-[10.5px] font-medium tracking-[0.16em] text-white/50 tabular-nums lg:justify-self-end lg:text-right">
          SYS_TIME: <span className="text-white">{sysTime}</span> // {copy.hudLatency}
        </p>
      </footer>

      {/* Liquid-Glass Case Study Drawer */}
      {drawerProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-drawer-title"
          data-testid="portfolio-case-study-drawer"
          dir={isFa ? 'rtl' : 'ltr'}
          className="fixed inset-0 z-[120] flex justify-end bg-black/72 backdrop-blur-md transition-opacity"
          onClick={() => setDrawerProject(null)}
        >
          <aside
            className="liquid-glass-drawer relative flex h-full w-full max-w-[540px] flex-col overflow-y-auto px-6 py-7 text-white sm:px-8 sm:py-9"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const drawerScene = getProjectScene(drawerProject.id);
              return (
                <>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-[2px]"
                    style={{
                      background: `linear-gradient(to bottom, ${drawerScene.accentColor} 0%, ${drawerScene.secondaryColor} 100%)`,
                    }}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p
                        className="text-[11px] font-semibold uppercase tracking-[0.2em]"
                        style={{
                          color: drawerScene.accentColor,
                          fontFamily: 'var(--font-mono-cyber)',
                        }}
                      >
                        {drawerProject.index} // {drawerProject.categoryLabel[lang]} ·{' '}
                        {drawerProject.year}
                      </p>
                      <h3
                        id="portfolio-drawer-title"
                        className="mt-2 text-[24px] font-black uppercase tracking-tight text-white sm:text-[28px]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {drawerProject.title[lang]}
                      </h3>
                      <p
                        className="mt-1 text-[13.5px] text-white/70"
                        style={{ fontFamily: 'var(--font-sans-cyber)' }}
                      >
                        {drawerProject.subtitle[lang]}
                      </p>
                    </div>

                    <button
                      ref={drawerCloseRef}
                      type="button"
                      data-testid="portfolio-drawer-close"
                      onClick={() => setDrawerProject(null)}
                      aria-label={copy.closeModalAria}
                      className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/[0.08] text-white transition-colors hover:bg-white/[0.16]"
                    >
                      <X className="h-4.5 w-4.5" strokeWidth={2.2} />
                    </button>
                  </div>

                  <div className="mt-6 overflow-hidden rounded-2xl bg-[#04060d]">
                    <div className="relative aspect-[16/10] w-full">
                      <DrawerPreviewImage
                        project={drawerProject}
                        title={drawerProject.title[lang]}
                        src={getAssetSrc(drawerProject)}
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <p
                      className="text-[10.5px] font-semibold uppercase tracking-[0.18em]"
                      style={{
                        color: drawerScene.accentColor,
                        fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                      }}
                    >
                      {copy.overviewHeading}
                    </p>
                    <p
                      className="mt-2 text-[14px] leading-[1.72] text-white/84"
                      style={{ fontFamily: 'var(--font-sans-cyber)' }}
                    >
                      {drawerProject.caseStudy[lang].overview}
                    </p>
                  </div>

                  <div className="mt-5 rounded-xl bg-white/[0.04] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                    <p
                      className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/55"
                      style={{
                        fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                      }}
                    >
                      {copy.roleHeading}
                    </p>
                    <p
                      className="mt-1 text-[13.5px] font-semibold text-white"
                      style={{ fontFamily: 'var(--font-sans-cyber)' }}
                    >
                      {drawerProject.caseStudy[lang].role}
                    </p>
                  </div>

                  <div className="mt-5">
                    <p
                      className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/55"
                      style={{
                        fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                      }}
                    >
                      <Layers className="h-3.5 w-3.5 text-[#00CFFF]" />
                      <span>{copy.stackHeading}</span>
                    </p>
                    <div dir="ltr" className="mt-2.5 flex flex-wrap gap-2">
                      {drawerProject.stackTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-white/88"
                          style={{ fontFamily: 'var(--font-mono-cyber)' }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6">
                    <p
                      className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/55"
                      style={{
                        fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                      }}
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#FF3155]" />
                      <span>{copy.resultsHeading}</span>
                    </p>
                    <ul className="mt-3 flex flex-col gap-2.5">
                      {drawerProject.caseStudy[lang].results.map((result) => (
                        <li
                          key={result}
                          className="flex items-start gap-2.5 text-[13px] leading-snug text-white/86"
                          style={{ fontFamily: 'var(--font-sans-cyber)' }}
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#00CFFF]"
                            strokeWidth={2}
                          />
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
                    <MagneticPillButton
                      href={drawerProject.liveUrl}
                      onClick={(e) => {
                        e.preventDefault();
                        setDrawerProject(null);
                        const contact = document.querySelector('#contact');
                        contact?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      ariaLabel={`${copy.launchCta}: ${drawerProject.title[lang]}`}
                      className="px-6 py-3 text-[12px] font-semibold tracking-[0.14em] text-white"
                    >
                      <span
                        style={{
                          fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                        }}
                      >
                        {copy.launchCta}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-white" strokeWidth={2.2} />
                    </MagneticPillButton>
                  </div>
                </>
              );
            })()}
          </aside>
        </div>
      )}
    </section>
  );
};
