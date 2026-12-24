import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import type { SiteLanguage } from '../../utils/i18n';
import type { ProjectWorkItem } from '../../utils/portfolioData';
import {
  formatProjectCounter,
  type ProjectScene,
} from '../../utils/projectSceneData';
import { MagneticPillButton } from '../MagneticPillButton';

interface ProjectInformationProps {
  project: ProjectWorkItem;
  scene: ProjectScene;
  totalProjects: number;
  lang: SiteLanguage;
  eyebrowText: string;
  viewLiveCta: string;
  caseStudyAria: string;
  prevAria: string;
  nextAria: string;
  infoGroupRef: React.RefObject<HTMLDivElement | null>;
  titleRef: React.RefObject<HTMLHeadingElement | null>;
  onOpenCaseStudy: () => void;
  onPrev: () => void;
  onNext: () => void;
}

/**
 * Editorial project information column (left on LTR, right on RTL).
 * Displays the project index, bold display title, short description,
 * core technology chips, View Project CTA pill, and Next/Previous controls.
 */
export const ProjectInformation: React.FC<ProjectInformationProps> = ({
  project,
  scene,
  totalProjects,
  lang,
  eyebrowText,
  viewLiveCta,
  caseStudyAria,
  prevAria,
  nextAria,
  infoGroupRef,
  titleRef,
  onOpenCaseStudy,
  onPrev,
  onNext,
}) => {
  const isFa = lang === 'fa';
  const counterLabel = formatProjectCounter(project.index, totalProjects);
  const shortTags = project.stackTags.slice(0, 4);

  return (
    <div
      ref={infoGroupRef}
      className={`workspace-info flex w-full flex-col lg:w-[40%] lg:shrink-0 xl:w-[39%] ${
        isFa ? 'text-right' : 'text-left'
      }`}
    >
      {/* Index counter + category eyebrow + year */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
        <span
          dir="ltr"
          className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] tabular-nums"
          style={{
            color: scene.accentColor,
            fontFamily: 'var(--font-mono-cyber)',
          }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full transition-colors duration-700"
            style={{
              backgroundColor: scene.accentColor,
              boxShadow: `0 0 10px rgba(${scene.accentRgb}, 0.9)`,
            }}
          />
          {counterLabel}
        </span>

        <span className="h-px w-5 bg-white/20 sm:w-6" aria-hidden="true" />

        <p
          data-testid="portfolio-featured-eyebrow"
          className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-white/62 sm:text-[11.5px]"
          style={{
            fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
          }}
        >
          {eyebrowText}
        </p>

        <span
          dir="ltr"
          className="text-[10px] font-medium tracking-[0.14em] text-white/44 tabular-nums"
          style={{ fontFamily: 'var(--font-mono-cyber)' }}
        >
          · {project.year}
        </span>
      </div>

      {/* Large geometric display title */}
      <div className="mt-2.5 overflow-hidden py-0.5">
        <h2
          ref={titleRef}
          data-testid="portfolio-featured-title"
          className="text-[30px] font-black uppercase leading-[1.06] tracking-[-0.02em] text-white sm:text-[42px] xl:text-[52px]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {project.title[lang]}
        </h2>
      </div>

      {/* Concise project description */}
      <p
        className="mt-3 max-w-[460px] text-[13.5px] leading-[1.68] text-white/74 sm:text-[14.5px]"
        style={{ fontFamily: 'var(--font-sans-cyber)' }}
      >
        {project.subtitle[lang]}
      </p>

      {/* Technology chips */}
      <div
        dir="ltr"
        data-testid="portfolio-featured-meta"
        className={`mt-4 flex flex-wrap gap-2 ${isFa ? 'justify-end' : 'justify-start'}`}
      >
        {shortTags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-white/[0.11] bg-[#0B101A]/75 px-2.5 py-1 text-[10.5px] font-medium tracking-[0.06em] text-white/80 backdrop-blur-md transition-colors duration-500"
            style={{
              fontFamily: 'var(--font-mono-cyber)',
              borderColor: `rgba(${scene.accentRgb}, 0.24)`,
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Action row: View Project CTA + Case Study "+" + Next / Previous controls */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <MagneticPillButton
          href={project.liveUrl}
          onClick={(e) => {
            e.preventDefault();
            onOpenCaseStudy();
          }}
          ariaLabel={`${viewLiveCta}: ${project.title[lang]}`}
          className="portfolio-dynamic-pill px-6 py-3 text-[12px] font-semibold tracking-[0.14em] text-white sm:px-7"
        >
          <span
            style={{
              fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
            }}
          >
            {viewLiveCta}
          </span>
          <ArrowUpRight className="h-4 w-4 text-white" strokeWidth={2.2} aria-hidden="true" />
        </MagneticPillButton>

        <button
          type="button"
          data-testid="portfolio-case-study-trigger"
          onClick={onOpenCaseStudy}
          aria-label={`${caseStudyAria}: ${project.title[lang]}`}
          className="group flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-white/[0.06] text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <Plus
            className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90"
            strokeWidth={2}
            aria-hidden="true"
          />
        </button>

        {/* Minimal inline Prev / Next controls */}
        <div
          dir="ltr"
          className={`flex items-center gap-2 ${isFa ? 'mr-auto sm:mr-2' : 'ml-auto sm:ml-2'}`}
        >
          <button
            type="button"
            data-testid="portfolio-prev-btn"
            onClick={onPrev}
            aria-label={prevAria}
            className="workspace-nav-btn flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-[#0B101A]/70 text-white/82 backdrop-blur-md transition-all duration-250 hover:scale-105 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
          <button
            type="button"
            data-testid="portfolio-next-btn"
            onClick={onNext}
            aria-label={nextAria}
            className="workspace-nav-btn flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-[#0B101A]/70 text-white/82 backdrop-blur-md transition-all duration-250 hover:scale-105 hover:text-white"
          >
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
};
