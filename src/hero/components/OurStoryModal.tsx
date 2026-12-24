import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { SITE_COPY, type SiteLanguage } from '../utils/i18n';

interface OurStoryModalProps {
  isOpen: boolean;
  lang: SiteLanguage;
  onClose: () => void;
  onNavigateSection: (selector: string) => void;
}

export const OurStoryModal: React.FC<OurStoryModalProps> = ({
  isOpen,
  lang,
  onClose,
  onNavigateSection,
}) => {
  const copy = SITE_COPY[lang].storyModal;
  const isFa = lang === 'fa';

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      data-testid="our-story-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="our-story-modal-title"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#030305]/85 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        dir={isFa ? 'rtl' : 'ltr'}
        className="relative w-full max-w-[700px] overflow-hidden rounded-2xl border border-white/15 bg-[#070910] p-6 text-white shadow-[0_24px_80px_rgba(0,0,0,0.85),-18px_0_48px_-18px_rgba(0,163,255,0.35),18px_0_48px_-18px_rgba(255,42,75,0.35)] sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#00E5FF]"
              style={{
                fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
              }}
            >
              {copy.eyebrow}
            </p>
            <h3
              id="our-story-modal-title"
              className="mt-2.5 text-[24px] font-bold leading-snug tracking-[-0.015em] text-white sm:text-[30px]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {copy.titlePrefix}
              <span className="text-[#00E5FF]">{copy.titleHighlight}</span>
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeAria}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-white/35 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
          >
            <X className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>

        <p
          className="mt-5 text-[15px] leading-[1.75] text-white/78"
          style={{ fontFamily: 'var(--font-sans-cyber)' }}
        >
          {copy.summary}
        </p>

        <div className="mt-6 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
          {copy.milestones.map((item) => (
            <div key={item.period} className="flex flex-col gap-1.5">
              <span
                className="text-[10.5px] tracking-[0.14em] text-[#00E5FF]/90"
                style={{
                  fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                }}
              >
                {item.period}
              </span>
              <h4 className="text-[15px] font-semibold text-white">{item.title}</h4>
              <p className="text-[13px] leading-[1.65] text-white/68">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigateSection('#portfolio');
            }}
            className="rounded-full border border-white/15 px-5 py-2.5 text-[12px] font-medium tracking-[0.1em] text-white/85 transition-colors hover:border-white/35 hover:text-white"
            style={{
              fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
            }}
          >
            {copy.worksBtn}
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigateSection('#contact');
            }}
            className="cyber-pill inline-flex items-center gap-2 px-6 py-2.5 text-[12px] font-medium tracking-[0.1em] text-white"
            style={{
              fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
            }}
          >
            <span>{copy.contactBtn}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
