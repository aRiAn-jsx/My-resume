export type CodeTokenTone = 'cyan' | 'crimson' | 'amber' | 'blue' | 'muted';

export interface CodeToken {
  text: string;
  tone: CodeTokenTone;
}

export interface CodeLine {
  tokens: readonly CodeToken[];
}

export interface CodeSkylineTower {
  id: string;
  widthPct: number;
  heightPct: number;
  accent: 'cyan' | 'crimson' | 'amber' | 'blue';
  depthOpacity: number;
  lines: readonly CodeLine[];
}

export interface GridCoordinateMarker {
  id: string;
  label: string;
  positionClass: string;
}

/**
 * Subtle orthographic coordinate markers anchored to background grid intersections.
 */
export const ABOUT_GRID_COORDINATES: readonly GridCoordinateMarker[] = [
  { id: 'tl', label: 'X:004.12 // Y:088.40', positionClass: 'left-6 top-24 hidden lg:block' },
  { id: 'tr', label: 'SEC_04 // 16:9_ORTHO', positionClass: 'right-12 top-24 hidden md:block' },
] as const;

const CODE_SNIPPET_POOL: readonly CodeLine[] = [
  { tokens: [{ text: 'const ', tone: 'crimson' }, { text: 'js', tone: 'cyan' }, { text: '=', tone: 'muted' }, { text: '1', tone: 'amber' }] },
  { tokens: [{ text: 'async ', tone: 'crimson' }, { text: 'fn', tone: 'cyan' }, { text: '()', tone: 'muted' }] },
  { tokens: [{ text: 'return ', tone: 'crimson' }, { text: 'gl', tone: 'cyan' }, { text: '()', tone: 'amber' }] },
  { tokens: [{ text: 'type ', tone: 'blue' }, { text: 'Mind', tone: 'amber' }] },
  { tokens: [{ text: 'await ', tone: 'crimson' }, { text: 'io', tone: 'cyan' }] },
  { tokens: [{ text: 'if(', tone: 'crimson' }, { text: 'ok', tone: 'blue' }, { text: ')', tone: 'muted' }, { text: ' go', tone: 'cyan' }] },
  { tokens: [{ text: 'let ', tone: 'crimson' }, { text: 'v', tone: 'cyan' }, { text: '=', tone: 'muted' }, { text: '60', tone: 'amber' }] },
  { tokens: [{ text: 'gl.', tone: 'blue' }, { text: 'draw', tone: 'cyan' }, { text: '()', tone: 'amber' }] },
  { tokens: [{ text: 'ui', tone: 'cyan' }, { text: '=>', tone: 'blue' }, { text: 'pure', tone: 'amber' }] },
  { tokens: [{ text: 'import ', tone: 'crimson' }, { text: 'JS', tone: 'amber' }] },
  { tokens: [{ text: 'vec3', tone: 'blue' }, { text: '(0)', tone: 'amber' }] },
  { tokens: [{ text: 'while(', tone: 'crimson' }, { text: '1', tone: 'amber' }, { text: ')', tone: 'muted' }] },
  { tokens: [{ text: 'new ', tone: 'crimson' }, { text: 'Map', tone: 'amber' }, { text: '()', tone: 'cyan' }] },
  { tokens: [{ text: 'pipe(', tone: 'blue' }, { text: 'js', tone: 'amber' }, { text: ')', tone: 'blue' }] },
  { tokens: [{ text: 'try{', tone: 'crimson' }, { text: 'run', tone: 'cyan' }, { text: '}', tone: 'muted' }] },
  { tokens: [{ text: '0x00E5', tone: 'cyan' }, { text: 'FF', tone: 'blue' }] },
];

/**
 * Generates deterministic, stepped skyscraper columns of glowing JavaScript code
 * forming a symmetrical-organic architectural skyline emerging strictly vertically
 * from the top of the hooded portrait.
 */
export function buildCodeSkylineTowers(): readonly CodeSkylineTower[] {
  const specs: ReadonlyArray<{
    id: string;
    widthPct: number;
    heightPct: number;
    accent: 'cyan' | 'crimson' | 'amber' | 'blue';
    depthOpacity: number;
    lineCount: number;
    offset: number;
  }> = [
    { id: 't1', widthPct: 9.5, heightPct: 44, accent: 'blue', depthOpacity: 0.62, lineCount: 14, offset: 0 },
    { id: 't2', widthPct: 11, heightPct: 62, accent: 'cyan', depthOpacity: 0.8, lineCount: 19, offset: 3 },
    { id: 't3', widthPct: 12.5, heightPct: 80, accent: 'cyan', depthOpacity: 0.92, lineCount: 25, offset: 6 },
    { id: 't4', widthPct: 14, heightPct: 96, accent: 'cyan', depthOpacity: 1.0, lineCount: 30, offset: 9 },
    { id: 't5', widthPct: 13.5, heightPct: 100, accent: 'amber', depthOpacity: 1.0, lineCount: 32, offset: 2 },
    { id: 't6', widthPct: 12.5, heightPct: 84, accent: 'crimson', depthOpacity: 0.92, lineCount: 26, offset: 11 },
    { id: 't7', widthPct: 11, heightPct: 66, accent: 'crimson', depthOpacity: 0.82, lineCount: 20, offset: 5 },
    { id: 't8', widthPct: 9.5, heightPct: 48, accent: 'crimson', depthOpacity: 0.64, lineCount: 15, offset: 13 },
  ];

  return specs.map((spec) => {
    const lines: CodeLine[] = [];
    for (let i = 0; i < spec.lineCount; i += 1) {
      lines.push(CODE_SNIPPET_POOL[(i + spec.offset) % CODE_SNIPPET_POOL.length]);
    }
    return {
      id: spec.id,
      widthPct: spec.widthPct,
      heightPct: spec.heightPct,
      accent: spec.accent,
      depthOpacity: spec.depthOpacity,
      lines,
    };
  });
}
