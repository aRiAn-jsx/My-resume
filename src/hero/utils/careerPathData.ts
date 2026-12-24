import type { SiteLanguage } from './i18n';
import {
  EDUCATION_ENTRIES,
  EXPERIENCE_ENTRIES,
  type TimelineEntry,
} from './portfolioSectionsData';

export type MilestoneCategory = 'education' | 'experience';
export type MilestoneSide = 'left' | 'right';
export type MilestoneStatus = 'upcoming' | 'active' | 'completed';

export interface CareerMilestone {
  entry: TimelineEntry;
  category: MilestoneCategory;
  side: MilestoneSide;
  accent: string;
  accentRgb: string;
  order: number;
  /** Y coordinate inside the desktop center spine SVG (viewBox 0 0 260 1800) */
  anchorY: number;
  /** X coordinate of the milestone node sitting directly on the winding white spine */
  anchorX: number;
  /** Normalized scroll progress [0..1] fallback when SVG DOM metrics aren't mounted yet */
  triggerProgress: number;
  /** Smooth cubic-Bezier white branch connecting the central spine node to the card edge */
  branchPath: string;
  /** Tiny directional arrowhead tip at the card edge */
  arrowPoints: string;
}

export const PATH_SVG_WIDTH = 260;
export const PATH_SVG_HEIGHT = 1800;
export const PATH_CENTER_X = 130;
export const PATH_START_Y = 34;
export const PATH_END_Y = 1756;

const CYAN_HEX = '#00D9FF';
const CYAN_RGB = '0, 217, 255';
const CRIMSON_HEX = '#FF3155';
const CRIMSON_RGB = '255, 49, 85';

function findEntry(list: ReadonlyArray<TimelineEntry>, id: string): TimelineEntry {
  const match = list.find((item) => item.id === id);
  if (!match) {
    throw new Error(`Missing timeline entry: ${id}`);
  }
  return match;
}

/**
 * Single graceful serpentine (winding) luminous white spine running top-to-bottom.
 * Every milestone node sits mathematically ON one of the cubic-Bezier segment endpoints
 * so zero pixel gap can ever appear between the spine and its branch.
 */
export const WINDING_SPINE_PATH = [
  'M 130 34',
  // Spark -> exp-frontend (164, 210)
  'C 122 96, 174 142, 164 210',
  // exp-frontend -> edu-diploma (94, 470)
  'C 150 302, 108 378, 94 470',
  // edu-diploma -> edu-network (102, 730)
  'C 76 568, 128 634, 102 730',
  // edu-network -> exp-backend (168, 990)
  'C 80 822, 184 894, 168 990',
  // exp-backend -> edu-bsc (96, 1250)
  'C 150 1088, 112 1152, 96 1250',
  // edu-bsc -> exp-fullstack (162, 1510)
  'C 76 1352, 182 1412, 162 1510',
  // exp-fullstack -> finale horizon above silhouette (130, 1756)
  'C 146 1612, 130 1678, 130 1756',
].join(' ');

function buildBranchGeometry(anchorX: number, anchorY: number, side: MilestoneSide) {
  if (side === 'right') {
    const endX = PATH_SVG_WIDTH - 4;
    const midX = anchorX + (endX - anchorX) * 0.52;
    const branchPath = `M ${anchorX} ${anchorY} C ${midX} ${anchorY - 12}, ${midX + 18} ${anchorY + 6}, ${endX - 6} ${anchorY}`;
    const arrowPoints = `${endX},${anchorY} ${endX - 9},${anchorY - 4.5} ${endX - 9},${anchorY + 4.5}`;
    return { branchPath, arrowPoints };
  }
  const endX = 4;
  const midX = anchorX - (anchorX - endX) * 0.52;
  const branchPath = `M ${anchorX} ${anchorY} C ${midX} ${anchorY - 12}, ${midX - 18} ${anchorY + 6}, ${endX + 6} ${anchorY}`;
  const arrowPoints = `${endX},${anchorY} ${endX + 9},${anchorY - 4.5} ${endX + 9},${anchorY + 4.5}`;
  return { branchPath, arrowPoints };
}

/**
 * Chronological ordering of all 6 existing résumé entries (2017 -> Present).
 * RIGHT = Work Experience (cyan #00D9FF).
 * LEFT = Education & Certifications (crimson #FF3155).
 * Content is passed straight from EDUCATION_ENTRIES / EXPERIENCE_ENTRIES verbatim.
 */
