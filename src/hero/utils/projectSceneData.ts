export type DeskDecorationKey =
  | 'plant'
  | 'terrarium'
  | 'light-cube'
  | 'headphones'
  | 'film-lens'
  | 'optical-prism'
  | 'compass'
  | 'orbital-sphere';

export type ProjectAmbientTheme =
  | 'amber'
  | 'cyber'
  | 'horizon'
  | 'nature'
  | 'technology'
  | 'cosmos';

export type ProjectScene = {
  id: string;
  title: string;
  screenshot: string;
  accentColor: string;
  secondaryColor: string;
  accentRgb: string;
  secondaryRgb: string;
  ambientTheme: ProjectAmbientTheme;
  decorations: readonly DeskDecorationKey[];
  lightBarTint: string;
  deskGlowOpacity: number;
};

export const WORKSPACE_GLOBAL_COLORS = {
  background: '#05070B',
  cyan: '#00CFFF',
  crimson: '#FF3155',
} as const;

export const SCREEN_TRANSITION_TIMING = {
  outgoingDurationMs: 220,
  darkenDelayMs: 60,
  darkenDurationMs: 220,
  sweepDurationMs: 640,
  incomingDelayMs: 180,
  incomingDurationMs: 420,
  ambientDurationMs: 900,
  totalSwitchMs: 680,
} as const;

export const ENTRANCE_TIMELINE_SECONDS = {
  workspaceStart: 0.0,
  workspaceDuration: 0.5,
  monitorStart: 0.3,
  monitorDuration: 0.9,
  screenSweepStart: 0.8,
  screenSweepDuration: 0.7,
  infoStart: 1.0,
  infoDuration: 0.8,
  carouselStart: 1.4,
  carouselDuration: 0.8,
  ambientSettleStart: 2.0,
  ambientSettleDuration: 0.5,
} as const;

export const PROJECT_SCENES: readonly ProjectScene[] = [
  {
    id: 'hodhod-agency',
    title: 'Hodhod Agency',
    screenshot: '/assets/aistudio/image_405b7c24.png',
    accentColor: '#FF7A18',
    secondaryColor: '#FF3155',
    accentRgb: '255, 122, 24',
    secondaryRgb: '255, 49, 85',
    ambientTheme: 'amber',
    decorations: ['film-lens', 'light-cube'],
    lightBarTint: 'rgba(255, 178, 112, 0.24)',
    deskGlowOpacity: 0.42,
  },
  {
    id: 'sahour-optic',
    title: 'Sahour Optic',
    screenshot: '/src/assets/images/work_ecommerce_platform_1797407265085.jpg',
    accentColor: '#00CFFF',
    secondaryColor: '#FF3155',
    accentRgb: '0, 207, 255',
    secondaryRgb: '255, 49, 85',
    ambientTheme: 'cyber',
    decorations: ['optical-prism', 'light-cube'],
    lightBarTint: 'rgba(130, 224, 255, 0.22)',
    deskGlowOpacity: 0.44,
  },
  {
    id: 'voyage-lab',
    title: 'Voyage Lab',
    screenshot: '/src/assets/images/work_social_network_1797407266564.jpg',
    accentColor: '#38BDF8',
    secondaryColor: '#6366F1',
    accentRgb: '56, 189, 248',
    secondaryRgb: '99, 102, 241',
    ambientTheme: 'horizon',
    decorations: ['compass', 'plant'],
    lightBarTint: 'rgba(148, 212, 255, 0.22)',
    deskGlowOpacity: 0.42,
  },
  {
    id: 'koudiran',
    title: 'Koudiran',
    screenshot: '/assets/aistudio/image_2acd5971.png',
    accentColor: '#22C55E',
    secondaryColor: '#00CFFF',
    accentRgb: '34, 197, 94',
    secondaryRgb: '0, 207, 255',
    ambientTheme: 'nature',
    decorations: ['plant', 'terrarium'],
    lightBarTint: 'rgba(154, 242, 188, 0.25)',
    deskGlowOpacity: 0.48,
  },
  {
    id: 'nilix-tech',
    title: 'Nilix',
    screenshot: '/src/assets/images/work_admin_dashboard_1797407266214.jpg',
    accentColor: '#00D9F5',
    secondaryColor: '#FF3155',
    accentRgb: '0, 217, 245',
    secondaryRgb: '255, 49, 85',
    ambientTheme: 'technology',
    decorations: ['light-cube', 'headphones'],
    lightBarTint: 'rgba(116, 232, 255, 0.25)',
    deskGlowOpacity: 0.46,
  },
  {
    id: 'ilia-holding',
    title: 'Ilia Holding',
    screenshot: '/assets/aistudio/image_feece607.png',
    accentColor: '#38BDF8',
    secondaryColor: '#818CF8',
    accentRgb: '56, 189, 248',
    secondaryRgb: '129, 140, 248',
    ambientTheme: 'cosmos',
    decorations: ['orbital-sphere', 'light-cube'],
    lightBarTint: 'rgba(162, 212, 255, 0.24)',
    deskGlowOpacity: 0.44,
  },
] as const;

export const PROJECT_SCENE_MAP: Readonly<Record<string, ProjectScene>> =
  Object.fromEntries(PROJECT_SCENES.map((scene) => [scene.id, scene]));

export function getProjectScene(projectId: string): ProjectScene {
  return PROJECT_SCENE_MAP[projectId] ?? PROJECT_SCENES[0];
}

export function clampParallax(value: number, limit: number): number {
  const safeLimit = Math.max(0, Math.abs(limit));
  if (!Number.isFinite(value)) return 0;
  const clamped = Math.max(-safeLimit, Math.min(safeLimit, value));
  return clamped === 0 ? 0 : clamped;
}

export interface DeskParallaxOffsets {
  monitorX: number;
  monitorY: number;
  monitorRotateY: number;
  monitorRotateX: number;
  deskX: number;
  deskY: number;
  ambientX: number;
  ambientY: number;
}

export function computeDeskParallax(
  clientX: number,
  clientY: number,
  width: number,
  height: number
): DeskParallaxOffsets {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const nx = clampParallax((clientX / safeW - 0.5) * 2, 1);
  const ny = clampParallax((clientY / safeH - 0.5) * 2, 1);

  return {
    monitorX: clampParallax(nx * 9, 9),
    monitorY: clampParallax(ny * 5, 5),
    monitorRotateY: clampParallax(nx * 2.4, 2.4),
    monitorRotateX: clampParallax(-ny * 1.4, 1.4),
    deskX: clampParallax(nx * 5, 5),
    deskY: clampParallax(ny * 3, 3),
    ambientX: clampParallax(-nx * 18, 18),
    ambientY: clampParallax(-ny * 12, 12),
  };
}

export function formatProjectCounter(indexLabel: string, total: number): string {
  const paddedTotal = String(Math.max(1, total)).padStart(2, '0');
  return `${indexLabel} / ${paddedTotal}`;
}
