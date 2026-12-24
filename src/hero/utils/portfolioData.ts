import type { SiteLanguage } from './i18n';

export type PortfolioCategory = 'all' | 'fullstack' | 'frontend' | 'systems';

export type PortfolioVisualKey =
  | 'hodhod'
  | 'sahour'
  | 'voyage'
  | 'koudiran'
  | 'nilix'
  | 'ilia';

export type PortfolioAtmospherePreset =
  | 'amber-solar'
  | 'cyber-ice'
  | 'horizon-cobalt'
  | 'botanical-light'
  | 'telemetry-violet'
  | 'cosmic-nebula';

export interface ProjectSectionTheme {
  mode: 'dark' | 'light';
  atmospherePreset: PortfolioAtmospherePreset;
  sectionBg: string;
  sectionGradient: string;
  topSeamBg: string;
  bottomMeltBg: string;
  gridLine: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accentPrimary: string;
  accentMid: string;
  accentSecondary: string;
  glowA: string;
  glowB: string;
  cornerLeftGlow: string;
  cornerRightGlow: string;
  smokeOpacity: number;
  pillBg: string;
  pillText: string;
  cardIdleBg: string;
  cardIdleBorder: string;
  cardActiveBg: string;
  cardTextActive: string;
  cardTextMuted: string;
}

export interface ProjectCaseStudy {
  overview: string;
  role: string;
  results: readonly string[];
  highlights: readonly string[];
}

export interface ProjectWorkItem {
  id: string;
  index: string;
  indexLabel: string;
  category: Exclude<PortfolioCategory, 'all'>;
  visualKey: PortfolioVisualKey;
  title: Record<SiteLanguage, string>;
  subtitle: Record<SiteLanguage, string>;
  categoryLabel: Record<SiteLanguage, string>;
  stack: string;
  stackTags: readonly string[];
  year: string;
  lighthouse: string;
  liveUrl: string;
  thumbnail: string;
  heroMedia: {
    type: 'image' | 'video';
    src: string;
    objectPosition?: string;
    showcaseMode: 'split-left-subject' | 'split-right-subject' | 'framed-stage';
  };
  themeAccent: {
    primary: string;
    secondary: string;
  };
  sectionTheme: ProjectSectionTheme;
  caseStudy: Record<SiteLanguage, ProjectCaseStudy>;
}

