export interface HeroNavItem {
  id: string;
  number: string;
  label: string;
  href: string;
}

export const HERO_NAV_ITEMS: readonly HeroNavItem[] = [
  { id: 'works', number: '01 /', label: 'WORKS', href: '#portfolio' },
  { id: 'experiments', number: '02 /', label: 'EXPERIMENTS', href: '#resume' },
  { id: 'archive', number: '03 /', label: 'ARCHIVE', href: '#portfolio' },
  { id: 'about', number: '04 /', label: 'ABOUT', href: '#about-us' },
] as const;

const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_[]#<>';

/**
 * Computes a deterministic cyber-decode frame for a target string.
 * Preserves whitespace and punctuation while revealing glyphs left-to-right.
 */
export function computeScrambleFrame(
  target: string,
  progress: number,
  tick: number
): string {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped >= 1) {
    return target;
  }

  const revealCount = Math.floor(clamped * target.length);
  let out = '';

  for (let i = 0; i < target.length; i += 1) {
    const ch = target[i];
    if (ch === ' ' || ch === '/' || ch === ':' || ch === '[' || ch === ']') {
      out += ch;
      continue;
    }

    if (i < revealCount) {
      out += ch;
    } else {
      const idx = Math.abs((i * 17 + tick * 7 + target.charCodeAt(i)) % SCRAMBLE_GLYPHS.length);
      out += SCRAMBLE_GLYPHS[idx];
    }
  }

  return out;
}

/**
 * Formats a Date into zero-padded 24-hour HH:MM string for the HUD clock.
 */
export function formatSystemClock(date: Date): string {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

export interface Point2D {
  x: number;
  y: number;
}

/**
 * Maps cursor coordinates to normalized parallax translation in pixels.
 * Positive depth moves with cursor; negative depth moves opposite cursor.
 */
export function computeParallaxOffset(
  clientX: number,
  clientY: number,
  viewportWidth: number,
  viewportHeight: number,
  depthPx: number
): Point2D {
  if (viewportWidth <= 0 || viewportHeight <= 0) {
    return { x: 0, y: 0 };
  }

  const nx = Math.max(-1, Math.min(1, (clientX / viewportWidth) * 2 - 1));
  const ny = Math.max(-1, Math.min(1, (clientY / viewportHeight) * 2 - 1));

  return {
    x: Number((nx * depthPx).toFixed(2)),
    y: Number((ny * depthPx).toFixed(2)),
  };
}

export interface RectLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Computes clamped magnetic hover pull offset for an interactive button.
 */
export function computeMagneticDelta(
  clientX: number,
  clientY: number,
  rect: RectLike,
  strength = 0.28,
  maxOffset = 14
): Point2D {
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const rawX = (clientX - centerX) * strength;
  const rawY = (clientY - centerY) * strength;

  return {
    x: Number(Math.max(-maxOffset, Math.min(maxOffset, rawX)).toFixed(2)),
    y: Number(Math.max(-maxOffset, Math.min(maxOffset, rawY)).toFixed(2)),
  };
}

export interface SmokeUniformState {
  reveal: number;
  burst: number;
  expansion: number;
  mouseX: number;
  mouseY: number;
}

export const LATERAL_SMOKE_TIMING = {
  revealDuration: 1.85,
  driftDuration: 3.35,
  glowDuration: 2.75,
  initialGlow: 0.25,
  settledGlow: 1.0,
} as const;

/**
 * Returns the initial shader uniform state before the lateral mist entrance triggers.
 * Reduced-motion users immediately see the settled volumetric smoke without motion.
 */
export function createInitialSmokeUniforms(prefersReducedMotion: boolean): SmokeUniformState {
  if (prefersReducedMotion) {
    return { reveal: 1, burst: 1, expansion: 1, mouseX: 0, mouseY: 0 };
  }
  return { reveal: 0, burst: 0, expansion: 0, mouseX: 0, mouseY: 0 };
}

/**
 * Computes normalized lateral mist coverage [0..1] for a given horizontal position [0..1]
 * and expansion progress [0..1], verifying smoke enters strictly from left and right edges.
 */
export function computeLateralMistReach(uvX: number, expansion: number): {
  leftReach: number;
  rightReach: number;
} {
  const x = Math.max(0, Math.min(1, uvX));
  const t = Math.max(0, Math.min(1, expansion));
  const leftEdge = -0.05 + t * 0.65;
  const rightEdge = 1.05 - t * 0.65;

  const leftReach = Number(Math.max(0, Math.min(1, (leftEdge - x) / 0.24 + 1)).toFixed(4));
  const rightReach = Number(Math.max(0, Math.min(1, (x - rightEdge) / 0.24 + 1)).toFixed(4));
  return { leftReach, rightReach };
}

/**
 * Computes WebGL2 canvas backing buffer dimensions capped at DPR <= 1.5 for 60fps performance.
 */
export function computeSmokeResolution(
  cssWidth: number,
  cssHeight: number,
  devicePixelRatio: number,
  isSoftwareGl = false
): { width: number; height: number; dpr: number } {
  const safeW = Math.max(1, cssWidth);
  const safeH = Math.max(1, cssHeight);
  const cappedDpr = Math.min(Math.max(devicePixelRatio || 1, 1), 1.5);
  const effectiveScale = isSoftwareGl ? 0.42 : cappedDpr;

  return {
    width: Math.max(256, Math.floor(safeW * effectiveScale)),
    height: Math.max(160, Math.floor(safeH * effectiveScale)),
    dpr: cappedDpr,
  };
}

/**
 * Normalizes cursor viewport coordinates into [-1, 1] shader space for turbulence/parallax.
 */
export function normalizeSmokeCursor(
  clientX: number,
  clientY: number,
  viewportWidth: number,
  viewportHeight: number
): Point2D {
  if (viewportWidth <= 0 || viewportHeight <= 0) {
    return { x: 0, y: 0 };
  }
  const nx = Math.max(-1, Math.min(1, (clientX / viewportWidth) * 2 - 1));
  const ny = Math.max(-1, Math.min(1, 1 - (clientY / viewportHeight) * 2));
  return {
    x: Number(nx.toFixed(4)),
    y: Number(ny.toFixed(4)),
  };
}