export const CAREER_MILESTONES: ReadonlyArray<CareerMilestone> = [
  {
    entry: findEntry(EXPERIENCE_ENTRIES, 'exp-frontend'),
    category: 'experience',
    side: 'right',
    accent: CYAN_HEX,
    accentRgb: CYAN_RGB,
    order: 1,
    anchorX: 164,
    anchorY: 210,
    triggerProgress: 0.11,
    ...buildBranchGeometry(164, 210, 'right'),
  },
  {
    entry: findEntry(EDUCATION_ENTRIES, 'edu-diploma'),
    category: 'education',
    side: 'left',
    accent: CRIMSON_HEX,
    accentRgb: CRIMSON_RGB,
    order: 2,
    anchorX: 94,
    anchorY: 470,
    triggerProgress: 0.26,
    ...buildBranchGeometry(94, 470, 'left'),
  },
  {
    entry: findEntry(EDUCATION_ENTRIES, 'edu-network'),
    category: 'education',
    side: 'left',
    accent: CRIMSON_HEX,
    accentRgb: CRIMSON_RGB,
    order: 3,
    anchorX: 102,
    anchorY: 730,
    triggerProgress: 0.41,
    ...buildBranchGeometry(102, 730, 'left'),
  },
  {
    entry: findEntry(EXPERIENCE_ENTRIES, 'exp-backend'),
    category: 'experience',
    side: 'right',
    accent: CYAN_HEX,
    accentRgb: CYAN_RGB,
    order: 4,
    anchorX: 168,
    anchorY: 990,
    triggerProgress: 0.56,
    ...buildBranchGeometry(168, 990, 'right'),
  },
  {
    entry: findEntry(EDUCATION_ENTRIES, 'edu-bsc'),
    category: 'education',
    side: 'left',
    accent: CRIMSON_HEX,
    accentRgb: CRIMSON_RGB,
    order: 5,
    anchorX: 96,
    anchorY: 1250,
    triggerProgress: 0.71,
    ...buildBranchGeometry(96, 1250, 'left'),
  },
  {
    entry: findEntry(EXPERIENCE_ENTRIES, 'exp-fullstack'),
    category: 'experience',
    side: 'right',
    accent: CYAN_HEX,
    accentRgb: CYAN_RGB,
    order: 6,
    anchorX: 162,
    anchorY: 1510,
    triggerProgress: 0.85,
    ...buildBranchGeometry(162, 1510, 'right'),
  },
];

export const PATH_COPY: Record<
  SiteLanguage,
  {
    conceptTag: string;
    conceptSub: string;
    leftLegend: string;
    rightLegend: string;
    experienceTag: string;
    educationTag: string;
    finaleLine: string;
    finaleSpan: string;
  }
> = {
  en: {
    conceptTag: 'ONE JOURNEY. TWO DIMENSIONS.',
    conceptSub: 'Scroll to trace every chapter from the first line of code to today.',
    leftLegend: 'Education & Certifications',
    rightLegend: 'Work Experience',
    experienceTag: 'Experience',
    educationTag: 'Education',
    finaleLine: 'The path continues',
    finaleSpan: '2017 — Present',
  },
  fa: {
    conceptTag: 'یک مسیر. دو بُعد.',
    conceptSub: 'با اسکرول، فصل‌به‌فصل از اولین خط کد تا امروز را دنبال کنید.',
    leftLegend: 'تحصیلات و مدارک تخصصی',
    rightLegend: 'تجربه کاری',
    experienceTag: 'تجربه کاری',
    educationTag: 'تحصیلات و مدرک',
    finaleLine: 'مسیر همچنان ادامه دارد',
    finaleSpan: '۱۳۹۶ — اکنون',
  },
};

export function clampProgress(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Derives milestone display status from the normalized spine scroll progress.
 */
export function computeMilestoneStatus(
  progress: number,
  triggerProgress: number,
  activeWindow = 0.14
): MilestoneStatus {
  const p = clampProgress(progress);
  if (p < triggerProgress - 0.015) return 'upcoming';
  if (p <= triggerProgress + activeWindow) return 'active';
  return 'completed';
}

/**
 * Computes a refined, subtle 3D tilt clamped to ±maxDeg so smoked-glass cards
 * react organically without distorting Persian/English typography.
 */
export function computePathCardTilt(
  normX: number,
  normY: number,
  maxDeg = 2.0
): { rotateX: number; rotateY: number } {
  const cx = Math.max(-1, Math.min(1, Number.isFinite(normX) ? normX : 0));
  const cy = Math.max(-1, Math.min(1, Number.isFinite(normY) ? normY : 0));
  const rawX = -cy * maxDeg;
  const rawY = cx * maxDeg;
  const rotateX = Number(rawX.toFixed(3));
  const rotateY = Number(rawY.toFixed(3));
  return {
    rotateX: rotateX === 0 ? 0 : rotateX,
    rotateY: rotateY === 0 ? 0 : rotateY,
  };
}

/**
 * Computes arrow rotation angle in degrees from two closely spaced SVG points.
 */
export function computeTangentAngleDeg(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (dx === 0 && dy === 0) return 90;
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}
