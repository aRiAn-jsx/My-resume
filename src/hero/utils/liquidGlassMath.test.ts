import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeLiquidGlassTransform,
  easeLiquidEntrance,
  LIQUID_GLASS_LIMITS,
} from './liquidGlassMath';

test('computeLiquidGlassTransform centers at 0px / 0deg / 50% when pointer is centered', () => {
  const res = computeLiquidGlassTransform(100, 25, 200, 50);
  assert.equal(res.tx, 0);
  assert.equal(res.ty, 0);
  assert.equal(res.rotateX, 0);
  assert.equal(res.rotateY, 0);
  assert.equal(res.cursorXPercent, 50);
  assert.equal(res.cursorYPercent, 50);
});

test('computeLiquidGlassTransform clamps translation to 4px and tilt to 3deg at extremes', () => {
  const res = computeLiquidGlassTransform(500, -100, 200, 50);
  assert.equal(res.tx, LIQUID_GLASS_LIMITS.maxTranslatePx);
  assert.equal(res.ty, -LIQUID_GLASS_LIMITS.maxTranslatePx);
  assert.equal(res.rotateX, LIQUID_GLASS_LIMITS.maxRotateDeg);
  assert.equal(res.rotateY, LIQUID_GLASS_LIMITS.maxRotateDeg);
  assert.equal(res.cursorXPercent, 100);
  assert.equal(res.cursorYPercent, 0);
});

test('easeLiquidEntrance reproduces cubic-bezier(0.16, 1, 0.3, 1) curve bounds', () => {
  assert.equal(easeLiquidEntrance(0), 0);
  assert.equal(easeLiquidEntrance(1), 1);
  assert.ok(easeLiquidEntrance(0.5) > 0.9);
});
