import test from 'node:test';
import assert from 'node:assert/strict';
import {
  escapeHtml,
  normalizeDigits,
  generateReferenceCode,
  parseContactSubmission,
  createSubmissionStore,
} from './contact.js';

test('escapeHtml neutralizes HTML tags and quotes', () => {
  assert.equal(
    escapeHtml(`<script>alert("x")</script>`),
    '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;'
  );
});

test('normalizeDigits converts Persian and Arabic numerals to ASCII digits', () => {
  assert.equal(normalizeDigits('۰۹۱۲۳۴۵۶۷۸۹'), '09123456789');
  assert.equal(normalizeDigits('٠٩٠٣٨٢٢٧٠٥٩'), '09038227059');
});

test('generateReferenceCode matches MRJ-XXXX format', () => {
  const code = generateReferenceCode();
  assert.match(code, /^MRJ-\d{4}$/);
});

test('parseContactSubmission accepts valid portfolio contact form fields including Persian phone digits', () => {
  const result = parseContactSubmission({
    project_name: 'رزومه آریان جوان',
    admin_email: 'arianjswan@gmail.com',
    form_subject: 'پیام از رزومه آنلاین',
    Name: 'علی رضایی',
    Company: 'نوآوران',
    'E-mail': 'ali@example.com',
    Phone: '۰۹۱۲۳۴۵۶۷۸۹',
    Message: 'سلام، برای همکاری در پروژه وب تماس می‌گیرم.',
  });

  assert.equal(result.ok, true);
  assert.equal(result.submission.name, 'علی رضایی');
  assert.equal(result.submission.email, 'ali@example.com');
  assert.match(result.submission.refCode, /^MRJ-\d{4}$/);
  assert.equal(result.submission.fields.length, 5);
  assert.equal(
    result.submission.fields.some((f) => f.key === 'admin_email'),
    false
  );
});

test('parseContactSubmission returns Persian fieldErrors for invalid inputs', () => {
  const result = parseContactSubmission({
    Name: 'ا',
    'E-mail': 'not-an-email',
    Phone: '123',
    Message: 'کم',
  });

  assert.equal(result.ok, false);
  assert.equal(result.errors.length, 4);
  assert.ok(result.fieldErrors.Name);
  assert.ok(result.fieldErrors['E-mail']);
  assert.ok(result.fieldErrors.Phone);
  assert.ok(result.fieldErrors.Message);
});

test('createSubmissionStore enforces max capacity', () => {
  const store = createSubmissionStore(2);
  store.add({ id: '1' });
  store.add({ id: '2' });
  store.add({ id: '3' });

  assert.equal(store.count(), 2);
  assert.deepEqual(
    store.list().map((s) => s.id),
    ['2', '3']
  );
});
