import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CAREER_MILESTONES,
  PATH_END_Y,
  PATH_START_Y,
  WINDING_SPINE_PATH,
  clampProgress,
  computeMilestoneStatus,
  computePathCardTilt,
  computeTangentAngleDeg,
} from './careerPathData';
import { EDUCATION_ENTRIES, EXPERIENCE_ENTRIES } from './portfolioSectionsData';

test('preserves all 6 education and experience entries verbatim without alteration', () => {
  assert.equal(CAREER_MILESTONES.length, 6);
  const byId = new Map(CAREER_MILESTONES.map((m) => [m.entry.id, m]));

  for (const edu of EDUCATION_ENTRIES) {
    const found = byId.get(edu.id);
    assert.ok(found, `Missing education entry ${edu.id}`);
    assert.deepEqual(found.entry, edu);
    assert.equal(found.category, 'education');
    assert.equal(found.side, 'left');
    assert.equal(found.accent, '#FF3155');
  }

  for (const exp of EXPERIENCE_ENTRIES) {
    const found = byId.get(exp.id);
    assert.ok(found, `Missing experience entry ${exp.id}`);
    assert.deepEqual(found.entry, exp);
    assert.equal(found.category, 'experience');
    assert.equal(found.side, 'right');
    assert.equal(found.accent, '#00D9FF');
  }
});

test('orders milestones top-to-bottom monotonically with comfortable vertical spacing', () => {
  assert.ok(CAREER_MILESTONES[0].anchorY > PATH_START_Y);
  assert.ok(CAREER_MILESTONES[CAREER_MILESTONES.length - 1].anchorY < PATH_END_Y);

  for (let i = 1; i < CAREER_MILESTONES.length; i += 1) {
    const prev = CAREER_MILESTONES[i - 1];
    const curr = CAREER_MILESTONES[i];
    assert.ok(curr.anchorY - prev.anchorY >= 240, 'Adjacent milestones need >=240px spacing');
    assert.ok(curr.triggerProgress > prev.triggerProgress, 'Triggers must ascend strictly');
  }

  // Starts with 2017 frontend and culminates in 2021-Present full-stack
  assert.equal(CAREER_MILESTONES[0].entry.id, 'exp-frontend');
  assert.equal(CAREER_MILESTONES[CAREER_MILESTONES.length - 1].entry.id, 'exp-fullstack');
});

test('winding spine path includes every milestone anchor coordinate exactly', () => {
  for (const m of CAREER_MILESTONES) {
    assert.ok(
      WINDING_SPINE_PATH.includes(`${m.anchorX} ${m.anchorY}`),
      `Spine path must pass directly through (${m.anchorX}, ${m.anchorY}) for ${m.entry.id}`
    );
  }
});

test('clampProgress and computeMilestoneStatus transition cleanly', () => {
  assert.equal(clampProgress(-0.5), 0);
  assert.equal(clampProgress(Number.NaN), 0);
  assert.equal(clampProgress(0.42), 0.42);
  assert.equal(clampProgress(1.8), 1);

  assert.equal(computeMilestoneStatus(0.1, 0.26), 'upcoming');
  assert.equal(computeMilestoneStatus(0.28, 0.26), 'active');
  assert.equal(computeMilestoneStatus(0.6, 0.26), 'completed');
});

test('computePathCardTilt clamps to subtle ±2deg and tangent angles match direction', () => {
  const flat = computePathCardTilt(0, 0);
  assert.deepEqual(flat, { rotateX: 0, rotateY: 0 });

  const corner = computePathCardTilt(4, -5, 2);
  assert.equal(corner.rotateY, 2);
  assert.equal(corner.rotateX, 2);

  assert.equal(computeTangentAngleDeg(10, 0, 10, 10), 90);
  assert.equal(computeTangentAngleDeg(0, 0, 10, 0), 0);
});
