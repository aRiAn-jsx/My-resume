import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterPortfolioItems,
  formatAnimatedStat,
  parseStatTarget,
  PORTFOLIO_WORKS,
  PROJECTS,
  shouldShowFloatingNav,
  wrapCarouselIndex,
} from './portfolioData';

test('PROJECTS contains the 6 requested portfolio works with complete EN/FA case studies & section themes', () => {
  assert.equal(PROJECTS.length, 6);
  assert.equal(PORTFOLIO_WORKS.length, 6);
  assert.deepEqual(
    PROJECTS.map((p) => p.title.en),
    [
      'HODHOD AGENCY',
      'SAHOUR OPTIC',
      'VOYAGE LAB',
      'KOUDIRAN',
      'NILIX TECH',
      'ILIA HOLDING',
    ]
  );

  // Verify the user's 3 uploaded screenshots are attached cleanly
  assert.equal(PROJECTS[0].thumbnail, '/assets/aistudio/image_405b7c24.png');
  assert.equal(PROJECTS[3].thumbnail, '/assets/aistudio/image_2acd5971.png');
  assert.equal(PROJECTS[5].thumbnail, '/assets/aistudio/image_feece607.png');

  // Verify section-level theme modes
  assert.equal(PROJECTS[0].sectionTheme.mode, 'dark');
  assert.equal(PROJECTS[0].sectionTheme.atmospherePreset, 'amber-solar');
  assert.equal(PROJECTS[3].sectionTheme.mode, 'light');
  assert.equal(PROJECTS[3].sectionTheme.atmospherePreset, 'botanical-light');
  assert.equal(PROJECTS[5].sectionTheme.mode, 'dark');
  assert.equal(PROJECTS[5].sectionTheme.atmospherePreset, 'cosmic-nebula');

  for (const work of PROJECTS) {
    assert.ok(work.title.en.length > 0 && work.title.fa.length > 0);
    assert.ok(work.stack.length > 0);
    assert.ok(work.lighthouse.includes('LIGHTHOUSE'));
    assert.ok(work.liveUrl.startsWith('https://'));
    assert.ok(work.sectionTheme.sectionBg.startsWith('#'));
    assert.ok(work.sectionTheme.textPrimary.startsWith('#'));
    assert.ok(work.sectionTheme.accentPrimary.startsWith('#'));
    assert.ok(work.caseStudy.en.overview.length > 0 && work.caseStudy.fa.overview.length > 0);
    assert.ok(work.caseStudy.en.results.length >= 3 && work.caseStudy.fa.results.length >= 3);
    assert.ok(work.caseStudy.en.highlights.length >= 3 && work.caseStudy.fa.highlights.length >= 3);
  }
});

test('wrapCarouselIndex wraps negative and overflowing indices cleanly', () => {
  assert.equal(wrapCarouselIndex(-1, 6), 5);
  assert.equal(wrapCarouselIndex(6, 6), 0);
  assert.equal(wrapCarouselIndex(8, 6), 2);
  assert.equal(wrapCarouselIndex(0, 0), 0);
});

test('filterPortfolioItems filters by category cleanly', () => {
  assert.equal(filterPortfolioItems(PROJECTS, 'all').length, 6);
  assert.equal(filterPortfolioItems(PROJECTS, 'fullstack').length, 2);
  assert.equal(filterPortfolioItems(PROJECTS, 'frontend').length, 2);
  assert.equal(filterPortfolioItems(PROJECTS, 'systems').length, 2);
});

test('shouldShowFloatingNav stays hidden at top of Hero and reveals after scrolling', () => {
  assert.equal(shouldShowFloatingNav(0, 900), false);
  assert.equal(shouldShowFloatingNav(180, 900), false);
  assert.equal(shouldShowFloatingNav(324, 900), true);
  assert.equal(shouldShowFloatingNav(820, 900), true);
});

test('parseStatTarget and formatAnimatedStat handle English and Persian numbers accurately', () => {
  assert.deepEqual(parseStatTarget('25+'), {
    target: 25,
    suffix: '+',
    usePersianDigits: false,
  });
  assert.deepEqual(parseStatTarget('۲۵+'), {
    target: 25,
    suffix: '+',
    usePersianDigits: true,
  });
  assert.equal(formatAnimatedStat(0, '25+'), '0+');
  assert.equal(formatAnimatedStat(1, '25+'), '25+');
  assert.equal(formatAnimatedStat(0, '۲۵+'), '۰+');
  assert.equal(formatAnimatedStat(1, '۲۵+'), '۲۵+');
  assert.equal(formatAnimatedStat(0.5, '6'), '3');
  assert.equal(formatAnimatedStat(1, '۶'), '۶');
});
