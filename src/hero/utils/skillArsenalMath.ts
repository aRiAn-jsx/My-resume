import type { SkillItem } from './skillsData';

export interface SpatialCardTransform {
  x: number;
  y: number;
  z: number;
  rotateY: number;
  scale: number;
  opacity: number;
  zIndex: number;
  blurPx: number;
  visible: boolean;
  /** Shortest signed distance from active index (0 = foreground center) */
  offset: number;
}

export interface SkillVisualTheme {
  primary: string;
  secondary: string;
  rgb: string;
  glow: string;
  borderActive: string;
  tone: 'cyan' | 'crimson' | 'steel';
}

export const ARSENAL_CYAN = '#00D9FF';
export const ARSENAL_DEEP_CYAN = '#0077B6';
export const ARSENAL_CRIMSON = '#FF3155';

/**
 * Shortest signed circular offset from `activeIndex` to `index` in a ring of length `total`.
 * Guarantees every card glides along the shortest curved 3D trajectory when switching selection.
 */
export function wrapCircularOffset(
  index: number,
  activeIndex: number,
  total: number
): number {
  if (total <= 1) return 0;
  let diff = (index - activeIndex) % total;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

/**
 * Computes the curved spatial CSS 3D transform for a technology card relative to the active foreground card.
 * Active (offset 0) sits closest to viewer at z = +92px, rotateY = 0deg.
 * Neighbors curve gracefully backward with Y rotation (±15..24deg), depth stepping, soft darkening, and subtle blur.
 */
export function computeSpatialCardTransform(
  offset: number,
  compact = false
): SpatialCardTransform {
  const abs = Math.abs(offset);
  const sign = offset === 0 ? 0 : offset > 0 ? 1 : -1;

  if (abs === 0) {
    return {
      x: 0,
      y: 0,
      z: 92,
      rotateY: 0,
      scale: 1,
      opacity: 1,
      zIndex: 50,
      blurPx: 0,
      visible: true,
      offset,
    };
  }

  const maxVisible = compact ? 2 : 3;
  const xStep = compact ? 158 : 204;
  const xCurve = abs === 1 ? xStep : abs === 2 ? xStep * 1.68 : xStep * 2.16;
  const zStep = abs === 1 ? -46 : abs === 2 ? -136 : abs === 3 ? -224 : -320;
  const rotY = -sign * (abs === 1 ? 19 : abs === 2 ? 26 : 32);
  const yLift = abs === 1 ? 10 : abs === 2 ? 22 : 34;
  const scale = abs === 1 ? 0.87 : abs === 2 ? 0.74 : abs === 3 ? 0.61 : 0.5;
  const opacity = abs === 1 ? 0.88 : abs === 2 ? 0.66 : abs === 3 ? 0.38 : 0;
  const blurPx = abs === 1 ? 0 : abs === 2 ? 0.35 : abs === 3 ? 1.1 : 2.6;

  return {
    x: Number((sign * xCurve).toFixed(1)),
    y: Number(yLift.toFixed(1)),
    z: zStep,
    rotateY: rotY,
    scale,
    opacity,
    zIndex: Math.max(1, 50 - abs * 10),
    blurPx,
    visible: abs <= maxVisible,
    offset,
  };
}

/**
 * Maps every technology onto our restrained obsidian / electric-cyan / crimson optical system.
 * Frontend -> electric cyan; Backend -> crimson; Network & UI Systems -> disciplined cyan/crimson duality.
 */
export function getSkillVisualTheme(skill: SkillItem): SkillVisualTheme {
  if (skill.category === 'backend') {
    return {
      primary: ARSENAL_CRIMSON,
      secondary: '#9E112A',
      rgb: '255, 49, 85',
      glow: 'rgba(255, 49, 85, 0.28)',
      borderActive: 'rgba(255, 49, 85, 0.58)',
      tone: 'crimson',
    };
  }
  if (skill.category === 'infra') {
    if (skill.id === 'ui-ux' || skill.id === 'git-deploy') {
      return {
        primary: '#FF3155',
        secondary: ARSENAL_DEEP_CYAN,
        rgb: '255, 49, 85',
        glow: 'rgba(255, 49, 85, 0.22)',
        borderActive: 'rgba(255, 49, 85, 0.48)',
        tone: 'crimson',
      };
    }
    return {
      primary: ARSENAL_CYAN,
      secondary: ARSENAL_DEEP_CYAN,
      rgb: '0, 217, 255',
      glow: 'rgba(0, 217, 255, 0.24)',
      borderActive: 'rgba(0, 217, 255, 0.5)',
      tone: 'steel',
    };
  }
  return {
    primary: ARSENAL_CYAN,
    secondary: ARSENAL_DEEP_CYAN,
    rgb: '0, 217, 255',
    glow: 'rgba(0, 217, 255, 0.28)',
    borderActive: 'rgba(0, 217, 255, 0.58)',
    tone: 'cyan',
  };
}

/**
 * Clamped natural pointer parallax for the 3D card universe stage.
 * Strictly capped to rotateX ±3deg, rotateY ±5deg, subtle XY shift.
 */
export function computeUniverseParallax(normX: number, normY: number): {
  rotateX: number;
  rotateY: number;
  shiftX: number;
  shiftY: number;
} {
  const cx = Math.max(-1, Math.min(1, Number.isFinite(normX) ? normX : 0));
  const cy = Math.max(-1, Math.min(1, Number.isFinite(normY) ? normY : 0));
  const rx = Number((-cy * 3).toFixed(3));
  const ry = Number((cx * 5).toFixed(3));
  const sx = Number((cx * 8).toFixed(2));
  const sy = Number((cy * 5).toFixed(2));
  return {
    rotateX: rx === 0 ? 0 : rx,
    rotateY: ry === 0 ? 0 : ry,
    shiftX: sx === 0 ? 0 : sx,
    shiftY: sy === 0 ? 0 : sy,
  };
}

/**
 * Formats zero-padded 2-digit indices with localized Persian digits when `isFa` is true.
 */
const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function formatArsenalNumber(value: number | string, isFa: boolean): string {
  const raw = String(value);
  if (!isFa) return raw;
  return raw.replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}
