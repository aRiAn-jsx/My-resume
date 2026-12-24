import React, { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../utils/gsapSetup';
import {
  applySiteLanguageToDocument,
  LANGUAGE_STORAGE_KEY,
  resolveInitialLanguage,
  type SiteLanguage,
} from '../utils/i18n';
import { shouldShowFloatingNav } from '../utils/portfolioData';
import { FixedGlassHeader } from './FixedGlassHeader';
import { CyberHero } from './CyberHero';
import { CyberAboutSection } from './CyberAboutSection';
import { CyberPortfolioSection } from './CyberPortfolioSection';
import { CyberSkillsSection } from './CyberSkillsSection';
import { CyberServicesSection } from './CyberServicesSection';
import { CyberResumeSection } from './CyberResumeSection';
import { CyberContactSection } from './CyberContactSection';
import { CyberFooter } from './CyberFooter';

const TRACKED_SECTIONS: ReadonlyArray<{ selector: string; navId: string }> = [
  { selector: '#home', navId: 'home' },
  { selector: '#about-us', navId: 'about-us' },
  { selector: '#portfolio', navId: 'portfolio' },
  { selector: '#skills', navId: 'skills' },
  { selector: '#services', navId: 'skills' },
  { selector: '#resume', navId: 'resume' },
  { selector: '#contact', navId: 'contact' },
];

/**
 * Unified dark cyber-minimalist top experience combining:
 * 1. Scroll-revealed dark glass header (desktop) & bottom dock (mobile)
 * 2. 100vh WebGL Volumetric Smoke Hero (#home)
 * 3. Continuous misty horizon fog bridge connecting Hero into About Me
 * 4. Bidirectional EN/FA 16:9 About Me (#about-us)
 * 5. Pure Obsidian irregular slider Portfolio (#portfolio)
 * 6. Site-wide GSAP ScrollTrigger choreography across lower resume & contact blocks
 */
export const CyberExperience: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const aboutSectionRef = useRef<HTMLElement | null>(null);

  const [lang, setLang] = useState<SiteLanguage>(() => {
    if (typeof window === 'undefined') return 'en';
    try {
      return resolveInitialLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY));
    } catch {
      return 'en';
    }
  });
  const [activeSectionId, setActiveSectionId] = useState<string>('home');
  const [navVisible, setNavVisible] = useState<boolean>(false);

  useEffect(() => {
    applySiteLanguageToDocument(lang);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    return () => window.clearTimeout(timer);
  }, [lang]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    document.body.classList.add('hero-in-view');

    const syncScrollState = () => {
      const rect = wrapper.getBoundingClientRect();
      const stillInCyberZone = rect.bottom > window.innerHeight * 0.42;
      if (stillInCyberZone) {
        document.body.classList.add('hero-in-view');
      } else {
        document.body.classList.remove('hero-in-view');
      }

      const heroEl = document.getElementById('home');
      const heroHeight = heroEl ? heroEl.offsetHeight : window.innerHeight;
      setNavVisible(shouldShowFloatingNav(window.scrollY, heroHeight));

      const probeY = window.innerHeight * 0.36;
      let currentNavId = 'home';
      for (const entry of TRACKED_SECTIONS) {
        const el = document.querySelector(entry.selector);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= probeY) {
          currentNavId = entry.navId;
        }
      }
      setActiveSectionId(currentNavId);
    };

    syncScrollState();
    window.addEventListener('scroll', syncScrollState, { passive: true });
    window.addEventListener('resize', syncScrollState, { passive: true });

    return () => {
      window.removeEventListener('scroll', syncScrollState);
      window.removeEventListener('resize', syncScrollState);
      document.body.classList.remove('hero-in-view');
    };
  }, []);

  const handleNavigate = useCallback((selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div ref={wrapperRef} className="w-full overflow-x-clip bg-[#030305]">
      <FixedGlassHeader
        visible={navVisible}
        lang={lang}
        onChangeLanguage={setLang}
        activeSectionId={activeSectionId}
        onNavigate={handleNavigate}
      />

      <CyberHero lang={lang} />

      {/* Continuous Edge-Less Atmospheric Fade connecting Section 1 (#home) & Section 2 (#about-us) */}
      <div
        data-testid="hero-about-fog-bridge"
        aria-hidden="true"
        className="pointer-events-none relative z-[18] -my-32 h-64 w-full overflow-hidden select-none"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 38%, rgba(0,0,0,0.85) 62%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 38%, rgba(0,0,0,0.85) 62%, transparent 100%)',
        }}
      >
        <div
          className="cyber-fog-bridge-drift absolute inset-0 opacity-65 blur-[48px]"
          style={{
            background:
              'radial-gradient(ellipse 40% 62% at 20% 50%, rgba(0, 163, 255, 0.28) 0%, rgba(0, 229, 255, 0.08) 54%, transparent 82%), radial-gradient(ellipse 40% 62% at 80% 50%, rgba(255, 42, 75, 0.24) 0%, rgba(217, 4, 41, 0.07) 54%, transparent 82%)',
          }}
        />
      </div>

      <CyberAboutSection lang={lang} sectionRef={aboutSectionRef} />

      <CyberPortfolioSection lang={lang} />

      <CyberSkillsSection lang={lang} />

      <CyberServicesSection lang={lang} onNavigate={handleNavigate} />

      <CyberResumeSection lang={lang} onNavigate={handleNavigate} />

      <CyberContactSection lang={lang} />

      <CyberFooter lang={lang} onNavigate={handleNavigate} />
    </div>
  );
};
