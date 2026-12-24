import React from 'react';
import { ArrowUpRight, Briefcase, Cpu, FileText, Home, Mail, User } from 'lucide-react';
import { SITE_COPY, type SiteLanguage } from '../utils/i18n';

interface FixedGlassHeaderProps {
  visible: boolean;
  lang: SiteLanguage;
  onChangeLanguage: (nextLang: SiteLanguage) => void;
  activeSectionId: string;
  onNavigate: (selector: string) => void;
}

const MOBILE_ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  home: Home,
  'about-us': User,
  portfolio: Briefcase,
  skills: Cpu,
  resume: FileText,
};

/**
 * Unified borderless Apple Liquid Glass navigation header:
 * - At Hero top (`!visible`): Backgroundless, clean transparent navigation with zero borders.
 * - Scrolled past Hero (`visible`): Translucent, borderless smoked liquid glass capsule
 *   with soft milky active pill & specular top inset light, paired with a borderless mobile bottom dock.
 */
export const FixedGlassHeader: React.FC<FixedGlassHeaderProps> = ({
  visible,
  lang,
  onChangeLanguage,
  activeSectionId,
  onNavigate,
}) => {
  const copy = SITE_COPY[lang].nav;

  const handleNavClick = (
    href: string,
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <div
      dir="ltr"
      data-testid="fixed-glass-header"
      data-visible={visible ? 'true' : 'false'}
      data-glass={visible ? 'true' : 'false'}
      className="pointer-events-none fixed inset-x-0 top-3 z-[80] px-4 sm:top-4 sm:px-6 lg:px-10"
    >
      {/* Unified Desktop Header: Zero-border transparent -> Borderless Apple Liquid Glass when scrolled */}
      <header
        className={`pointer-events-auto mx-auto hidden h-[64px] w-full max-w-[1620px] items-center justify-between gap-4 border-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:flex ${
          visible
            ? 'cyber-glass-bar rounded-full px-5 backdrop-blur-[28px] backdrop-saturate-[1.72] lg:px-7'
            : 'bg-transparent px-1 lg:px-2'
        }`}
      >
        {/* Left: Brand Emblem + Subtitle */}
        <a
          href="#home"
          onClick={(e) => handleNavClick('#home', e)}
          aria-label={copy.homeAria}
          className="group flex shrink-0 items-center gap-3 border-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00A3FF]"
        >
          <div className="relative flex h-[40px] w-[32px] shrink-0 items-center justify-center">
            <img
              src="/assets/hero-logo-mrjs1.png"
              alt="MR.JS1"
              referrerPolicy="no-referrer"
              className="h-full w-auto object-contain mix-blend-screen brightness-110 contrast-125 drop-shadow-[0_0_10px_rgba(0,163,255,0.35)] transition-transform duration-200 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col">
            <span
              className="text-[15.5px] font-bold leading-none tracking-[0.14em] text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              MR.<span className="text-[#00E5FF]">JS1</span>
            </span>
            <span
              className="mt-1 text-[9.5px] font-medium tracking-[0.16em] text-white/60"
              style={{ fontFamily: 'var(--font-mono-cyber)' }}
            >
              {copy.brandSubtitle}
            </span>
          </div>
        </a>

        {/* Center: Borderless nav links + soft milky translucent pill on active item */}
        <nav
          aria-label="Primary Portfolio Navigation"
          className="flex items-center gap-1.5 border-0 lg:gap-3"
        >
          {copy.items.map((item) => {
            const isActive = item.id === activeSectionId;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(item.href, e)}
                className={`group relative flex shrink-0 items-center gap-1.5 rounded-full border-0 px-4 py-2 whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF] ${
                  visible
                    ? isActive
                      ? 'bg-white/[0.13] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                      : 'bg-transparent text-white/72 hover:bg-white/[0.06] hover:text-white'
                    : isActive
                    ? 'text-white'
                    : 'text-white/68 hover:text-white'
                }`}
              >
                <span
                  className={`text-[10px] leading-none tracking-[0.12em] transition-colors ${
                    isActive ? 'text-[#00E5FF]' : 'text-white/40 group-hover:text-white/75'
                  }`}
                  style={{ fontFamily: 'var(--font-mono-cyber)' }}
                >
                  {item.number}
                </span>
                <span
                  className="text-[12.5px] font-medium tracking-[0.08em]"
                  style={{
                    fontFamily:
                      lang === 'fa' ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                  }}
                >
                  {item.label}
                </span>
                {!visible && isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-[#00E5FF] to-transparent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Borderless EN / FA Liquid Switch + Borderless Frosted Contact Action */}
        <div className="flex shrink-0 items-center gap-3">
          <div
            data-testid="lang-toggle"
            role="group"
            aria-label="Language switch"
            className={`inline-flex items-center rounded-full border-0 p-1 transition-all duration-300 ${
              visible
                ? 'bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl'
                : 'bg-white/[0.05] backdrop-blur-sm'
            }`}
            style={{ fontFamily: 'var(--font-mono-cyber)' }}
          >
            <button
              type="button"
              data-testid="lang-btn-en"
              onClick={() => onChangeLanguage('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-full border-0 px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.1em] transition-all duration-200 ${
                lang === 'en'
                  ? 'bg-white/[0.22] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.32)]'
                  : 'bg-transparent text-white/68 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              data-testid="lang-btn-fa"
              onClick={() => onChangeLanguage('fa')}
              aria-pressed={lang === 'fa'}
              className={`rounded-full border-0 px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.04em] transition-all duration-200 ${
                lang === 'fa'
                  ? 'bg-white/[0.22] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.32)]'
                  : 'bg-transparent text-white/68 hover:text-white'
              }`}
            >
              FA
            </button>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleNavClick('#contact', e)}
            aria-label={copy.contactCta}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border-0 px-4.5 py-2 text-[11.5px] font-medium tracking-[0.12em] text-white transition-all duration-300 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF] ${
              visible
                ? 'cyber-header-cta'
                : 'bg-white/[0.06] hover:bg-white/[0.13]'
            }`}
          >
            <span className="cyber-pill__sheen" aria-hidden="true" />
            <span
              className="relative z-[1]"
              style={{
                fontFamily:
                  lang === 'fa' ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
              }}
            >
              {copy.contactCta}
            </span>
            <ArrowUpRight
              className="relative z-[1] h-3.5 w-3.5 text-[#00E5FF]"
              strokeWidth={2.2}
              aria-hidden="true"
            />
          </a>
        </div>
      </header>

      {/* Mobile Top Bar (< md): Zero borders */}
      <div className="flex w-full items-center justify-between md:hidden">
        <a
          href="#home"
          onClick={(e) => handleNavClick('#home', e)}
          aria-label={copy.homeAria}
          className={`flex items-center gap-2 border-0 transition-all duration-300 ${
            visible ? 'pointer-events-none -translate-y-2 opacity-0' : 'pointer-events-auto opacity-100'
          }`}
        >
          <img
            src="/assets/hero-logo-mrjs1.png"
            alt="MR.JS1"
            referrerPolicy="no-referrer"
            className="h-8 w-auto object-contain mix-blend-screen brightness-110 contrast-125"
          />
          <span
            className="text-[14px] font-bold tracking-[0.14em] text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            MR.<span className="text-[#00E5FF]">JS1</span>
          </span>
        </a>

        <div
          data-testid="mobile-floating-lang"
          className={`pointer-events-auto flex items-center rounded-full border-0 p-1 transition-all duration-300 ${
            visible
              ? 'bg-black/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-2xl'
              : 'bg-white/[0.05] backdrop-blur-sm'
          }`}
          style={{ fontFamily: 'var(--font-mono-cyber)' }}
        >
          <button
            type="button"
            onClick={() => onChangeLanguage('en')}
            aria-pressed={lang === 'en'}
            className={`rounded-full border-0 px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] transition-all ${
              lang === 'en' ? 'bg-white/[0.22] text-white' : 'text-white/75'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => onChangeLanguage('fa')}
            aria-pressed={lang === 'fa'}
            className={`rounded-full border-0 px-2.5 py-1 text-[10px] font-semibold tracking-[0.04em] transition-all ${
              lang === 'fa' ? 'bg-white/[0.22] text-white' : 'text-white/75'
            }`}
          >
            FA
          </button>
        </div>
      </div>

      {/* Mobile Fixed Borderless Translucent Liquid Glass Bottom Dock (< md, <= 7.5% viewport height) */}
      <nav
        data-testid="mobile-bottom-nav"
        data-visible={visible ? 'true' : 'false'}
        aria-label="Mobile Bottom Navigation"
        aria-hidden={!visible}
        className={`cyber-mobile-dock fixed inset-x-3 bottom-3 z-[85] grid h-[60px] grid-cols-6 items-center rounded-[26px] border-0 px-1 backdrop-blur-[28px] backdrop-saturate-[1.72] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          visible
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-8 opacity-0'
        }`}
      >
        {copy.items.slice(0, 5).map((item) => {
          const isActive = item.id === activeSectionId;
          const IconComponent = MOBILE_ICONS[item.id] || Home;
          return (
            <a
              key={item.id}
              href={item.href}
              tabIndex={visible ? 0 : -1}
              onClick={(e) => handleNavClick(item.href, e)}
              className={`relative flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-[20px] border-0 px-1 transition-all duration-200 ${
                isActive
                  ? 'bg-white/[0.15] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              <IconComponent className="h-[18px] w-[18px]" strokeWidth={2} />
              <span
                className="max-w-full truncate text-[9.5px] font-medium leading-none"
                style={{
                  fontFamily:
                    lang === 'fa' ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                }}
              >
                {item.label}
              </span>
            </a>
          );
        })}

        <a
          href="#contact"
          tabIndex={visible ? 0 : -1}
          onClick={(e) => handleNavClick('#contact', e)}
          className={`relative flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-[20px] border-0 px-1 transition-all duration-200 ${
            activeSectionId === 'contact'
              ? 'bg-white/[0.15] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
              : 'text-white/70 hover:text-white'
          }`}
        >
          <Mail className="h-[18px] w-[18px]" strokeWidth={2} />
          <span
            className="max-w-full truncate text-[9.5px] font-medium leading-none"
            style={{
              fontFamily:
                lang === 'fa' ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
            }}
          >
            {copy.mobileContact}
          </span>
        </a>
      </nav>
    </div>
  );
};
