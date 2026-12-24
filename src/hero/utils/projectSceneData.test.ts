import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from './portfolioData';
import {
  clampParallax,
  computeDeskParallax,
  ENTRANCE_TIMELINE_SECONDS,
  formatProjectCounter,
  getProjectScene,
  PROJECT_SCENES,
  SCREEN_TRANSITION_TIMING,
  WORKSPACE_GLOBAL_COLORS,
} from './projectSceneData';

test('PROJECT_SCENES covers every existing portfolio project verbatim with Koudiran and Nilix themes', () => {
  assert.equal(PROJECT_SCENES.length, PROJECTS.length);
  for (const project of PROJECTS) {
    const scene = getProjectScene(project.id);
    assert.equal(scene.id, project.id);
    assert.ok(scene.accentColor.startsWith('#'));
    assert.ok(scene.secondaryColor.startsWith('#'));
    assert.ok(scene.decorations.length >= 1);
  }

  const koudiran = getProjectScene('koudiran');
  assert.equal(koudiran.accentColor, '#22C55E');
  assert.equal(koudiran.secondaryColor, '#00CFFF');
  assert.equal(koudiran.ambientTheme, 'nature');
  assert.deepEqual(koudiran.decorations, ['plant', 'terrarium']);

  const nilix = getProjectScene('nilix-tech');
  assert.equal(nilix.accentColor, '#00D9F5');
  assert.equal(nilix.secondaryColor, '#FF3155');
  assert.equal(nilix.ambientTheme, 'technology');
  assert.deepEqual(nilix.decorations, ['light-cube', 'headphones']);

  assert.equal(WORKSPACE_GLOBAL_COLORS.background, '#05070B');
  assert.equal(WORKSPACE_GLOBAL_COLORS.cyan, '#00CFFF');
  assert.equal(WORKSPACE_GLOBAL_COLORS.crimson, '#FF3155');
});

test('getProjectScene falls back cleanly for unknown IDs', () => {
  assert.equal(getProjectScene('does-not-exist').id, PROJECT_SCENES[0].id);
});

test('computeDeskParallax clamps cleanly and stays symmetric around center', () => {
  const center = computeDeskParallax(500, 400, 1000, 800);
  assert.equal(center.monitorX, 0);
  assert.equal(center.monitorY, 0);
  assert.equal(center.monitorRotateY, 0);
  assert.equal(center.monitorRotateX, 0);

  const farEdge = computeDeskParallax(9999, -9999, 1000, 800);
  assert.equal(farEdge.monitorX, 9);
  assert.equal(farEdge.monitorY, -5);
  assert.equal(farEdge.monitorRotateY, 2.4);
  assert.equal(farEdge.monitorRotateX, 1.4);
  assert.equal(farEdge.ambientX, -18);

  assert.equal(clampParallax(Number.NaN, 10), 0);
  assert.equal(clampParallax(-50, 12), -12);
});

test('formatProjectCounter and timing constants match the 2.5s entrance choreography', () => {
  assert.equal(formatProjectCounter('04', 6), '04 / 06');
  assert.equal(formatProjectCounter('01', 6), '01 / 06');
  assert.equal(
    ENTRANCE_TIMELINE_SECONDS.ambientSettleStart +
      ENTRANCE_TIMELINE_SECONDS.ambientSettleDuration,
    2.5
  );
  assert.ok(SCREEN_TRANSITION_TIMING.totalSwitchMs >= SCREEN_TRANSITION_TIMING.sweepDurationMs);
});
