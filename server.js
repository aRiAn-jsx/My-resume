import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { parseContactSubmission, createSubmissionStore } from './lib/contact.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const HERO_JS_PATH = path.join(__dirname, 'dist', 'hero', 'hero.js');
const HERO_CSS_PATH = path.join(__dirname, 'dist', 'hero', 'hero.css');

async function ensureHeroBundle() {
  if (fs.existsSync(HERO_JS_PATH) && fs.existsSync(HERO_CSS_PATH)) {
    return;
  }
  console.log('[Hero] Compiled bundle missing after workspace restore; building with Vite...');
  const { build } = await import('vite');
  await build({
    configFile: path.join(__dirname, 'vite.config.ts'),
    logLevel: 'warn',
  });
  console.log('[Hero] Bundle ready.');
}

const app = express();
const submissions = createSubmissionStore(100);

app.disable('x-powered-by');
app.use(express.urlencoded({ extended: false, limit: '32kb' }));
app.use(express.json({ limit: '32kb' }));

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', submissions: submissions.count() });
});

// Migrated contact form handler (replaces mail.php)
app.all('/mail.php', (req, res) => {
  if (req.method !== 'POST' && req.method !== 'GET') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const rawPayload = req.method === 'GET' ? req.query : req.body;
  const parsed = parseContactSubmission(rawPayload);

  if (!parsed.ok) {
    return res.status(400).json({
      ok: false,
      message: 'لطفاً خطاهای مشخص‌شده در فرم را بررسی و اصلاح کنید.',
      errors: parsed.errors,
      fieldErrors: parsed.fieldErrors,
    });
  }

  submissions.add(parsed.submission);
  console.log(
    `[Contact] Received message ${parsed.submission.refCode} from ${parsed.submission.name} <${parsed.submission.email}>`
  );

  return res.status(200).json({
    ok: true,
    id: parsed.submission.id,
    refCode: parsed.submission.refCode,
    receivedAt: parsed.submission.receivedAt,
    senderName: parsed.submission.rawName,
    senderEmail: parsed.submission.rawEmail,
    message: 'پیام شما با موفقیت ثبت شد.',
  });
});

// Serve Phosphor icon fonts bundled via @phosphor-icons/web
const PHOSPHOR_BASE = path.join(__dirname, 'node_modules/@phosphor-icons/web/src');
app.use(
  '/fonts/Phosphor',
  express.static(path.join(PHOSPHOR_BASE, 'bold')),
  express.static(path.join(PHOSPHOR_BASE, 'fill')),
  express.static(path.join(PHOSPHOR_BASE, 'regular')),
  express.static(path.join(PHOSPHOR_BASE, 'light')),
  express.static(path.join(PHOSPHOR_BASE, 'duotone')),
  express.static(path.join(PHOSPHOR_BASE, 'thin'))
);

// Serve user-uploaded static assets from public/assets
app.use('/assets', express.static(path.join(__dirname, 'public/assets')));

// Block direct static access to server/config/hidden files
const BLOCKED_PATH_PATTERNS = [
  /^\/server\.js$/i,
  /^\/package(?:-lock)?\.json$/i,
  /^\/metadata\.json$/i,
  /^\/tsconfig\.json$/i,
  /^\/vite\.config\.ts$/i,
  /^\/src(?:\/|$)/i,
  /^\/lib(?:\/|$)/i,
  /^\/node_modules(?:\/|$)/i,
  /^\/source-files(?:\/|$)/i,
  /^\/\./,
  /\.php$/i,
];

app.use((req, res, next) => {
  if (BLOCKED_PATH_PATTERNS.some((pattern) => pattern.test(req.path))) {
    return res.status(404).send('Not found');
  }
  return next();
});

// Serve static portfolio assets
app.use(
  express.static(__dirname, {
    dotfiles: 'ignore',
    index: ['index.html'],
  })
);

await ensureHeroBundle();

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});

