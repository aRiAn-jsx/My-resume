import test from 'node:test';
import assert from 'node:assert/strict';
import { ABOUT_GRID_COORDINATES, buildCodeSkylineTowers } from './codeSkyline';

test('buildCodeSkylineTowers creates an architectural skyline peaking at the center', () => {
  const towers = buildCodeSkylineTowers();
  assert.equal(towers.length, 8);

  const heights = towers.map((t) => t.heightPct);
  const maxHeight = Math.max(...heights);
  assert.equal(maxHeight, 100);
  // Central towers rise taller than outer flank towers
  assert.ok(towers[3].heightPct > towers[0].heightPct);
  assert.ok(towers[4].heightPct > towers[7].heightPct);
});

test('every skyline tower contains non-empty syntax-highlighted JavaScript tokens', () => {
  const towers = buildCodeSkylineTowers();
  const tonesUsed = new Set<string>();

  for (const tower of towers) {
    assert.ok(tower.lines.length >= 14, `Tower ${tower.id} should have dense code lines`);
    for (const line of tower.lines) {
      assert.ok(line.tokens.length > 0);
      for (const token of line.tokens) {
        assert.ok(token.text.length > 0);
        tonesUsed.add(token.tone);
      }
    }
  }

  // Ensures cyan, crimson, amber, and blue syntax palette are all represented
  assert.ok(tonesUsed.has('cyan'));
  assert.ok(tonesUsed.has('crimson'));
  assert.ok(tonesUsed.has('amber'));
  assert.ok(tonesUsed.has('blue'));
});

test('ABOUT_GRID_COORDINATES defines subtle orthographic coordinate markers', () => {
  assert.equal(ABOUT_GRID_COORDINATES.length, 4);
  assert.ok(ABOUT_GRID_COORDINATES.every((m) => m.label.length > 0 && m.positionClass.length > 0));
});
