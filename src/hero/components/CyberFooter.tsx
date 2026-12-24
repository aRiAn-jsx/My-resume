import React from 'react';
import { ArrowUp } from 'lucide-react';
import { SITE_COPY, type SiteLanguage } from '../utils/i18n';
import { SECTIONS_COPY } from '../utils/portfolioSectionsData';

interface CyberFooterProps {
  lang: SiteLanguage;
  onNavigate: (selector: string) => void;
}

/**
 * Quiet, minimal site footer matching the obsidian dark canvas.
 * Contains only real navigation links, brand tagline, copyright, and back-to-top action.
 */
export const CyberFooter: React.FC<CyberFooterProps> = ({ lang, onNavigate }) => {
  const isFa = lang === 'fa';
  const copy = SECTIONS_COPY[lang].footer;
  const navItems = SITE_COPY[lang].nav.items;

  return (
    <footer
      dir={isFa ? 'rtl' : 'ltr'}
      className="relative w-full border-t border-white/[0.08] bg-[#030305] px-5 pb-24 pt-10 text-white sm:px-8 md:pb-10 lg:px-12"
    >
      <div className="mx-auto flex w-full max-w-[1620px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p
            className="text-[15px] font-bold tracking-[0.12em] text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            MR.<span className="text-[#00E5FF]">JS1</span>
          </p>
          <p
            className="mt-1 text-[13px] text-white/55"
            style={{ fontFamily: 'var(--font-sans-cyber)' }}
          >
            {copy.tagline}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-white/65"
          style={{ fontFamily: 'var(--font-sans-cyber)' }}
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.href);
              }}
              className="whitespace-nowrap transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => onNavigate('#home')}
          className="inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.04] px-4 py-2 text-[12.5px] font-medium text-white/80 transition-colors hover:border-white/[0.28] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
          style={{ fontFamily: 'var(--font-sans-cyber)' }}
        >
          <span>{copy.backToTop}</span>
          <ArrowUp className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <div className="mx-auto mt-8 max-w-[1620px] border-t border-white/[0.06] pt-5">
        <p
          className="text-[12.5px] text-white/48"
          style={{ fontFamily: 'var(--font-sans-cyber)' }}
        >
          {copy.copyright}
        </p>
      </div>
    </footer>
  );
};