export const PROJECTS: readonly ProjectWorkItem[] = [
  {
    id: 'hodhod-agency',
    index: '01',
    indexLabel: '01',
    category: 'fullstack',
    visualKey: 'hodhod',
    title: {
      en: 'HODHOD AGENCY',
      fa: 'آژانس دیجیتال هدهُد',
    },
    subtitle: {
      en: 'Advertising, Film & Brand Production Studio',
      fa: 'استودیو خلاق تبلیغات، فیلم‌برداری و هویت بصری هدهُد',
    },
    categoryLabel: {
      en: 'ADVERTISING STUDIO',
      fa: 'استودیو تبلیغاتی',
    },
    stack: 'CREATIVE DIRECTION • GSAP • WEBGL',
    stackTags: ['React JS', 'TypeScript', 'GSAP', 'WebGL', 'Tailwind CSS'],
    year: '2026',
    lighthouse: '99 LIGHTHOUSE',
    liveUrl: 'https://mrjs1.dev/works/hodhod-agency',
    thumbnail: '/assets/aistudio/image_405b7c24.png',
    heroMedia: {
      type: 'image',
      src: '/assets/aistudio/image_405b7c24.png',
      objectPosition: '28% 48%',
      showcaseMode: 'split-left-subject',
    },
    themeAccent: {
      primary: '#FF6B00',
      secondary: '#FFB347',
    },
    sectionTheme: {
      mode: 'dark',
      atmospherePreset: 'amber-solar',
      sectionBg: '#060403',
      sectionGradient:
        'radial-gradient(ellipse 68% 66% at 68% 44%, rgba(255, 98, 0, 0.20) 0%, rgba(120, 42, 6, 0.08) 46%, rgba(6, 4, 3, 0.98) 100%)',
      topSeamBg: 'linear-gradient(to bottom, #030305 0%, rgba(6, 4, 3, 0.55) 48%, transparent 100%)',
      bottomMeltBg: 'linear-gradient(to top, #060403 0%, rgba(6, 4, 3, 0.65) 48%, transparent 100%)',
      gridLine: 'rgba(255, 148, 72, 0.055)',
      textPrimary: '#FFF8F2',
      textSecondary: 'rgba(255, 240, 224, 0.78)',
      textMuted: 'rgba(255, 214, 178, 0.56)',
      accentPrimary: '#FF6B00',
      accentMid: '#FF9838',
      accentSecondary: '#FF3D00',
      glowA: 'rgba(255, 107, 0, 0.44)',
      glowB: 'rgba(255, 61, 0, 0.36)',
      cornerLeftGlow:
        'radial-gradient(circle, rgba(255, 107, 0, 0.48) 0%, rgba(255, 152, 56, 0.14) 52%, transparent 78%)',
      cornerRightGlow:
        'radial-gradient(circle, rgba(220, 56, 0, 0.42) 0%, rgba(255, 107, 0, 0.12) 52%, transparent 78%)',
      smokeOpacity: 0.16,
      pillBg: 'linear-gradient(135deg, #FF6B00 0%, #EA580C 60%, #9A3412 100%)',
      pillText: '#FFFFFF',
      cardIdleBg: 'rgba(24, 14, 8, 0.58)',
      cardIdleBorder: 'rgba(255, 140, 64, 0.16)',
      cardActiveBg:
        'linear-gradient(180deg, rgba(42, 22, 10, 0.85) 0%, rgba(16, 8, 4, 0.94) 100%)',
      cardTextActive: '#FFFFFF',
      cardTextMuted: 'rgba(255, 224, 198, 0.65)',
    },
    caseStudy: {
      en: {
        overview:
          'Flagship dark editorial platform for Hodhod Advertising & Content Studio — showcasing sculpted amber rim lighting, orbital crosshair motion graphics, and a high-speed campaign production intake engine.',
        role: 'Lead Full-Stack Architect & Motion Engineer',
        results: [
          '99 Lighthouse Performance across desktop and mobile viewports',
          '+142% average session duration via spatial story transitions',
          'Sub-45ms cached SSR delivery with automated asset optimization',
        ],
        highlights: [
          'Solar amber light-ring sculpture paired with obsidian glass controls',
          'Seamless RTL/LTR typography pairing with zero layout shift',
          'Interactive multi-track service packages & showreel architecture',
        ],
      },
      fa: {
        overview:
          'وب‌سایت پرچمدار استودیو تبلیغاتی و تولید محتوای هدهُد با نورپردازی طلایی-نارنجی روی بوم ابسیدین تیره، گرافیک مداری و سیستم هوشمند ثبت پروژه.',
        role: 'معمار ارشد فول‌استک و طراح موشن',
        results: [
          'امتیاز ۹۹ در تست سرعت و کارایی Lighthouse',
          'افزایش ۱۴۲ درصدی ماندگاری کاربران با گذارهای سینمایی',
          'زمان پاسخ‌گویی زیر ۴۵ میلی‌ثانیه در رندر سمت سرور',
        ],
        highlights: [
          'نورپردازی حلقه‌ای کهربایی در کنار دکمه‌ها و کارت‌های شیشه‌ای تیره',
          'پشتیبانی بومی از چیدمان راست‌به‌چپ و انگلیسی بدون پرش صفحه',
          'ساختار ماژولار برای نمایش پروژه‌های تیزر، عکاسی و برندینگ',
        ],
      },
    },
  },
  {
    id: 'sahour-optic',
    index: '02',
    indexLabel: '02',
    category: 'fullstack',
    visualKey: 'sahour',
    title: {
      en: 'SAHOUR OPTIC',
      fa: 'فروشگاه عینک ساهور',
    },
    subtitle: {
      en: 'Luxury Eyewear Storefront & Laravel Checkout',
      fa: 'فروشگاه اینترنتی تخصصی عینک و فریم‌های لوکس',
    },
    categoryLabel: {
      en: 'E-COMMERCE',
      fa: 'فروشگاه اینترنتی',
    },
    stack: 'LARAVEL • REACT JS • TAILWIND CSS',
    stackTags: ['Laravel', 'PHP', 'React JS', 'Tailwind CSS', 'Bootstrap'],
    year: '2025',
    lighthouse: '98 LIGHTHOUSE',
    liveUrl: 'https://mrjs1.dev/works/sahour-optic',
    thumbnail: '/src/assets/images/work_ecommerce_platform_1797407265085.jpg',
    heroMedia: {
      type: 'image',
      src: '/src/assets/images/work_ecommerce_platform_1797407265085.jpg',
      objectPosition: '50% 45%',
      showcaseMode: 'framed-stage',
    },
    themeAccent: {
      primary: '#00E5FF',
      secondary: '#FF2A4B',
    },
    sectionTheme: {
      mode: 'dark',
      atmospherePreset: 'cyber-ice',
      sectionBg: '#03040A',
      sectionGradient:
        'radial-gradient(ellipse 68% 64% at 72% 45%, rgba(0, 140, 255, 0.16) 0%, rgba(230, 0, 35, 0.08) 48%, rgba(3, 4, 10, 0.98) 100%)',
      topSeamBg: 'linear-gradient(to bottom, #030305 0%, rgba(3, 4, 10, 0.55) 48%, transparent 100%)',
      bottomMeltBg: 'linear-gradient(to top, #03040A 0%, rgba(3, 4, 10, 0.65) 48%, transparent 100%)',
      gridLine: 'rgba(255, 255, 255, 0.036)',
      textPrimary: '#FFFFFF',
      textSecondary: 'rgba(226, 238, 255, 0.78)',
      textMuted: 'rgba(180, 205, 235, 0.54)',
      accentPrimary: '#00E5FF',
      accentMid: '#38BDF8',
      accentSecondary: '#FF2A4B',
      glowA: 'rgba(0, 163, 255, 0.42)',
      glowB: 'rgba(255, 30, 60, 0.40)',
      cornerLeftGlow:
        'radial-gradient(circle, rgba(0, 119, 255, 0.48) 0%, rgba(0, 229, 255, 0.14) 50%, transparent 78%)',
      cornerRightGlow:
        'radial-gradient(circle, rgba(230, 0, 35, 0.45) 0%, rgba(255, 42, 75, 0.14) 50%, transparent 78%)',
      smokeOpacity: 0.92,
      pillBg: 'linear-gradient(180deg, rgba(26, 32, 46, 0.80) 0%, rgba(10, 12, 20, 0.92) 100%)',
      pillText: '#FFFFFF',
      cardIdleBg: 'rgba(255, 255, 255, 0.035)',
      cardIdleBorder: 'rgba(255, 255, 255, 0.09)',
      cardActiveBg:
        'linear-gradient(180deg, rgba(16, 22, 36, 0.80) 0%, rgba(7, 10, 18, 0.94) 100%)',
      cardTextActive: '#FFFFFF',
      cardTextMuted: 'rgba(255, 255, 255, 0.64)',
    },
    caseStudy: {
      en: {
        overview:
          'Editorial luxury eyewear commerce suite powered by a Laravel REST core and React storefront — built for instant lens specification filtering, live inventory sync, and frictionless checkout.',
        role: 'Full-Stack Developer (Laravel & React)',
        results: [
          '38% faster checkout completion across mobile shoppers',
          'Real-time optical prescription & frame sizing validator',
          '98 Lighthouse score with progressive image hydration',
        ],
        highlights: [
          'Laravel inventory locking & multi-gateway payment reconciliation',
          'Interactive frame showcase cards with dark editorial contrast',
          'Custom warehouse and order tracking panel for store operators',
        ],
      },
      fa: {
        overview:
          'فروشگاه اینترنتی لوکس عینک ساهور با هسته قدرتمند Laravel و رابط سریع React JS؛ مجهز به فیلتر پیشرفته عدسی، همگام‌سازی موجودی و تسویه‌حساب آنی.',
        role: 'توسعه‌دهنده فول‌استک (Laravel و React)',
        results: [
          'کاهش ۳۸ درصدی زمان تکمیل خرید در موبایل',
          'اعتبارسنجی هوشمند نمره عینک و ابعاد فریم در سبد خرید',
          'امتیاز ۹۸ Lighthouse با بارگذاری بهینه تصاویر محصولات',
        ],
        highlights: [
          'مدیریت یکپارچه انبار و اتصال امن به درگاه‌های بانکی در Laravel',
          'نمایش سینمایی فریم‌ها با کنتراست بالا و فیلتر آنی',
          'پنل اختصاصی پیگیری سفارش‌ها و مدیریت موجودی شعب',
        ],
      },
    },
  },
  {
    id: 'voyage-lab',
    index: '03',
    indexLabel: '03',
    category: 'frontend',
    visualKey: 'voyage',
    title: {
      en: 'VOYAGE LAB',
      fa: 'پلتفرم سفر ویج لب',
    },
    subtitle: {
      en: 'Interactive Travel & Destination Discovery Engine',
      fa: 'سامانه هوشمند برنامه‌ریزی سفر و کشف مقصدها',
    },
    categoryLabel: {
      en: 'TRAVEL PLATFORM',
      fa: 'پلتفرم گردشگری',
    },
    stack: 'NEXT JS • TYPESCRIPT • MONGODB',
    stackTags: ['Next JS', 'TypeScript', 'MongoDB', 'Tailwind CSS', 'GSAP'],
    year: '2025',
    lighthouse: '99 LIGHTHOUSE',
    liveUrl: 'https://mrjs1.dev/works/voyage-lab',
    thumbnail: '/src/assets/images/work_social_network_1797407266564.jpg',
    heroMedia: {
      type: 'image',
      src: '/src/assets/images/work_social_network_1797407266564.jpg',
      objectPosition: '50% 42%',
      showcaseMode: 'framed-stage',
    },
    themeAccent: {
      primary: '#22D3EE',
      secondary: '#6366F1',
    },
    sectionTheme: {
      mode: 'dark',
      atmospherePreset: 'horizon-cobalt',
      sectionBg: '#040714',
      sectionGradient:
        'radial-gradient(ellipse 70% 62% at 70% 42%, rgba(56, 189, 248, 0.18) 0%, rgba(99, 102, 241, 0.14) 45%, rgba(4, 7, 20, 0.98) 100%)',
      topSeamBg: 'linear-gradient(to bottom, #030305 0%, rgba(4, 7, 20, 0.55) 48%, transparent 100%)',
      bottomMeltBg: 'linear-gradient(to top, #040714 0%, rgba(4, 7, 20, 0.65) 48%, transparent 100%)',
      gridLine: 'rgba(125, 211, 252, 0.045)',
      textPrimary: '#F8FAFC',
      textSecondary: 'rgba(224, 242, 254, 0.80)',
      textMuted: 'rgba(148, 197, 238, 0.58)',
      accentPrimary: '#22D3EE',
      accentMid: '#38BDF8',
      accentSecondary: '#6366F1',
      glowA: 'rgba(34, 211, 238, 0.42)',
      glowB: 'rgba(99, 102, 241, 0.44)',
      cornerLeftGlow:
        'radial-gradient(circle, rgba(34, 211, 238, 0.42) 0%, rgba(56, 189, 248, 0.12) 52%, transparent 78%)',
      cornerRightGlow:
        'radial-gradient(circle, rgba(99, 102, 241, 0.44) 0%, rgba(129, 140, 248, 0.14) 52%, transparent 78%)',
      smokeOpacity: 0.42,
      pillBg: 'linear-gradient(135deg, rgba(14, 116, 144, 0.88) 0%, rgba(49, 46, 129, 0.92) 100%)',
      pillText: '#FFFFFF',
      cardIdleBg: 'rgba(15, 23, 42, 0.52)',
      cardIdleBorder: 'rgba(125, 211, 252, 0.14)',
      cardActiveBg:
        'linear-gradient(180deg, rgba(15, 32, 58, 0.84) 0%, rgba(7, 13, 30, 0.95) 100%)',
      cardTextActive: '#FFFFFF',
      cardTextMuted: 'rgba(224, 242, 254, 0.65)',
    },
    caseStudy: {
      en: {
        overview:
          'High-speed destination planning and social itinerary sharing web app built with Next JS and MongoDB — uniting interactive route previews, instant search indexing, and community trip curation.',
        role: 'Frontend & Next.js Systems Lead',
        results: [
          'Sub-120ms route search across 400+ curated destinations',
          'Hybrid SSR + edge caching serving thousands of concurrent itineraries',
          '99 Lighthouse SEO & Accessibility compliance',
        ],
        highlights: [
          'Interactive itinerary builder with drag-free accessible controls',
          'MongoDB geospatial destination lookup & user trip collections',
          'Smooth GSAP card reveal cadence tuned for mobile touch screens',
        ],
      },
      fa: {
        overview:
          'اپلیکیشن وب برنامه‌ریزی سفر و اشتراک تجربه گردشگری با Next JS و MongoDB؛ شامل جستجوی فوری مسیرها، نقشه‌های تعاملی و گردآوری برنامه سفر.',
        role: 'توسعه‌دهنده ارشد فرانت‌اند و Next.js',
        results: [
          'جستجوی آنی زیر ۱۲۰ میلی‌ثانیه میان بیش از ۴۰۰ مقصد',
          'رندر ترکیبی SSR برای سئوی قدرتمند و سرعت بالای بارگذاری',
          'امتیاز ۹۹ در سئو و دسترس‌پذیری Lighthouse',
        ],
        highlights: [
          'طراحی برنامه سفر تعاملی با رابط کاربری تمیز و مدرن',
          'کوئری‌های جغرافیایی سریع در MongoDB برای پیشنهاد مسیر',
          'انیمیشن‌های روان اسکرول و سازگاری کامل با موبایل',
        ],
      },
    },
  },
  {
    id: 'koudiran',
    index: '04',
    indexLabel: '04',
    category: 'frontend',
    visualKey: 'koudiran',
    title: {
      en: 'KOUDIRAN',
      fa: 'کودایران آگروتک',
    },
    subtitle: {
      en: 'Organic & Compound Agritech Flagship Portal',
      fa: 'پورتال تخصصی کشاورزی هوشمند و کاتالوگ محصولات کودایران',
    },
    categoryLabel: {
      en: 'AGRITECH WEB',
      fa: 'فناوری کشاورزی',
    },
    stack: 'NEXT JS • REACT JS • TAILWIND CSS',
    stackTags: ['Next JS', 'React JS', 'PHP', 'Tailwind CSS', 'SEO'],
    year: '2025',
    lighthouse: '100 LIGHTHOUSE',
    liveUrl: 'https://mrjs1.dev/works/koudiran',
    thumbnail: '/assets/aistudio/image_2acd5971.png',
    heroMedia: {
      type: 'image',
      src: '/assets/aistudio/image_2acd5971.png',
      objectPosition: '76% 52%',
      showcaseMode: 'split-right-subject',
    },
    themeAccent: {
      primary: '#15803D',
      secondary: '#22C55E',
    },
    sectionTheme: {
      mode: 'light',
      atmospherePreset: 'botanical-light',
      sectionBg: '#F4F7F2',
      sectionGradient:
        'radial-gradient(ellipse 64% 68% at 78% 26%, rgba(14, 107, 66, 0.22) 0%, rgba(16, 185, 129, 0.08) 44%, rgba(244, 247, 242, 0.98) 100%)',
      topSeamBg:
        'linear-gradient(to bottom, rgba(3, 3, 5, 0.32) 0%, rgba(244, 247, 242, 0) 100%)',
      bottomMeltBg:
        'linear-gradient(to top, rgba(244, 247, 242, 0.92) 0%, rgba(244, 247, 242, 0.45) 45%, transparent 100%)',
      gridLine: 'rgba(11, 59, 36, 0.055)',
      textPrimary: '#0B2E1E',
      textSecondary: '#1E4633',
      textMuted: '#3B6651',
      accentPrimary: '#15803D',
      accentMid: '#22C55E',
      accentSecondary: '#0E6B42',
      glowA: 'rgba(34, 197, 94, 0.34)',
      glowB: 'rgba(14, 107, 66, 0.34)',
      cornerLeftGlow:
        'radial-gradient(circle, rgba(34, 197, 94, 0.24) 0%, rgba(134, 239, 172, 0.14) 55%, transparent 80%)',
      cornerRightGlow:
        'radial-gradient(circle, rgba(14, 107, 66, 0.26) 0%, rgba(34, 197, 94, 0.12) 55%, transparent 80%)',
      smokeOpacity: 0,
      pillBg: 'linear-gradient(135deg, #22C55E 0%, #16A34A 52%, #0E6B42 100%)',
      pillText: '#FFFFFF',
      cardIdleBg: 'rgba(255, 255, 255, 0.78)',
      cardIdleBorder: 'rgba(14, 107, 66, 0.18)',
      cardActiveBg:
        'linear-gradient(180deg, rgba(255, 255, 255, 0.96) 0%, rgba(232, 245, 236, 0.98) 100%)',
      cardTextActive: '#0B2E1E',
      cardTextMuted: '#2E5C45',
    },
    caseStudy: {
      en: {
        overview:
          'Organic and compound fertilizer flagship portal engineered for Koudiran (Kimia Rouyesh Mehr Pars) — pairing sun-washed botanical minimalism, dynamic emerald horizon curves, and a crisp scientific product navigator.',
        role: 'Full-Stack Web Engineer',
        results: [
          '100 Lighthouse Performance & Core Web Vitals green status',
          '+210% increase in qualified B2B agricultural dealer leads',
          'Structured multi-crop dosage calculator built in React',
        ],
        highlights: [
          'Alabaster & forest-emerald palette inspired by living soil vitality',
          'Automated regional distributor routing & technical PDF sheets',
          'Bilingual Persian/English technical nomenclature alignment',
        ],
      },
      fa: {
        overview:
          'پورتال مدرن و کاتالوگ هوشمند فناوری کشاورزی کودایران؛ ترکیب فضای روشن گیاه‌شناسی، موج زمردی پویا و ساختار علمی محصولات تغذیه گیاهی.',
        role: 'مهندس وب فول‌استک',
        results: [
          'کسب امتیاز کامل ۱۰۰ در عملکرد Lighthouse',
          'رشد ۲۱۰ درصدی درخواست‌های نمایندگی و فروش سازمانی',
          'محاسبه‌گر هوشمند دوز مصرف بر اساس نوع محصول زراعی',
        ],
        highlights: [
          'پالت روشن و سبز زمردی الهام‌گرفته از خاک زنده و شادابی گیاه',
          'مسیریابی هوشمند سفارش به نمایندگان استانی',
          'بهینه‌سازی کامل سئو و سرعت رندر روی اینترنت موبایل',
        ],
      },
    },
  },
  {
    id: 'nilix-tech',
    index: '05',
    indexLabel: '05',
    category: 'systems',
    visualKey: 'nilix',
    title: {
      en: 'NILIX TECH',
      fa: 'نیلیکس تک',
    },
    subtitle: {
      en: '3D Interactive Hardware & Telemetry Console',
      fa: 'پلتفرم سه‌بعدی سخت‌افزار و کنسول تله‌متری زنده',
    },
    categoryLabel: {
      en: 'SYSTEMS & 3D',
      fa: 'سیستم و سه‌بعدی',
    },
    stack: 'REACT JS • WEBGL • NODE.JS',
    stackTags: ['React JS', 'TypeScript', 'WebGL', 'Node.js', 'WebSockets'],
    year: '2024',
    lighthouse: '97 LIGHTHOUSE',
    liveUrl: 'https://mrjs1.dev/works/nilix-tech',
    thumbnail: '/src/assets/images/work_admin_dashboard_1797407266214.jpg',
    heroMedia: {
      type: 'image',
      src: '/src/assets/images/work_admin_dashboard_1797407266214.jpg',
      objectPosition: '50% 42%',
      showcaseMode: 'framed-stage',
    },
    themeAccent: {
      primary: '#A855F7',
      secondary: '#00E5FF',
    },
    sectionTheme: {
      mode: 'dark',
      atmospherePreset: 'telemetry-violet',
      sectionBg: '#05040D',
      sectionGradient:
        'radial-gradient(ellipse 68% 64% at 72% 45%, rgba(139, 92, 246, 0.20) 0%, rgba(0, 229, 255, 0.10) 48%, rgba(5, 4, 13, 0.98) 100%)',
      topSeamBg: 'linear-gradient(to bottom, #030305 0%, rgba(5, 4, 13, 0.55) 48%, transparent 100%)',
      bottomMeltBg: 'linear-gradient(to top, #05040D 0%, rgba(5, 4, 13, 0.65) 48%, transparent 100%)',
      gridLine: 'rgba(167, 139, 250, 0.048)',
      textPrimary: '#FFFFFF',
      textSecondary: 'rgba(233, 228, 255, 0.80)',
      textMuted: 'rgba(196, 181, 253, 0.58)',
      accentPrimary: '#00E5FF',
      accentMid: '#8B5CF6',
      accentSecondary: '#A855F7',
      glowA: 'rgba(0, 229, 255, 0.40)',
      glowB: 'rgba(139, 92, 246, 0.46)',
      cornerLeftGlow:
        'radial-gradient(circle, rgba(0, 229, 255, 0.36) 0%, rgba(56, 189, 248, 0.12) 52%, transparent 78%)',
      cornerRightGlow:
        'radial-gradient(circle, rgba(139, 92, 246, 0.48) 0%, rgba(168, 85, 247, 0.14) 52%, transparent 78%)',
      smokeOpacity: 0.35,
      pillBg: 'linear-gradient(135deg, rgba(109, 40, 217, 0.86) 0%, rgba(14, 116, 144, 0.88) 100%)',
      pillText: '#FFFFFF',
      cardIdleBg: 'rgba(19, 16, 36, 0.54)',
      cardIdleBorder: 'rgba(167, 139, 250, 0.16)',
      cardActiveBg:
        'linear-gradient(180deg, rgba(28, 20, 56, 0.84) 0%, rgba(10, 8, 22, 0.95) 100%)',
      cardTextActive: '#FFFFFF',
      cardTextMuted: 'rgba(221, 214, 254, 0.66)',
    },
    caseStudy: {
      en: {
        overview:
          'Real-time hardware showcase and diagnostic dashboard for Nilix Tech, combining interactive 3D spatial components, live WebSocket node monitoring, and low-latency operations views.',
        role: 'Systems & Frontend Architect',
        results: [
          'Live telemetry updates at <12ms frame budget via throttled buffers',
          'Zero-downtime WebSocket reconnection & offline state resilience',
          'Custom obsidian design language for 24/7 NOC environments',
        ],
        highlights: [
          'Spatial hardware inspector paired with real-time node graphs',
          'Role-based engineering controls & encrypted session audit logs',
          'Adaptive GPU quality scaling across desktop and tablet screens',
        ],
      },
      fa: {
        overview:
          'نمایشگر تعاملی سخت‌افزار و داشبورد مانیتورینگ زنده برای نیلیکس تک؛ ترکیب المان‌های سه‌بعدی و پایش لحظه‌ای نودها با کمترین تاخیر.',
        role: 'معمار سیستم‌ها و فرانت‌اند',
        results: [
          'به‌روزرسانی تله‌متری زنده در زیر ۱۲ میلی‌ثانیه بدون افت فریم',
          'پایداری کامل ارتباط WebSocket و مدیریت هوشمند قطعی',
          'طراحی تاریک اختصاصی متناسب با اتاق‌های مانیتورینگ ۲۴/۷',
        ],
        highlights: [
          'بازرس سه‌بعدی قطعات همگام با نمودارهای وضعیت لحظه‌ای',
          'ثبت لاگ‌های امنیتی و کنترل دسترسی سطوح مهندسی',
          'مقیاس‌پذیری خودکار کیفیت گرافیکی روی سیستم‌های مختلف',
        ],
      },
    },
  },
  {
    id: 'ilia-holding',
    index: '06',
    indexLabel: '06',
    category: 'systems',
    visualKey: 'ilia',
    title: {
      en: 'ILIA HOLDING',
      fa: 'هلدینگ ایلیا',
    },
    subtitle: {
      en: 'Comprehensive Investment, Business Advisory & Tech Platform',
      fa: 'پلتفرم جامع سرمایه‌گذاری، مشاوره کسب‌وکار و توسعه فناوری هلدینگ ایلیا',
    },
    categoryLabel: {
      en: 'ENTERPRISE',
      fa: 'هلدینگ سرمایه‌گذاری',
    },
    stack: 'PHP • LARAVEL • NEXT JS',
    stackTags: ['Laravel', 'PHP', 'Next JS', 'Tailwind CSS', 'Network Security'],
    year: '2024',
    lighthouse: '99 LIGHTHOUSE',
    liveUrl: 'https://mrjs1.dev/works/ilia-holding',
    thumbnail: '/assets/aistudio/image_feece607.png',
    heroMedia: {
      type: 'image',
      src: '/assets/aistudio/image_feece607.png',
      objectPosition: '24% 48%',
      showcaseMode: 'split-left-subject',
    },
    themeAccent: {
      primary: '#38BDF8',
      secondary: '#818CF8',
    },
    sectionTheme: {
      mode: 'dark',
      atmospherePreset: 'cosmic-nebula',
      sectionBg: '#060A18',
      sectionGradient:
        'radial-gradient(ellipse 68% 68% at 70% 42%, rgba(56, 189, 248, 0.22) 0%, rgba(99, 102, 241, 0.16) 44%, rgba(6, 10, 24, 0.98) 100%)',
      topSeamBg: 'linear-gradient(to bottom, #030305 0%, rgba(6, 10, 24, 0.55) 48%, transparent 100%)',
      bottomMeltBg: 'linear-gradient(to top, #060A18 0%, rgba(6, 10, 24, 0.65) 48%, transparent 100%)',
      gridLine: 'rgba(147, 197, 253, 0.045)',
      textPrimary: '#F8FBFF',
      textSecondary: 'rgba(219, 234, 254, 0.80)',
      textMuted: 'rgba(147, 197, 253, 0.60)',
      accentPrimary: '#38BDF8',
      accentMid: '#60A5FA',
      accentSecondary: '#818CF8',
      glowA: 'rgba(56, 189, 248, 0.46)',
      glowB: 'rgba(129, 140, 248, 0.44)',
      cornerLeftGlow:
        'radial-gradient(circle, rgba(56, 189, 248, 0.44) 0%, rgba(59, 130, 246, 0.14) 52%, transparent 78%)',
      cornerRightGlow:
        'radial-gradient(circle, rgba(99, 102, 241, 0.42) 0%, rgba(168, 85, 247, 0.14) 52%, transparent 78%)',
      smokeOpacity: 0.24,
      pillBg: 'linear-gradient(135deg, #38BDF8 0%, #0284C7 56%, #1E3A8A 100%)',
      pillText: '#FFFFFF',
      cardIdleBg: 'rgba(12, 20, 44, 0.60)',
      cardIdleBorder: 'rgba(56, 189, 248, 0.18)',
      cardActiveBg:
        'linear-gradient(180deg, rgba(16, 30, 64, 0.86) 0%, rgba(7, 12, 30, 0.95) 100%)',
      cardTextActive: '#FFFFFF',
      cardTextMuted: 'rgba(191, 219, 254, 0.68)',
    },
    caseStudy: {
      en: {
        overview:
          'Cosmic enterprise investment & business advisory platform for Ilia Holding (Saramed Sarmaye Ilia) — uniting deep-space nebula atmosphere, glassmorphism navigation, and subsidiary governance tools.',
        role: 'Full-Stack & Network Infrastructure Consultant',
        results: [
          'Consolidated 7 subsidiary portals & 165+ completed enterprise projects',
          'Hardened SSL/firewall gateway architecture with 99.98% uptime',
          '98.4% client satisfaction rating across international trade partners',
        ],
        highlights: [
          'Deep cosmos starfield & illuminated lunar visual storytelling',
          'Hardened enterprise network topology backed by accredited IT audits',
          'Bilingual executive portal with specialized consultation routing',
        ],
      },
      fa: {
        overview:
          'پلتفرم جامع سرمایه‌گذاری، مشاوره کسب‌وکار و توسعه فناوری هلدینگ ایلیا (سرآمد سرمایه ایلیا)؛ ترکیب اتمسفر کیهانی نبو‌لا، ناوبری شیشه‌ای و مدیریت یکپارچه شرکت‌های زیرمجموعه.',
        role: 'توسعه‌دهنده فول‌استک و مشاور زیرساخت شبکه',
        results: [
          'تجمیع پرتال ۷ شرکت زیرمجموعه و نمایش بیش از ۱۶۵ پروژه موفق',
          'پیکربندی ایمن فایروال و گواهی‌های SSL با پایداری ۹۹.۹۸٪',
          'کسب رضایت ۹۸.۴ درصدی مشتریان در خدمات مشاوره و بازرگانی',
        ],
        highlights: [
          'فضاسازی عمیق کیهانی با کهکشان، ماه و کاراکتر سه‌بعدی فضانورد',
          'امن‌سازی زیرساخت شبکه بر اساس استانداردهای مهندسی شبکه',
          'پورتال دو‌زبانه با سیستم هوشمند ثبت درخواست مشاوره تخصصی',
        ],
      },
    },
  },
] as const;

