import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ARSENAL_CRIMSON,
  ARSENAL_CYAN,
  computeSpatialCardTransform,
  computeUniverseParallax,
  formatArsenalNumber,
  getSkillVisualTheme,
  wrapCircularOffset,
} from './skillArsenalMath';
import { SKILLS_ITEMS } from './skillsData';

test('wrapCircularOffset always picks the shortest signed ring trajectory', () => {
  assert.equal(wrapCircularOffset(0, 0, 14), 0);
  assert.equal(wrapCircularOffset(1, 0, 14), 1);
  assert.equal(wrapCircularOffset(13, 0, 14), -1);
  assert.equal(wrapCircularOffset(0, 13, 14), 1);
  assert.equal(wrapCircularOffset(12, 0, 14), -2);
  assert.equal(wrapCircularOffset(0, 0, 1), 0);
});

test('computeSpatialCardTransform places active card closest to viewer and recedes neighbors cleanly', () => {
  const active = computeSpatialCardTransform(0);
  const left1 = computeSpatialCardTransform(-1);
  const right1 = computeSpatialCardTransform(1);
  const right2 = computeSpatialCardTransform(2);
  const far = computeSpatialCardTransform(4);

  assert.equal(active.z, 92);
  assert.equal(active.rotateY, 0);
  assert.equal(active.opacity, 1);
  assert.equal(active.zIndex, 50);

  // Symmetric arc
  assert.equal(left1.x, -right1.x);
  assert.equal(left1.rotateY, -right1.rotateY);
  assert.ok(active.z > right1.z && right1.z > right2.z);
  assert.ok(active.zIndex > right1.zIndex && right1.zIndex > right2.zIndex);
  assert.ok(right1.opacity > right2.opacity);
  assert.equal(far.visible, false);
  assert.equal(far.opacity, 0);
});

test('getSkillVisualTheme keeps frontend cyan and backend crimson across all 14 real skills', () => {
  assert.equal(SKILLS_ITEMS.length, 14);
  for (const skill of SKILLS_ITEMS) {
    const theme = getSkillVisualTheme(skill);
    if (skill.category === 'frontend') {
      assert.equal(theme.primary, ARSENAL_CYAN);
      assert.equal(theme.tone, 'cyan');
    } else if (skill.category === 'backend') {
      assert.equal(theme.primary, ARSENAL_CRIMSON);
      assert.equal(theme.tone, 'crimson');
    } else {
      assert.ok(theme.primary === ARSENAL_CYAN || theme.primary === ARSENAL_CRIMSON);
    }
  }
});

test('computeUniverseParallax clamps cleanly to ±3deg X / ±5deg Y and normalizes -0', () => {
  assert.deepEqual(computeUniverseParallax(0, 0), {
    rotateX: 0,
    rotateY: 0,
    shiftX: 0,
    shiftY: 0,
  });

  const max = computeUniverseParallax(5, -5);
  assert.equal(max.rotateX, 3);
  assert.equal(max.rotateY, 5);
  assert.equal(max.shiftX, 8);
  assert.equal(max.shiftY, -5);
});

test('formatArsenalNumber localizes digits to Persian when requested', () => {
  assert.equal(formatArsenalNumber('05 / 14', false), '05 / 14');
  assert.equal(formatArsenalNumber('05 / 14', true), '۰۵ / ۱۴');
  assert.equal(formatArsenalNumber(96, true), '۹۶');
});
