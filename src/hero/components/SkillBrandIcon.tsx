import React from 'react';
import {
  Braces,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Network,
  Server,
  Sparkles,
  Workflow,
} from 'lucide-react';

interface SkillBrandIconProps {
  skillId: string;
  color: string;
  className?: string;
}

/**
 * Clean transparent vector emblems for every core technology so cards never render
 * jagged opaque sticker boxes on obsidian glass surfaces.
 */
export const SkillBrandIcon: React.FC<SkillBrandIconProps> = ({
  skillId,
  color,
  className = 'h-6 w-6',
}) => {
  switch (skillId) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill={color} />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke={color} strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke={color}
            strokeWidth="1.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke={color}
            strokeWidth="1.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.2" stroke={color} strokeWidth="1.6" />
          <path
            d="M8.5 16V8L17.2 18.8"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15.5 8V12.6" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" stroke={color} strokeWidth="1.6" />
          <path
            d="M10.5 10.5V15.3C10.5 16.4 9.7 17 8.6 17C7.8 17 7.3 16.6 7 16.1"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M17 11.4C16.7 10.8 16 10.5 15.2 10.5C14.1 10.5 13.4 11.1 13.4 11.9C13.4 12.8 14.1 13.1 15.3 13.5C16.5 13.9 17.2 14.3 17.2 15.4C17.2 16.4 16.3 17 15.1 17C14 17 13.2 16.5 12.8 15.8"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'typescript':
      return <Braces className={className} style={{ color }} strokeWidth={1.85} aria-hidden="true" />;

    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.5 10.2C7.4 7.7 9.2 6.5 12 6.5C15.7 6.5 16.2 9.2 18.2 9.7C19.6 10 20.8 9.5 21.8 8.3C20.9 10.8 19.1 12 16.3 12C12.6 12 12.1 9.3 10.1 8.8C8.7 8.5 7.5 9 6.5 10.2Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M2.2 15.5C3.1 13 4.9 11.8 7.7 11.8C11.4 11.8 11.9 14.5 13.9 15C15.3 15.3 16.5 14.8 17.5 13.6C16.6 16.1 14.8 17.3 12 17.3C8.3 17.3 7.8 14.6 5.8 14.1C4.4 13.8 3.2 14.3 2.2 15.5Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'bootstrap':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" stroke={color} strokeWidth="1.6" />
          <path
            d="M9 16.2V7.8H12.8C14.2 7.8 15.1 8.5 15.1 9.7C15.1 10.7 14.4 11.4 13.4 11.6C14.7 11.8 15.5 12.6 15.5 13.9C15.5 15.4 14.5 16.2 12.8 16.2H9Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M9.3 11.7H12.9" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'php':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="9.5" ry="5.5" stroke={color} strokeWidth="1.6" />
          <path
            d="M6.4 14.4V9.8H8.3C9.2 9.8 9.7 10.3 9.7 11.1C9.7 11.9 9.2 12.4 8.3 12.4H6.6"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.2 13.6V9.2M11.2 11.4H13.3C14 11.4 14.4 11.8 14.4 12.5V13.6"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 14.4V9.8H17.8C18.7 9.8 19.2 10.3 19.2 11.1C19.2 11.9 18.7 12.4 17.8 12.4H16.2"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'laravel':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 7.5L8.2 5L12.4 7.5V14.8L16.2 12.6L20 14.8L12.4 19.2L4 14.4V7.5Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M4 7.5L8.2 9.9L12.4 7.5" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M8.2 9.9V16.8" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'databases':
      return <Database className={className} style={{ color }} strokeWidth={1.8} aria-hidden="true" />;

    case 'rest-apis':
      return <Workflow className={className} style={{ color }} strokeWidth={1.8} aria-hidden="true" />;

    case 'gsap':
      return <Sparkles className={className} style={{ color }} strokeWidth={1.8} aria-hidden="true" />;

    case 'ui-ux':
      return <Layers className={className} style={{ color }} strokeWidth={1.8} aria-hidden="true" />;

    case 'network':
      return <Network className={className} style={{ color }} strokeWidth={1.8} aria-hidden="true" />;

    case 'git-deploy':
      return <GitBranch className={className} style={{ color }} strokeWidth={1.8} aria-hidden="true" />;

    default:
      return skillId.includes('server') ? (
        <Server className={className} style={{ color }} strokeWidth={1.8} aria-hidden="true" />
      ) : (
        <Cpu className={className} style={{ color }} strokeWidth={1.8} aria-hidden="true" />
      );
  }
};