export const PORTFOLIO_WORKS = PROJECTS;

export function wrapCarouselIndex(targetIndex: number, total: number): number {
  if (total <= 0) return 0;
  return ((targetIndex % total) + total) % total;
}

export function filterPortfolioItems(
  items: readonly ProjectWorkItem[],
  category: PortfolioCategory
): ProjectWorkItem[] {
  if (category === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

/**
 * Floating glass header & mobile bottom bar stay hidden at initial Hero top
 * and smoothly appear once the user begins scrolling past the upper Hero fold.
 */
export function shouldShowFloatingNav(scrollY: number, heroHeight: number): boolean {
  const safeHeight = Math.max(480, heroHeight || 0);
  const threshold = Math.max(120, Math.round(safeHeight * 0.36));
  return scrollY >= threshold;
}

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'] as const;

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function normalizeAsciiDigits(input: string): string {
  return input.replace(/[۰-۹]/g, (ch) =>
    String(PERSIAN_DIGITS.indexOf(ch as (typeof PERSIAN_DIGITS)[number]))
  );
}

export function parseStatTarget(rawValue: string): {
  target: number;
  suffix: string;
  usePersianDigits: boolean;
} {
  const usePersianDigits = /[۰-۹]/.test(rawValue);
  const ascii = normalizeAsciiDigits(rawValue).trim();
  const match = /^(\d+)(.*)$/.exec(ascii);
  if (!match) {
    return { target: 0, suffix: rawValue, usePersianDigits };
  }
  return {
    target: Number(match[1]) || 0,
    suffix: match[2] || '',
    usePersianDigits,
  };
}

export function formatAnimatedStat(progress: number, rawValue: string): string {
  const clamped = Math.max(0, Math.min(1, progress));
  const { target, suffix, usePersianDigits } = parseStatTarget(rawValue);
  const current = Math.round(target * clamped);
  const formattedNumber = usePersianDigits ? toPersianDigits(current) : String(current);
  return `${formattedNumber}${suffix}`;
}
