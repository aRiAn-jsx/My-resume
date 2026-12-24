import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterSkillsByCategory,
  getSkillCategoryCount,
  SKILL_CATEGORIES,
  SKILLS_ITEMS,
} from './skillsData';

test('SKILLS_ITEMS captures all core full-stack, UI, and network capabilities with bilingual copy', () => {
  assert.equal(SKILLS_ITEMS.length, 14);
  assert.equal(SKILL_CATEGORIES.length, 4);

  const requiredNames = [
    'React JS',
    'Next JS',
    'JavaScript',
    'PHP',
    'Laravel',
    'Bootstrap',
    'Tailwind CSS',
    'Network & Security',
  ];

  for (const name of requiredNames) {
    assert.ok(
      SKILLS_ITEMS.some((item) => item.name === name),
      `Missing required skill: ${name}`
    );
  }

  for (const item of SKILLS_ITEMS) {
    assert.ok(item.subtitle.en.length > 0 && item.subtitle.fa.length > 0);
    assert.ok(item.detail.en.length > 0 && item.detail.fa.length > 0);
    assert.ok(item.level >= 80 && item.level <= 100);
    assert.ok(item.years >= 1 && item.years <= 10);
    assert.ok(item.tags.length >= 3);
  }
});

test('filterSkillsByCategory and getSkillCategoryCount filter cleanly across categories', () => {
  assert.equal(filterSkillsByCategory(SKILLS_ITEMS, 'all').length, 14);
  assert.equal(getSkillCategoryCount(SKILLS_ITEMS, 'frontend'), 6);
  assert.equal(getSkillCategoryCount(SKILLS_ITEMS, 'backend'), 4);
  assert.equal(getSkillCategoryCount(SKILLS_ITEMS, 'infra'), 4);
});
