export interface LivingGlassPointerState {
  /** Normalized cursor X in [0, 100] percent for radial specular & border mask */
  xPct: number;
  /** Normalized cursor Y in [0, 100] percent for radial specular & border mask */
  yPct: number;
  /** Subtle 3D rotateX tilt in degrees (clamped to [-maxTiltDeg, maxTiltDeg]) */
  rx: number;
  /** Subtle 3D rotateY tilt in degrees (clamped to [-maxTiltDeg, maxTiltDeg]) */
  ry: number;
  /** Independent 3D illustration horizontal parallax in px */
  parallaxX: number;
  /** Independent 3D illustration vertical parallax in px */
  parallaxY: number;
  /** Illumination angle in degrees for subtle directional edge sheen */
  edgeAngleDeg: number;
}

export const LIVING_GLASS_REST: LivingGlassPointerState = {
  xPct: 50,
  yPct: 50,
  rx: 0,
  ry: 0,
  parallaxX: 0,
  parallaxY: 0,
  edgeAngleDeg: 135,
};

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

/**
 * Computes pointer-reactive liquid glass tilt, specular coordinates,
 * and independent 3D illustration parallax without mutating the DOM.
 */
export function computeLivingGlassPointer(
  localX: number,
  localY: number,
  width: number,
  height: number,
  maxTiltDeg = 3,
  maxParallaxPx = 10
): LivingGlassPointerState {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return LIVING_GLASS_REST;
  }

  const nx = clamp(localX / width, 0, 1);
  const ny = clamp(localY / height, 0, 1);
  const dx = (nx - 0.5) * 2; // [-1, 1]
  const dy = (ny - 0.5) * 2; // [-1, 1]

  const rx = Number((-dy * maxTiltDeg).toFixed(3));
  const ry = Number((dx * maxTiltDeg).toFixed(3));
  const parallaxX = Number((dx * maxParallaxPx).toFixed(2));
  const parallaxY = Number((dy * (maxParallaxPx * 0.85)).toFixed(2));
  const edgeAngleDeg = Number(
    (((Math.atan2(dy, dx) * 180) / Math.PI) + 180).toFixed(1)
  );

  return {
    xPct: Number((nx * 100).toFixed(2)),
    yPct: Number((ny * 100).toFixed(2)),
    rx,
    ry,
    parallaxX,
    parallaxY,
    edgeAngleDeg,
  };
}

/**
 * Computes subtle magnetic cursor pull for the liquid-glass CTA arrow.
 */
export function computeCtaArrowPull(
  localX: number,
  localY: number,
  width: number,
  height: number,
  maxOffsetPx = 3.5
): { x: number; y: number } {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return { x: 0, y: 0 };
  }
  const dx = clamp((localX / width - 0.5) * 2, -1, 1);
  const dy = clamp((localY / height - 0.5) * 2, -1, 1);
  return {
    x: Number((dx * maxOffsetPx).toFixed(2)),
    y: Number((dy * maxOffsetPx).toFixed(2)),
  };
}
