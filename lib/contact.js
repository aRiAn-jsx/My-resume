import crypto from 'node:crypto';

const RESERVED_KEYS = new Set(['project_name', 'admin_email', 'form_subject']);
const MAX_FIELD_LENGTH = 2000;

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

/**
 * Escapes HTML special characters to prevent injection when rendering or logging.
 * @param {string} value
 * @returns {string}
 */
export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Converts Persian and Arabic-Indic numerals to ASCII digits.
 * @param {string} value
 * @returns {string}
 */
export function normalizeDigits(value) {
  return String(value ?? '').replace(/[۰-۹٠-٩]/g, (ch) => {
    const persianIdx = PERSIAN_DIGITS.indexOf(ch);
    if (persianIdx !== -1) return String(persianIdx);
    const arabicIdx = ARABIC_DIGITS.indexOf(ch);
    if (arabicIdx !== -1) return String(arabicIdx);
    return ch;
  });
}

/**
 * Normalizes a form field value to a trimmed string capped at MAX_FIELD_LENGTH.
 * @param {unknown} value
 * @returns {string}
 */
function normalizeString(value) {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().slice(0, MAX_FIELD_LENGTH);
}

/**
 * Generates a short, human-readable tracking reference code (e.g. MRJ-4829).
 * @returns {string}
 */
export function generateReferenceCode() {
  const num = crypto.randomInt(1000, 10000);
  return `MRJ-${num}`;
}

/**
 * Parses and validates a contact form payload migrated from mail.php.
 * @param {Record<string, unknown>} rawPayload
 * @returns {{ ok: true, submission: object } | { ok: false, errors: string[], fieldErrors: Record<string, string> }}
 */
export function parseContactSubmission(rawPayload) {
  const payload = rawPayload && typeof rawPayload === 'object' ? rawPayload : {};

  const projectName = normalizeString(payload.project_name) || 'رزومه آریان جوان';
  const subject = normalizeString(payload.form_subject) || 'پیام از رزومه آنلاین';

  const name = normalizeString(payload.Name ?? payload.name);
  const email = normalizeString(payload['E-mail'] ?? payload.email);
  const phone = normalizeString(payload.Phone ?? payload.phone);
  const message = normalizeString(payload.Message ?? payload.message);

  const fieldErrors = {};
  const errors = [];

  if (!name || name.length < 2) {
    const msg = 'لطفاً نام خود را وارد کنید (حداقل ۲ کاراکتر).';
    fieldErrors.Name = msg;
    errors.push(msg);
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    const msg = 'لطفاً یک آدرس ایمیل معتبر وارد کنید.';
    fieldErrors['E-mail'] = msg;
    errors.push(msg);
  }

  const normalizedPhoneDigits = normalizeDigits(phone).replace(/\D/g, '');
  if (!phone || normalizedPhoneDigits.length < 7 || normalizedPhoneDigits.length > 15) {
    const msg = 'لطفاً یک شماره تلفن معتبر وارد کنید.';
    fieldErrors.Phone = msg;
    errors.push(msg);
  }

  if (!message || message.length < 5) {
    const msg = 'لطفاً توضیحات پروژه یا پیام خود را وارد کنید (حداقل ۵ کاراکتر).';
    fieldErrors.Message = msg;
    errors.push(msg);
  }

  if (errors.length > 0) {
    return { ok: false, errors, fieldErrors };
  }

  const fields = [];
  for (const [key, rawValue] of Object.entries(payload)) {
    if (RESERVED_KEYS.has(key)) {
      continue;
    }
    const cleanValue = normalizeString(rawValue);
    if (!cleanValue) {
      continue;
    }
    fields.push({
      key: escapeHtml(key.slice(0, 100)),
      value: escapeHtml(cleanValue),
    });
  }

  return {
    ok: true,
    submission: {
      id: crypto.randomUUID(),
      refCode: generateReferenceCode(),
      receivedAt: new Date().toISOString(),
      projectName: escapeHtml(projectName),
      subject: escapeHtml(subject),
      name: escapeHtml(name),
      rawName: name,
      email: escapeHtml(email),
      rawEmail: email,
      phone: escapeHtml(phone),
      message: escapeHtml(message),
      fields,
    },
  };
}

/**
 * Creates a bounded in-memory store for contact form submissions.
 * @param {number} maxEntries
 */
export function createSubmissionStore(maxEntries = 100) {
  const entries = [];
  return {
    add(submission) {
      entries.push(submission);
      if (entries.length > maxEntries) {
        entries.shift();
      }
      return submission;
    },
    list() {
      return [...entries];
    },
    count() {
      return entries.length;
    },
  };
}
