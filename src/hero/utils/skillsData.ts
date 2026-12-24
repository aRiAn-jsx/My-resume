import type { SiteLanguage } from './i18n';

export type SkillCategory = 'all' | 'frontend' | 'backend' | 'infra';

export interface SkillItem {
  id: string;
  code: string;
  category: Exclude<SkillCategory, 'all'>;
  name: string;
  subtitle: Record<SiteLanguage, string>;
  level: number;
  years: number;
  accentColor: string;
  glowColor: string;
  tags: ReadonlyArray<string>;
  detail: Record<SiteLanguage, string>;
  featured?: boolean;
}

export const SKILL_CATEGORIES: ReadonlyArray<{
  id: SkillCategory;
  label: Record<SiteLanguage, string>;
}> = [
  { id: 'all', label: { en: 'ALL SKILLS', fa: 'همه مهارت‌ها' } },
  { id: 'frontend', label: { en: 'FRONTEND & MOTION', fa: 'فرانت‌اند و موشن' } },
  { id: 'backend', label: { en: 'BACKEND & DATA', fa: 'بک‌اند و دیتابیس' } },
  { id: 'infra', label: { en: 'NETWORK & UI SYSTEMS', fa: 'شبکه و طراحی رابط' } },
];

export const SKILLS_ITEMS: ReadonlyArray<SkillItem> = [
  {
    id: 'react',
    code: '01',
    category: 'frontend',
    name: 'React JS',
    subtitle: {
      en: 'Component Architecture & State Systems',
      fa: 'معماری کامپوننتی و اپلیکیشن‌های تعاملی',
    },
    level: 96,
    years: 6,
    accentColor: '#00D8FF',
    glowColor: 'rgba(0, 216, 255, 0.24)',
    tags: ['Hooks', 'SPA', 'Admin Panels', 'Performance'],
    detail: {
      en: 'Building modular dashboards, real-time interactive interfaces, and scalable frontend architectures.',
      fa: 'پیاده‌سازی پنل‌های مدیریت پیشرفته، رابط‌های تعاملی پرسرعت و معماری ماژولار SPA.',
    },
    featured: true,
  },
  {
    id: 'nextjs',
    code: '02',
    category: 'frontend',
    name: 'Next JS',
    subtitle: {
      en: 'SSR, App Router & Production SEO',
      fa: 'رندر سمت سرور، سئو و اپلیکیشن‌های مدرن',
    },
    level: 94,
    years: 5,
    accentColor: '#E2E8F0',
    glowColor: 'rgba(226, 232, 240, 0.20)',
    tags: ['SSR / SSG', 'App Router', 'SEO', 'Edge Routes'],
    detail: {
      en: 'Engineering high-Lighthouse corporate platforms, social web apps, and server-rendered storefronts.',
      fa: 'توسعه شبکه‌های اجتماعی، پلتفرم‌های فروشگاهی و وب‌سایت‌های بهینه برای موتورهای جستجو.',
    },
    featured: true,
  },
  {
    id: 'javascript',
    code: '03',
    category: 'frontend',
    name: 'JavaScript',
    subtitle: {
      en: 'ES6+, Async Pipelines & DOM Engineering',
      fa: 'جاوااسکریپت مدرن، ناهمگام و مهندسی DOM',
    },
    level: 97,
    years: 6,
    accentColor: '#F7DF1E',
    glowColor: 'rgba(247, 223, 30, 0.22)',
    tags: ['ES2024', 'Async/Await', 'Web APIs', 'Clean Logic'],
    detail: {
      en: 'Deep command of browser runtimes, asynchronous state orchestration, and zero-bloat interactive scripts.',
      fa: 'تسلط کامل بر هسته جاوااسکریپت مدرن، مدیریت رویدادها، کار با APIها و منطق سمت کلاینت.',
    },
    featured: true,
  },
  {
    id: 'typescript',
    code: '04',
    category: 'frontend',
    name: 'TypeScript',
    subtitle: {
      en: 'Strict Type Safety & Scalable Codebases',
      fa: 'کدنویسی تایپ‌محور و معماری مقیاس‌پذیر',
    },
    level: 92,
    years: 4,
    accentColor: '#3178C6',
    glowColor: 'rgba(49, 120, 198, 0.26)',
    tags: ['Generics', 'Strict Mode', 'Contracts', 'Maintainability'],
    detail: {
      en: 'Delivering strongly typed frontend and full-stack interfaces with predictable, bug-resistant contracts.',
      fa: 'ساخت سیستم‌های قابل نگهداری و کم‌خطا با قراردادهای تایپ دقیق در فرانت‌اند و فول‌استک.',
    },
  },
  {
    id: 'tailwind',
    code: '05',
    category: 'frontend',
    name: 'Tailwind CSS',
    subtitle: {
      en: 'Design Tokens & Custom Glass Systems',
      fa: 'دیزاین سیستم مدرن و رابط‌های واکنش‌گرا',
    },
    level: 96,
    years: 5,
    accentColor: '#38BDF8',
    glowColor: 'rgba(56, 189, 248, 0.24)',
    tags: ['Design Systems', 'RTL / LTR', 'Responsive', 'Glassmorphism'],
    detail: {
      en: 'Crafting bespoke dark-mode aesthetics, fluid bilingual LTR/RTL grids, and rapid UI iteration.',
      fa: 'طراحی رابط‌های اختصاصی دوزبانه (راست‌به‌چپ و چپ‌به‌راست) با سرعت بالا و جزئیات بصری دقیق.',
    },
    featured: true,
  },
  {
    id: 'bootstrap',
    code: '06',
    category: 'frontend',
    name: 'Bootstrap',
    subtitle: {
      en: 'Rapid Grid Layouts & Enterprise Portals',
      fa: 'گریدبندی استاندارد و پنل‌های سازمانی',
    },
    level: 94,
    years: 6,
    accentColor: '#8B5CF6',
    glowColor: 'rgba(139, 92, 246, 0.24)',
    tags: ['Grid System', 'RTL Themes', 'E-Commerce UI', 'Cross-Browser'],
    detail: {
      en: 'Building battle-tested enterprise admin portals, online stores, and responsive dashboards across browsers.',
      fa: 'طراحی قالب‌های سازمانی، فروشگاه‌های اینترنتی و پنل‌های اداری سازگار با تمام مرورگرها.',
    },
  },
  {
    id: 'php',
    code: '07',
    category: 'backend',
    name: 'PHP',
    subtitle: {
      en: 'Server-Side Logic & Payment Gateways',
      fa: 'برنامه‌نویسی سمت سرور و درگاه‌های پرداخت',
    },
    level: 93,
    years: 6,
    accentColor: '#7A86B8',
    glowColor: 'rgba(122, 134, 184, 0.24)',
    tags: ['PHP 8+', 'OOP', 'Security', 'Server Logic'],
    detail: {
      en: 'Implementing reliable server business rules, banking gateway integrations, and secure authentication.',
      fa: 'توسعه منطق سمت سرور، اتصال درگاه‌های بانکی و سیستم‌های احراز هویت ایمن با PHP 8.',
    },
    featured: true,
  },
  {
    id: 'laravel',
    code: '08',
    category: 'backend',
    name: 'Laravel',
    subtitle: {
      en: 'Full-Stack Backends, E-Commerce & APIs',
      fa: 'معماری بک‌اند فروشگاه‌ها و APIهای ایمن',
    },
    level: 95,
    years: 6,
    accentColor: '#FF2D20',
    glowColor: 'rgba(255, 45, 32, 0.25)',
    tags: ['Eloquent ORM', 'REST API', 'Auth & RBAC', 'Queues'],
    detail: {
      en: 'Architecting scalable Laravel cores, role-based dashboards, multi-vendor stores, and fast API endpoints.',
      fa: 'طراحی هسته فروشگاه‌های اینترنتی، سطوح دسترسی پیشرفته (RBAC) و وب‌سرویس‌های استاندارد.',
    },
    featured: true,
  },
  {
    id: 'databases',
    code: '09',
    category: 'backend',
    name: 'MySQL & MongoDB',
    subtitle: {
      en: 'Relational Schemas & NoSQL Speed',
      fa: 'طراحی دیتابیس رابطه‌ای و NoSQL پرسرعت',
    },
    level: 90,
    years: 5,
    accentColor: '#10B981',
    glowColor: 'rgba(16, 185, 129, 0.24)',
    tags: ['MySQL', 'MongoDB', 'Indexing', 'Query Tuning'],
    detail: {
      en: 'Designing normalized SQL tables and flexible MongoDB collections tuned for high-throughput web apps.',
      fa: 'مدل‌سازی دقیق جداول رابطه‌ای و کالکشن‌های سریع MongoDB همراه با بهینه‌سازی کوئری‌ها.',
    },
  },
  {
    id: 'rest-apis',
    code: '10',
    category: 'backend',
    name: 'REST API & Auth',
    subtitle: {
      en: 'JSON Contracts, JWT & Integrations',
      fa: 'معماری وب‌سرویس‌ها، JWT و یکپارچه‌سازی',
    },
    level: 92,
    years: 5,
    accentColor: '#00A3FF',
    glowColor: 'rgba(0, 163, 255, 0.24)',
    tags: ['JWT / Sanctum', 'Webhooks', 'Rate Limiting', 'Docs'],
    detail: {
      en: 'Connecting decoupled React/Next.js frontends with hardened Laravel & Node APIs cleanly and securely.',
      fa: 'اتصال یکپارچه فرانت‌اندهای React و Next.js به بک‌اند با استانداردهای امنیتی و توکن‌های JWT.',
    },
  },
  {
    id: 'gsap',
    code: '11',
    category: 'infra',
    name: 'GSAP & WebGL',
    subtitle: {
      en: 'Scroll Choreography & Cinematic Motion',
      fa: 'انیمیشن‌های اسکرولی و موشن سینمایی وب',
    },
    level: 89,
    years: 4,
    accentColor: '#88CE02',
    glowColor: 'rgba(136, 206, 2, 0.24)',
    tags: ['ScrollTrigger', 'Timelines', 'Shaders', '60fps'],
    detail: {
      en: 'Choreographing GPU-smooth scroll reveals, micro-interactions, and atmospheric WebGL canvas scenes.',
      fa: 'طراحی تعاملات روان، انیمیشن‌های همگام با اسکرول و افکت‌های بصری سطح بالا با ۶۰ فریم.',
    },
  },
  {
    id: 'ui-ux',
    code: '12',
    category: 'infra',
    name: 'UI / UX & HTML5',
    subtitle: {
      en: 'Responsive Systems, CSS3 & Accessibility',
      fa: 'طراحی تجربه کاربری، CSS مدرن و واکنش‌گرایی',
    },
    level: 94,
    years: 6,
    accentColor: '#F43F5E',
    glowColor: 'rgba(244, 63, 94, 0.24)',
    tags: ['HTML5', 'CSS3', 'Bilingual UI', 'Wireframing'],
    detail: {
      en: 'Translating brand identity into clear visual hierarchy, high-contrast typography, and frictionless flows.',
      fa: 'تبدیل هویت بصری برند به رابط کاربری دقیق، تایپوگرافی استاندارد و تجربه کاربری روان.',
    },
  },
  {
    id: 'network',
    code: '13',
    category: 'infra',
    name: 'Network & Security',
    subtitle: {
      en: 'Certified Network Infrastructure & Hardening',
      fa: 'مدرک معتبر شبکه، زیرساخت و امنیت سرویس',
    },
    level: 88,
    years: 5,
    accentColor: '#A855F7',
    glowColor: 'rgba(168, 85, 247, 0.26)',
    tags: ['Network+', 'Routing', 'DNS / SSL', 'Server Hardening'],
    detail: {
      en: 'Backing full-stack builds with accredited Network engineering knowledge, Linux deploy, and security hardening.',
      fa: 'پشتیبانی پروژه‌های وب با دانش تخصصی شبکه، تنظیم DNS/SSL، سرور و ایمن‌سازی زیرساخت.',
    },
    featured: true,
  },
  {
    id: 'git-deploy',
    code: '14',
    category: 'infra',
    name: 'Git & Production Ops',
    subtitle: {
      en: 'Version Control, CI Builds & Hosting',
      fa: 'گیت، استقرار پروژه و بهینه‌سازی تولید',
    },
    level: 91,
    years: 5,
    accentColor: '#F97316',
    glowColor: 'rgba(249, 115, 22, 0.24)',
    tags: ['Git / GitHub', 'Vite Build', 'Nginx / Linux', 'Core Vitals'],
    detail: {
      en: 'Managing clean Git workflows, production bundles, Linux deployments, and Lighthouse Core Web Vitals.',
      fa: 'مدیریت حرفه‌ای کد در Git، بیلد بهینه تولید، استقرار روی سرور لینوکس و بهبود سرعت لود.',
    },
  },
];

export function filterSkillsByCategory(
  items: ReadonlyArray<SkillItem>,
  category: SkillCategory
): ReadonlyArray<SkillItem> {
  if (category === 'all') return items;
  return items.filter((item) => item.category === category);
}

export function getSkillCategoryCount(
  items: ReadonlyArray<SkillItem>,
  category: SkillCategory
): number {
  return filterSkillsByCategory(items, category).length;
}
