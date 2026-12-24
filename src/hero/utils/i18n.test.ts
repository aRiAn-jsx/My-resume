import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_LANGUAGE, resolveInitialLanguage, SITE_COPY } from './i18n';

test('default language is English and persisted values resolve safely', () => {
  assert.equal(DEFAULT_LANGUAGE, 'en');
  assert.equal(resolveInitialLanguage(undefined), 'en');
  assert.equal(resolveInitialLanguage(null), 'en');
  assert.equal(resolveInitialLanguage('de'), 'en');
  assert.equal(resolveInitialLanguage('fa'), 'fa');
  assert.equal(resolveInitialLanguage('en'), 'en');
});

test('SITE_COPY legacyDom keys are symmetrically populated in both English and Persian', () => {
  const enKeys = Object.keys(SITE_COPY.en.legacyDom).sort();
  const faKeys = Object.keys(SITE_COPY.fa.legacyDom).sort();
  assert.deepEqual(enKeys, faKeys);

  for (const key of enKeys) {
    assert.ok(SITE_COPY.en.legacyDom[key].trim().length > 0, `Missing EN text for ${key}`);
    assert.ok(SITE_COPY.fa.legacyDom[key].trim().length > 0, `Missing FA text for ${key}`);
  }
});

test('aboutCyber preserves all core portfolio facts in both English and Persian', () => {
  assert.equal(SITE_COPY.en.aboutCyber.stats[0].value, '25+');
  assert.equal(SITE_COPY.en.aboutCyber.stats[1].value, '6');
  assert.equal(SITE_COPY.en.aboutCyber.stats[2].value, '15+');
  assert.match(SITE_COPY.en.aboutCyber.bio, /React/i);
  assert.match(SITE_COPY.en.aboutCyber.bio, /Laravel/i);
  assert.match(SITE_COPY.en.aboutCyber.bio, /Mashhad/i);
  assert.ok(SITE_COPY.en.aboutCyber.details.some((d) => d.value === 'arianjswan@gmail.com'));

  assert.equal(SITE_COPY.fa.aboutCyber.stats[0].value, '۲۵+');
  assert.equal(SITE_COPY.fa.aboutCyber.stats[1].value, '۶');
  assert.equal(SITE_COPY.fa.aboutCyber.stats[2].value, '۱۵+');
  assert.match(SITE_COPY.fa.aboutCyber.bio, /ارین جوان/);
  assert.match(SITE_COPY.fa.aboutCyber.bio, /مشهد/);
});
