export interface LiquidGlassTransform {
  tx: number;
  ty: number;
  rotateX: number;
  rotateY: number;
  cursorXPercent: number;
  cursorYPercent: number;
}

export const LIQUID_GLASS_LIMITS = {
  maxTranslatePx: 4,
  maxRotateDeg: 3,
  pressScale: 0.965,
  entranceDurationSec: 0.85,
  arrowDurationMs: 420,
} as const;

export function clampValue(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Computes bounded magnetic translation (max 4px), subtle 3D perspective tilt (max 3deg),
 * and normalized cursor percentage coordinates for CSS `--lg-x` / `--lg-y` specular highlights.
 */
export function computeLiquidGlassTransform(
  localX: number,
  localY: number,
  width: number,
  height: number
): LiquidGlassTransform {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);

  const normX = clampValue((localX / safeW) * 2 - 1, -1, 1);
  const normY = clampValue((localY / safeH) * 2 - 1, -1, 1);

  return {
    tx: Number((normX * LIQUID_GLASS_LIMITS.maxTranslatePx).toFixed(2)),
    ty: Number((normY * LIQUID_GLASS_LIMITS.maxTranslatePx).toFixed(2)),
    // Top edge cursor tilts top away/toward cleanly within +/-3deg
    rotateX: Number((-normY * LIQUID_GLASS_LIMITS.maxRotateDeg).toFixed(2)),
    rotateY: Number((normX * LIQUID_GLASS_LIMITS.maxRotateDeg).toFixed(2)),
    cursorXPercent: Number((clampValue(localX / safeW, 0, 1) * 100).toFixed(2)),
    cursorYPercent: Number((clampValue(localY / safeH, 0, 1) * 100).toFixed(2)),
  };
}

/**
 * Exact solver for CSS cubic-bezier(0.16, 1, 0.3, 1) so GSAP animates with native Apple spring-out curve.
 */
export function easeLiquidEntrance(x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;

  const p1x = 0.16;
  const p2x = 0.3;
  const p1y = 1;
  const p2y = 1;

  const sampleX = (t: number) => {
    const u = 1 - t;
    return 3 * u * u * t * p1x + 3 * u * t * t * p2x + t * t * t;
  };
  const sampleY = (t: number) => {
    const u = 1 - t;
    return 3 * u * u * t * p1y + 3 * u * t * t * p2y + t * t * t;
  };

  let lo = 0;
  let hi = 1;
  let t = x;
  for (let i = 0; i < 12; i++) {
    t = (lo + hi) * 0.5;
    const est = sampleX(t);
    if (est < x) lo = t;
    else hi = t;
  }
  return sampleY(t);
}

