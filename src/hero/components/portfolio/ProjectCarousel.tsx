import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { SiteLanguage } from '../../utils/i18n';
import type { ProjectWorkItem } from '../../utils/portfolioData';
import { getProjectScene, type ProjectScene } from '../../utils/projectSceneData';

interface ProjectCarouselProps {
  projects: readonly ProjectWorkItem[];
  activeIndex: number;
  activeScene: ProjectScene;
  lang: SiteLanguage;
  selectedHeading: string;
  itemsCountLabel: string;
  trackRef: React.RefObject<HTMLDivElement | null>;
  getAssetSrc: (project: ProjectWorkItem) => string;
  onSelect: (index: number) => void;
}

const ThumbnailImage: React.FC<{
  project: ProjectWorkItem;
  title: string;
  src: string;
  priority: boolean;
}> = ({ project, title, src, priority }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className="flex h-full w-full items-end p-2.5"
        style={{ background: project.sectionTheme.sectionGradient }}
      >
        <span className="truncate text-[10px] font-bold text-white">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={title}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      draggable={false}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
    />
  );
};

/**
 * Interactive bottom horizontal project carousel.
 * Active thumbnail elevates gently with a thin glowing project-colored border and
 * indicator bar; inactive thumbnails stay clearly recognizable with restrained contrast.
 */
export const ProjectCarousel: React.FC<ProjectCarouselProps> = ({
  projects,
  activeIndex,
  activeScene,
  lang,
  selectedHeading,
  itemsCountLabel,
  trackRef,
  getAssetSrc,
  onSelect,
}) => {
  const isFa = lang === 'fa';

  return (
    <div className="workspace-carousel relative z-30 mx-auto w-full max-w-[1620px] px-5 pb-2.5 sm:px-8 lg:px-12">
      {/* Slim carousel header label */}
      <div className="mb-2 flex items-center justify-between gap-4">
        <div
          className="flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.18em] sm:text-[11px]"
          style={{
            fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
          }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full transition-colors duration-700"
            style={{
              backgroundColor: activeScene.accentColor,
              boxShadow: `0 0 8px rgba(${activeScene.accentRgb}, 0.8)`,
            }}
            aria-hidden="true"
          />
          <span className="text-white/88">{selectedHeading}</span>
          <ArrowRight
            className={`h-3 w-3 text-white/45 ${isFa ? 'rotate-180' : ''}`}
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <span className="tabular-nums text-white/48">{itemsCountLabel}</span>
        </div>

        {/* Minimal dot pagination indicator on mobile/desktop */}
        <div aria-hidden="true" className="hidden items-center gap-1.5 sm:flex">
          {projects.map((proj, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <span
                key={proj.id}
                className="h-1 rounded-full transition-all duration-300"
                style={{
                  width: isCurrent ? '20px' : '6px',
                  backgroundColor: isCurrent
                    ? activeScene.accentColor
                    : 'rgba(255,255,255,0.2)',
                  boxShadow: isCurrent
                    ? `0 0 8px rgba(${activeScene.accentRgb}, 0.75)`
                    : 'none',
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Horizontal 6-card thumbnail row (swipeable on mobile/tablet, crisp 6-col grid on desktop) */}
      <div
        ref={trackRef}
        data-testid="portfolio-carousel-track"
        className="no-scrollbar grid grid-flow-col auto-cols-[68%] snap-x snap-mandatory gap-3 overflow-x-auto pb-2 pt-2 sm:auto-cols-[40%] md:auto-cols-[30%] lg:grid-flow-row lg:grid-cols-6 lg:auto-cols-auto lg:overflow-visible"
      >
        {projects.map((project, idx) => {
          const isActive = idx === activeIndex;
          const title = project.title[lang];
          const cardScene = getProjectScene(project.id);

          return (
            <button
              key={project.id}
              type="button"
              data-card-index={idx}
              data-active={isActive ? 'true' : 'false'}
              data-testid={`portfolio-card-${project.id}`}
              onClick={() => onSelect(idx)}
              aria-pressed={isActive}
              aria-label={`${project.index} / ${title}`}
              style={
                isActive
                  ? {
                      borderColor: `rgba(${cardScene.accentRgb}, 0.78)`,
                      boxShadow: `0 18px 34px -12px rgba(0,0,0,0.92), 0 0 22px -8px rgba(${cardScene.accentRgb}, 0.52), inset 0 1px 0 rgba(255,255,255,0.18)`,
                    }
                  : {
                      borderColor: 'rgba(255,255,255,0.09)',
                    }
              }
              className={`portfolio-carousel-card group relative flex snap-center cursor-pointer flex-col overflow-hidden rounded-[12px] border bg-[#0A0E17]/82 p-1.5 text-left backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 ${
                isActive
                  ? 'portfolio-card-active -translate-y-1.5 opacity-100'
                  : 'opacity-68 hover:-translate-y-0.5 hover:opacity-95'
              }`}
            >
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden rounded-[8px] transition-[filter] duration-300 ${
                  isActive ? 'brightness-100 contrast-100' : 'brightness-78 contrast-95 group-hover:brightness-95'
                }`}
              >
                <ThumbnailImage
                  project={project}
                  title={title}
                  src={getAssetSrc(project)}
                  priority={idx <= 1}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070B]/52 via-transparent to-transparent"
                />
              </div>

              <div
                className={`mt-1.5 flex items-center justify-between gap-2 px-1 pb-1 ${
                  isFa ? 'text-right' : 'text-left'
                }`}
              >
                <p
                  className="truncate text-[10px] font-semibold uppercase tracking-[0.09em] tabular-nums sm:text-[10.5px]"
                  style={{
                    color: isActive ? '#FFFFFF' : 'rgba(226, 232, 240, 0.72)',
                    fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
                  }}
                >
                  <span
                    style={{
                      color: isActive
                        ? cardScene.accentColor
                        : 'rgba(148, 163, 184, 0.65)',
                    }}
                  >
                    {project.index} /
                  </span>{' '}
                  {title}
                </p>
              </div>

              {/* Thin bottom active indicator */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                }`}
                style={{
                  background: `linear-gradient(90deg, transparent 0%, ${cardScene.accentColor} 30%, ${cardScene.secondaryColor} 72%, transparent 100%)`,
                }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};
