import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EDUCATION_ENTRIES,
  EXPERIENCE_ENTRIES,
  normalizeContactDigits,
  SERVICES_ITEMS,
  SOCIAL_LINKS,
  TESTIMONIAL_ITEMS,
  validateContactValues,
} from './portfolioSectionsData';

test('remaining redesigned sections provide symmetric bilingual content with no empty entries', () => {
  assert.equal(SERVICES_ITEMS.length, 4);
  assert.equal(EDUCATION_ENTRIES.length, 3);
  assert.equal(EXPERIENCE_ENTRIES.length, 3);
  assert.equal(TESTIMONIAL_ITEMS.length, 2);
  assert.equal(SOCIAL_LINKS.length, 5);

  for (const s of SERVICES_ITEMS) {
    assert.ok(s.title.en && s.title.fa);
    assert.ok(s.summary.en && s.summary.fa);
    assert.ok(s.deliverables.length >= 3);
  }

  for (const entry of [...EDUCATION_ENTRIES, ...EXPERIENCE_ENTRIES]) {
    assert.ok(entry.period.en && entry.period.fa);
    assert.ok(entry.title.en && entry.title.fa);
    assert.ok(entry.organization.en && entry.organization.fa);
    assert.ok(entry.description.en && entry.description.fa);
  }

  for (const t of TESTIMONIAL_ITEMS) {
    assert.ok(t.name.en && t.name.fa);
    assert.ok(t.quote.en && t.quote.fa);
    assert.equal(t.rating, 5);
  }
});

test('normalizeContactDigits and validateContactValues handle Persian digits and bilingual errors', () => {
  assert.equal(normalizeContactDigits('۰۹۰۳۸۲۲۷۰۵۹'), '09038227059');
  assert.equal(normalizeContactDigits('٠١٢٣٤٥٦٧٨٩'), '0123456789');

  const emptyErrors = validateContactValues(
    { Name: '', Company: '', 'E-mail': 'bad', Phone: '12', Message: 'hi' },
    'en'
  );
  assert.ok(emptyErrors.Name);
  assert.ok(emptyErrors['E-mail']);
  assert.ok(emptyErrors.Phone);
  assert.ok(emptyErrors.Message);

  const validFa = validateContactValues(
    {
      Name: 'آرین جوان',
      Company: 'MR.JS1',
      'E-mail': 'arianjswan@gmail.com',
      Phone: '۰۹۰۳۸۲۲۷۰۵۹',
      Message: 'نیاز به طراحی سایت فروشگاهی دارم.',
    },
    'fa'
  );
  assert.deepEqual(validFa, {});
});
