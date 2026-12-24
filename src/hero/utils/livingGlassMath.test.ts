import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCtaArrowPull,
  computeLivingGlassPointer,
  LIVING_GLASS_REST,
} from './livingGlassMath';

test('computeLivingGlassPointer returns neutral rest state at center and invalid sizes', () => {
  const center = computeLivingGlassPointer(200, 100, 400, 200, 3, 10);
  assert.equal(center.xPct, 50);
  assert.equal(center.yPct, 50);
  assert.equal(center.rx, 0);
  assert.equal(center.ry, 0);
  assert.equal(center.parallaxX, 0);
  assert.equal(center.parallaxY, 0);

  assert.deepEqual(computeLivingGlassPointer(50, 50, 0, 200), LIVING_GLASS_REST);
  assert.deepEqual(computeLivingGlassPointer(50, 50, 200, -10), LIVING_GLASS_REST);
});

test('computeLivingGlassPointer clamps extreme coordinates to +-3deg tilt and +-10px parallax', () => {
  const topLeft = computeLivingGlassPointer(-120, -40, 400, 200, 3, 10);
  assert.equal(topLeft.xPct, 0);
  assert.equal(topLeft.yPct, 0);
  assert.equal(topLeft.rx, 3);
  assert.equal(topLeft.ry, -3);
  assert.equal(topLeft.parallaxX, -10);
  assert.equal(topLeft.parallaxY, -8.5);

  const bottomRight = computeLivingGlassPointer(900, 600, 400, 200, 3, 10);
  assert.equal(bottomRight.xPct, 100);
  assert.equal(bottomRight.yPct, 100);
  assert.equal(bottomRight.rx, -3);
  assert.equal(bottomRight.ry, 3);
  assert.equal(bottomRight.parallaxX, 10);
  assert.equal(bottomRight.parallaxY, 8.5);
});

test('computeCtaArrowPull clamps cleanly to maxOffsetPx', () => {
  const neutral = computeCtaArrowPull(60, 20, 120, 40, 3.5);
  assert.deepEqual(neutral, { x: 0, y: 0 });

  const extreme = computeCtaArrowPull(300, -50, 120, 40, 3.5);
  assert.deepEqual(extreme, { x: 3.5, y: -3.5 });
});
