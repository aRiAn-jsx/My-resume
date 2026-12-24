import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeLateralMistReach,
  computeMagneticDelta,
  computeParallaxOffset,
  computeScrambleFrame,
  computeSmokeResolution,
  createInitialSmokeUniforms,
  formatSystemClock,
  HERO_NAV_ITEMS,
  LATERAL_SMOKE_TIMING,
  normalizeSmokeCursor,
} from './cyberEffects';

test('HERO_NAV_ITEMS defines the 4 required numbered navigation items', () => {
  assert.equal(HERO_NAV_ITEMS.length, 4);
  assert.deepEqual(
    HERO_NAV_ITEMS.map((item) => `${item.number} ${item.label}`),
    ['01 / WORKS', '02 / EXPERIMENTS', '03 / ARCHIVE', '04 / ABOUT']
  );
});

test('computeScrambleFrame preserves delimiters and resolves cleanly to target', () => {
  const target = '01 // ARCHITECTING DIGITAL ANOMALIES';
  const start = computeScrambleFrame(target, 0, 3);
  assert.equal(start.length, target.length);
  assert.equal(start[2], ' ');
  assert.equal(start[3], '/');
  assert.equal(start[4], '/');

  const mid = computeScrambleFrame(target, 0.5, 9);
  assert.equal(mid.slice(0, 18), target.slice(0, 18));

  const end = computeScrambleFrame(target, 1, 20);
  assert.equal(end, target);
});

test('formatSystemClock zero-pads hours and minutes in 24-hour format', () => {
  const d = new Date(2026, 0, 1, 9, 5, 0);
  assert.equal(formatSystemClock(d), '09:05');

  const evening = new Date(2026, 0, 1, 21, 48, 0);
  assert.equal(formatSystemClock(evening), '21:48');
});

test('computeParallaxOffset normalizes and clamps cursor movement', () => {
  assert.deepEqual(computeParallaxOffset(720, 450, 1440, 900, -18), { x: 0, y: 0 });
  assert.deepEqual(computeParallaxOffset(1440, 900, 1440, 900, -18), { x: -18, y: -18 });
  assert.deepEqual(computeParallaxOffset(0, 0, 1440, 900, 12), { x: -12, y: -12 });
  assert.deepEqual(computeParallaxOffset(5000, -500, 1440, 900, 10), { x: 10, y: -10 });
});

test('computeMagneticDelta pulls toward cursor and clamps to maxOffset', () => {
  const rect = { left: 100, top: 200, width: 200, height: 50 };
  assert.deepEqual(computeMagneticDelta(200, 225, rect, 0.3, 12), { x: 0, y: 0 });
  assert.deepEqual(computeMagneticDelta(220, 235, rect, 0.3, 12), { x: 6, y: 3 });
  assert.deepEqual(computeMagneticDelta(900, -100, rect, 0.3, 12), { x: 12, y: -12 });
});

test('createInitialSmokeUniforms starts hidden for burst animation and settled for reduced motion', () => {
  assert.deepEqual(createInitialSmokeUniforms(false), {
    reveal: 0,
    burst: 0,
    expansion: 0,
    mouseX: 0,
    mouseY: 0,
  });
  assert.deepEqual(createInitialSmokeUniforms(true), {
    reveal: 1,
    burst: 1,
    expansion: 1,
    mouseX: 0,
    mouseY: 0,
  });
});

test('computeSmokeResolution caps DPR at 1.5 and scales safely for software WebGL', () => {
  const retina = computeSmokeResolution(1440, 900, 3, false);
  assert.equal(retina.dpr, 1.5);
  assert.equal(retina.width, 2160);
  assert.equal(retina.height, 1350);

  const standard = computeSmokeResolution(1000, 600, 1, false);
  assert.equal(standard.dpr, 1);
  assert.equal(standard.width, 1000);
  assert.equal(standard.height, 600);

  const sw = computeSmokeResolution(1440, 900, 2, true);
  assert.equal(sw.dpr, 1.5);
  assert.equal(sw.width, 604);
  assert.equal(sw.height, 378);
});

test('normalizeSmokeCursor maps viewport coords to [-1, 1] with WebGL Y-up orientation', () => {
  assert.deepEqual(normalizeSmokeCursor(720, 450, 1440, 900), { x: 0, y: 0 });
  assert.deepEqual(normalizeSmokeCursor(0, 900, 1440, 900), { x: -1, y: -1 });
  assert.deepEqual(normalizeSmokeCursor(1440, 0, 1440, 900), { x: 1, y: 1 });
  assert.deepEqual(normalizeSmokeCursor(9999, -999, 1440, 900), { x: 1, y: 1 });
});

test('computeLateralMistReach advances mist inward from left and right sides over slow timing', () => {
  assert.ok(LATERAL_SMOKE_TIMING.driftDuration >= 2.0);
  assert.ok(LATERAL_SMOKE_TIMING.settledGlow === 1.0);

  // At mid-reveal, outer left/right edges lead while exact center stays dark
  const midLeft = computeLateralMistReach(0.05, 0.45);
  const midCenter = computeLateralMistReach(0.5, 0.45);
  const midRight = computeLateralMistReach(0.95, 0.45);
  assert.ok(midLeft.leftReach > midCenter.leftReach);
  assert.ok(midRight.rightReach > midCenter.rightReach);

  // At full expansion, both sides reach cleanly into center
  const settledCenter = computeLateralMistReach(0.5, 1.0);
  assert.equal(settledCenter.leftReach, 1);
  assert.equal(settledCenter.rightReach, 1);
});

