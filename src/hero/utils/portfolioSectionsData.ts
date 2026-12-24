import type { SiteLanguage } from './i18n';

export interface ServiceItem {
  id: 'frontend' | 'backend' | 'uiux' | 'network';
  index: string;
  title: Record<SiteLanguage, string>;
  summary: Record<SiteLanguage, string>;
  deliverables: ReadonlyArray<string>;
  accent: string;
  secondaryAccent: string;
  glow: string;
  artworkSrc: string;
  artworkAspect: string;
  artworkAlt: Record<SiteLanguage, string>;
}

export interface TimelineEntry {
  id: string;
  period: Record<SiteLanguage, string>;
  title: Record<SiteLanguage, string>;
  organizationPrefix: Record<SiteLanguage, string>;
  organization: Record<SiteLanguage, string>;
  description: Record<SiteLanguage, string>;
}

export interface TestimonialItem {
  id: string;
  initials: string;
  name: Record<SiteLanguage, string>;
  role: Record<SiteLanguage, string>;
  company: Record<SiteLanguage, string>;
  quote: Record<SiteLanguage, string>;
  projectLabel: Record<SiteLanguage, string>;
  projectHref: string;
  accent: string;
  rating: number;
}

export interface ContactFormValues {
  Name: string;
  Company: string;
  'E-mail': string;
  Phone: string;
  Message: string;
}

export type ContactFieldErrors = Partial<Record<'Name' | 'E-mail' | 'Phone' | 'Message', string>>;

export interface SocialLinkItem {
  id: 'github' | 'linkedin' | 'twitter' | 'telegram' | 'instagram';
  label: string;
  href: string;
}

export const SERVICES_ITEMS: ReadonlyArray<ServiceItem> = [
  {
    id: 'frontend',
    index: '01',
    title: {
      en: 'Frontend Development',
      fa: 'توسعه فرانت‌اند',
    },
    summary: {
      en: 'Modern, responsive user interfaces and interactive dashboards engineered with React JS, Next JS, and TypeScript.',
      fa: 'طراحی و پیاده‌سازی رابط‌های کاربری مدرن، واکنش‌گرا و پنل‌های مدیریت تعاملی با React JS و Next JS.',
    },
    deliverables: ['React JS', 'Next JS', 'TypeScript', 'Admin Panels'],
    accent: '#00E5FF',
    secondaryAccent: '#0077FF',
    glow: 'rgba(0, 229, 255, 0.24)',
    artworkSrc: '/assets/aistudio/image_dc07bbc7.png',
    artworkAspect: '1536 / 1024',
    artworkAlt: {
      en: 'Layered floating translucent cyan glass browser windows illustration',
      fa: 'تصویر سه‌بعدی پنجره‌های مرورگر شیشه‌ای شفاف با نور آبی الکتریک',
    },
  },
  {
    id: 'backend',
    index: '02',
    title: {
      en: 'Backend Engineering',
      fa: 'توسعه بک‌اند',
    },
    summary: {
      en: 'Scalable, secure APIs, e-commerce engines, payment gateways, and role-based architectures built with PHP and Laravel.',
      fa: 'معماری بک‌اند امن، APIهای پرسرعت، فروشگاه‌های اینترنتی و درگاه‌های پرداخت با PHP و Laravel.',
    },
    deliverables: ['PHP 8+', 'Laravel', 'REST APIs', 'MySQL / MongoDB'],
    accent: '#FF2A4B',
    secondaryAccent: '#9E112A',
    glow: 'rgba(255, 42, 75, 0.26)',
    artworkSrc: '/assets/aistudio/image_070da530.png',
    artworkAspect: '1672 / 941',
    artworkAlt: {
      en: 'Smoked glass server stack connected to a glowing crimson database cylinder',
      fa: 'تصویر سه‌بعدی ماژول‌های سرور شیشه‌ای متصل به پایگاه داده با نور قرمز',
    },
  },
  {
    id: 'uiux',
    index: '03',
    title: {
      en: 'UI/UX Design Systems',
      fa: 'طراحی رابط و تجربه کاربری',
    },
    summary: {
      en: 'Clean visual hierarchies, bilingual LTR/RTL layouts, and smooth motion journeys crafted with Tailwind CSS and Bootstrap.',
      fa: 'طراحی سیستم بصری منظم، چیدمان دوزبانه فارسی و انگلیسی و تجربه کاربری روان با Tailwind و Bootstrap.',
    },
    deliverables: ['Tailwind CSS', 'Bootstrap', 'RTL / LTR UI', 'GSAP Motion'],
    accent: '#00E5FF',
    secondaryAccent: '#FF2A4B',
    glow: 'rgba(0, 229, 255, 0.22)',
    artworkSrc: '/assets/aistudio/image_586da8fb.png',
    artworkAspect: '1536 / 1024',
    artworkAlt: {
      en: 'Glass artboard with cyan Bezier curve, anchor points, and floating 3D pen nib',
      fa: 'تصویر سه‌بعدی تخته طراحی شیشه‌ای، منحنی بزیه و ابزار قلم',
    },
  },
  {
    id: 'network',
    index: '04',
    title: {
      en: 'Network Consulting',
      fa: 'مشاوره شبکه و زیرساخت',
    },
    summary: {
      en: 'Certified network infrastructure planning, Linux deployment workflows, DNS/SSL setup, and security hardening.',
      fa: 'مشاوره و راه‌اندازی زیرساخت شبکه، استقرار امن سرور لینوکس، تنظیم DNS/SSL و امنیت اطلاعات.',
    },
    deliverables: ['Network+', 'Linux Deploy', 'DNS & SSL', 'Hardening'],
    accent: '#00E5FF',
    secondaryAccent: '#FF2A4B',
    glow: 'rgba(255, 42, 75, 0.2)',
    artworkSrc: '/assets/aistudio/image_5622df74.png',
    artworkAspect: '1671 / 941',
    artworkAlt: {
      en: 'Central crimson glass hub linked to three cyan peripheral network nodes',
      fa: 'تصویر سه‌بعدی هاب مرکزی شبکه متصل به سه نود پیرامونی شیشه‌ای',
    },
  },
];

export const EDUCATION_ENTRIES: ReadonlyArray<TimelineEntry> = [
  {
    id: 'edu-bsc',
    period: { en: '2019 — Present', fa: '۱۳۹۸ — اکنون' },
    title: { en: 'Software Engineering', fa: 'مهندسی نرم‌افزار' },
    organizationPrefix: { en: 'University', fa: 'دانشگاه' },
    organization: { en: 'Payame Noor Mashhad', fa: 'پیام نور مشهد' },
    description: {
      en: "Pursuing Bachelor's degree in Software Engineering with focus on web architecture and systems.",
      fa: 'ادامه تحصیل در مقطع کارشناسی مهندسی نرم‌افزار با تمرکز بر معماری وب و سیستم‌ها.',
    },
  },
  {
    id: 'edu-diploma',
    period: { en: '2017 — 2019', fa: '۱۳۹۶ — ۱۳۹۸' },
    title: { en: 'Software Diploma', fa: 'دیپلم نرم‌افزار' },
    organizationPrefix: { en: 'College', fa: 'دانشکده' },
    organization: { en: 'Vocational & Technical Institute', fa: 'فنی و حرفه‌ای' },
    description: {
      en: 'Accredited Computer & Software Engineering diploma covering programming fundamentals and databases.',
      fa: 'مدرک معتبر دیپلم کامپیوتر و نرم‌افزار شامل مبانی برنامه‌نویسی و پایگاه داده.',
    },
  },
  {
    id: 'edu-network',
    period: { en: '2018', fa: '۱۳۹۷' },
    title: { en: 'Network Certification', fa: 'مدرک معتبر شبکه' },
    organizationPrefix: { en: 'Institute', fa: 'مرکز' },
    organization: { en: 'Technical Training Center', fa: 'آموزش فنی و حرفه‌ای' },
    description: {
      en: 'Completed specialized network engineering track with official certification in routing and security.',
      fa: 'گذراندن دوره تخصصی مهندسی شبکه و دریافت مدرک رسمی در حوزه زیرساخت و امنیت.',
    },
  },
];

export const EXPERIENCE_ENTRIES: ReadonlyArray<TimelineEntry> = [
  {
    id: 'exp-fullstack',
    period: { en: '2021 — Present', fa: '۱۴۰۰ — اکنون' },
    title: { en: 'Full-Stack Developer', fa: 'برنامه‌نویس فول‌استک' },
    organizationPrefix: { en: 'At', fa: 'در' },
    organization: { en: 'Fanavaran Ettelaat Co.', fa: 'شرکت فناوران اطلاعات' },
    description: {
      en: 'Engineering production web platforms, interactive dashboards, and APIs with React, Next JS, and Laravel.',
      fa: 'توسعه پلتفرم‌های تحت وب، پنل‌های مدیریت تعاملی و APIها با React، Next JS و Laravel.',
    },
  },
  {
    id: 'exp-backend',
    period: { en: '2019 — 2021', fa: '۱۳۹۸ — ۱۴۰۰' },
    title: { en: 'Backend Developer', fa: 'برنامه‌نویس بک‌اند' },
    organizationPrefix: { en: 'At', fa: 'در' },
    organization: { en: 'E-Commerce Startup', fa: 'استارت‌آپ تجارت الکترونیک' },
    description: {
      en: 'Built scalable e-commerce server architectures, checkout pipelines, and REST APIs using PHP and Laravel.',
      fa: 'توسعه معماری سرور فروشگاه‌های اینترنتی، درگاه پرداخت و سرویس‌های REST با PHP و Laravel.',
    },
  },
  {
    id: 'exp-frontend',
    period: { en: '2017 — 2019', fa: '۱۳۹۶ — ۱۳۹۸' },
    title: { en: 'Frontend Developer', fa: 'توسعه‌دهنده فرانت‌اند' },
    organizationPrefix: { en: 'At', fa: 'در' },
    organization: { en: 'Web Design Studio', fa: 'آژانس طراحی وب' },
    description: {
      en: 'Designed and implemented responsive corporate websites and reusable UI systems with clean JavaScript.',
      fa: 'طراحی و پیاده‌سازی وب‌سایت‌های شرکتی واکنش‌گرا و سیستم‌های رابط کاربری با جاوااسکریپت.',
    },
  },
];

export const TESTIMONIAL_ITEMS: ReadonlyArray<TestimonialItem> = [
  {
    id: 'reza-mohammadi',
    initials: 'RM',
    name: { en: 'Reza Mohammadi', fa: 'رضا محمدی' },
    role: { en: 'IT Director', fa: 'مدیر فناوری اطلاعات' },
    company: { en: 'Novin Pardazesh Co.', fa: 'شرکت نوین پردازش' },
    quote: {
      en: 'Arian Javan is a dedicated, highly skilled developer. He delivered our e-commerce platform with exceptional quality and right on schedule. Strongly recommended for ambitious web projects.',
      fa: 'ارین جوان یک برنامه‌نویس بسیار حرفه‌ای و متعهد است. پروژه فروشگاه اینترنتی ما را با کیفیت بالا و دقیقاً در زمان تعیین‌شده تحویل داد. همکاری با او را برای پروژه‌های وب توصیه می‌کنم.',
    },
    projectLabel: { en: 'View Works', fa: 'مشاهده نمونه‌کارها' },
    projectHref: '#portfolio',
    accent: '#00A3FF',
    rating: 5,
  },
  {
    id: 'sara-ahmadi',
    initials: 'SA',
    name: { en: 'Sara Ahmadi', fa: 'سارا احمدی' },
    role: { en: 'Product Manager', fa: 'مدیر محصول' },
    company: { en: 'Noavaran Startup', fa: 'استارت‌آپ نوآوران' },
    quote: {
      en: 'Working with Arian was a great experience. He played a key role in designing and building our admin dashboard, bringing strong React and Laravel expertise plus creative problem solving.',
      fa: 'همکاری با ارین تجربه بسیار خوبی بود. او در طراحی و توسعه پنل مدیریت ما نقش کلیدی داشت و با تسلط قوی بر React و Laravel همیشه راه‌حل‌های خلاقانه ارائه می‌داد.',
    },
    projectLabel: { en: 'View Works', fa: 'مشاهده نمونه‌کارها' },
    projectHref: '#portfolio',
    accent: '#FF2A4B',
    rating: 5,
  },
];

export const SOCIAL_LINKS: ReadonlyArray<SocialLinkItem> = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { id: 'twitter', label: 'X / Twitter', href: 'https://twitter.com/' },
  { id: 'telegram', label: 'Telegram', href: 'https://telegram.org/' },
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com/' },
];

export const SECTIONS_COPY: Record<
  SiteLanguage,
  {
    services: {
      eyebrow: string;
      titlePrefix: string;
      titleHighlight: string;
      subtitle: string;
      deliverablesLabel: string;
      discussLabel: string;
    };
    resume: {
      eyebrow: string;
      titlePrefix: string;
      titleHighlight: string;
      subtitle: string;
      educationHeading: string;
      experienceHeading: string;
      testimonialsEyebrow: string;
      testimonialsTitlePrefix: string;
      testimonialsTitleHighlight: string;
      prevAria: string;
      nextAria: string;
      ratingAria: string;
    };
    contact: {
      eyebrow: string;
      titlePrefix: string;
      titleHighlight: string;
      subtitle: string;
      infoHeading: string;
      nameLabel: string;
      phoneLabel: string;
      emailLabel: string;
      locationLabel: string;
      locationValue: string;
      socialsLabel: string;
      placeholders: {
        Name: string;
        Company: string;
        'E-mail': string;
        Phone: string;
        Message: string;
      };
      labels: {
        Name: string;
        Company: string;
        'E-mail': string;
        Phone: string;
        Message: string;
      };
      submit: string;
      sending: string;
      replyNamed: (name: string) => string;
      replyDefault: string;
      replyDesc: string;
      refLabel: string;
      copyRef: string;
      copied: string;
      sendAnother: string;
      errFormTitle: string;
      errMulti: (count: number) => string;
      errServerTitle: string;
      errServerFallback: string;
      errNetworkTitle: string;
      errNetworkDesc: string;
      retry: string;
      closeAria: string;
      validation: {
        Name: string;
        'E-mail': string;
        Phone: string;
        Message: string;
      };
    };
    footer: {
      tagline: string;
      copyright: string;
      backToTop: string;
    };
  }
> = {
  en: {
    services: {
      eyebrow: 'Services',
      titlePrefix: 'What I ',
      titleHighlight: 'Build',
      subtitle:
        'End-to-end engineering from responsive React frontends and Laravel backends to bilingual design systems and network consulting.',
      deliverablesLabel: 'Core focus',
      discussLabel: 'Discuss a project',
    },
    resume: {
      eyebrow: 'Resume',
      titlePrefix: 'Education & ',
      titleHighlight: 'Experience',
      subtitle:
        'Six years building web platforms and network foundations while staying sharp with modern engineering tools.',
      educationHeading: 'Education & Certifications',
      experienceHeading: 'Work Experience',
      testimonialsEyebrow: 'Testimonials',
      testimonialsTitlePrefix: 'Client ',
      testimonialsTitleHighlight: 'Feedback',
      prevAria: 'Previous testimonial',
      nextAria: 'Next testimonial',
      ratingAria: '5 out of 5 stars',
    },
    contact: {
      eyebrow: 'Contact',
      titlePrefix: 'Start a ',
      titleHighlight: 'Project',
      subtitle:
        'Share a brief about your product, timeline, or technical challenge. I respond directly from Mashhad via email or phone.',
      infoHeading: 'Direct Channels',
      nameLabel: 'Name',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      locationLabel: 'Location',
      locationValue: 'Mashhad, Iran',
      socialsLabel: 'Profiles',
      placeholders: {
        Name: 'Your full name',
        Company: 'Company or brand (optional)',
        'E-mail': 'you@company.com',
        Phone: '+98 9XX XXX XXXX',
        Message: 'Tell me about your project goals, stack, or deadline...',
      },
      labels: {
        Name: 'Your Name *',
        Company: 'Company Name',
        'E-mail': 'Email Address *',
        Phone: 'Phone Number *',
        Message: 'Project Details *',
      },
      submit: 'Send Message',
      sending: 'Sending...',
      replyNamed: (name) => `Thank you, ${name}. Your message is received.`,
      replyDefault: 'Your message has been sent successfully.',
      replyDesc: 'Your inquiry is logged. I will reply via email or phone shortly.',
      refLabel: 'Reference',
      copyRef: 'Copy code',
      copied: 'Copied',
      sendAnother: 'Send another message',
      errFormTitle: 'Please check the highlighted fields',
      errMulti: (count) => `${count} required fields need attention.`,
      errServerTitle: 'Server communication error',
      errServerFallback: 'Could not submit right now. Your message is preserved—please retry.',
      errNetworkTitle: 'Connection failed',
      errNetworkDesc: 'Check your connection and retry. Your message is preserved.',
      retry: 'Try again',
      closeAria: 'Dismiss alert',
      validation: {
        Name: 'Please enter your name (at least 2 characters).',
        'E-mail': 'Please enter a valid email address.',
        Phone: 'Please enter a valid phone number (7–15 digits).',
        Message: 'Please enter project details (at least 5 characters).',
      },
    },
    footer: {
      tagline: 'Full-Stack Developer & Network Specialist — Mashhad',
      copyright: '© 2026 Arian Javan (MR.JS1). All rights reserved.',
      backToTop: 'Back to top',
    },
  },
  fa: {
    services: {
      eyebrow: 'خدمات تخصصی',
      titlePrefix: 'حوزه‌های ',
      titleHighlight: 'فعالیت',
      subtitle:
        'توسعه کامل محصول از فرانت‌اندهای مدرن با React و بک‌اند Laravel تا طراحی سیستم‌های دوزبانه و مشاوره زیرساخت شبکه.',
      deliverablesLabel: 'محورهای تخصصی',
      discussLabel: 'شروع گفتگو',
    },
    resume: {
      eyebrow: 'رزومه و سوابق',
      titlePrefix: 'تحصیلات و ',
      titleHighlight: 'تجربه کاری',
      subtitle:
        '۶ سال تجربه عملی در طراحی و توسعه سیستم‌های وب و زیرساخت شبکه همراه با به‌روزرسانی مداوم دانش فنی.',
      educationHeading: 'مدارک تحصیلی و تخصصی',
      experienceHeading: 'تجربه کاری',
      testimonialsEyebrow: 'نظرات مشتریان',
      testimonialsTitlePrefix: 'بازخورد ',
      testimonialsTitleHighlight: 'همکاری‌ها',
      prevAria: 'نظر قبلی',
      nextAria: 'نظر بعدی',
      ratingAria: 'امتیاز ۵ از ۵',
    },
    contact: {
      eyebrow: 'تماس با من',
      titlePrefix: 'آماده همکاری در ',
      titleHighlight: 'پروژه بعدی',
      subtitle:
        'توضیح کوتاهی درباره ایده، زمان‌بندی یا نیاز فنی پروژه بنویسید؛ در اولین فرصت از طریق ایمیل یا تلفن پاسخ می‌دهم.',
      infoHeading: 'راه‌های ارتباط مستقیم',
      nameLabel: 'نام',
      phoneLabel: 'تلفن',
      emailLabel: 'ایمیل',
      locationLabel: 'محل سکونت',
      locationValue: 'مشهد، ایران',
      socialsLabel: 'شبکه‌های اجتماعی',
      placeholders: {
        Name: 'نام و نام خانوادگی',
        Company: 'نام شرکت یا برند (اختیاری)',
        'E-mail': 'name@company.com',
        Phone: '۰۹۰۳۸۲۲۷۰۵۹',
        Message: 'درباره هدف پروژه، امکانات مورد نیاز یا زمان تحویل بنویسید...',
      },
      labels: {
        Name: 'نام شما *',
        Company: 'نام شرکت',
        'E-mail': 'آدرس ایمیل *',
        Phone: 'شماره تماس *',
        Message: 'توضیحات پروژه *',
      },
      submit: 'ارسال پیام',
      sending: 'در حال ارسال...',
      replyNamed: (name) => `ممنون ${name}، پیام شما با موفقیت ثبت شد.`,
      replyDefault: 'پیام شما با موفقیت ارسال شد.',
      replyDesc: 'درخواست شما ثبت شده است و در کوتاه‌ترین زمان از طریق ایمیل یا تماس پاسخ می‌دهم.',
      refLabel: 'کد پیگیری',
      copyRef: 'کپی کد',
      copied: 'کپی شد',
      sendAnother: 'ارسال پیام جدید',
      errFormTitle: 'لطفاً فیلدهای مشخص‌شده را بررسی کنید',
      errMulti: (count) => `تعداد ${count} فیلد نیاز به اصلاح دارد.`,
      errServerTitle: 'خطا در ارتباط با سرور',
      errServerFallback: 'ثبت پیام انجام نشد. متن پیام شما حفظ شده است؛ دوباره تلاش کنید.',
      errNetworkTitle: 'اتصال برقرار نشد',
      errNetworkDesc: 'اتصال اینترنت را بررسی کرده و دوباره تلاش کنید. اطلاعات شما حفظ شده است.',
      retry: 'تلاش مجدد',
      closeAria: 'بستن اعلان',
      validation: {
        Name: 'لطفاً نام خود را وارد کنید (حداقل ۲ کاراکتر).',
        'E-mail': 'لطفاً یک آدرس ایمیل معتبر وارد کنید.',
        Phone: 'لطفاً یک شماره تلفن معتبر وارد کنید (۷ تا ۱۵ رقم).',
        Message: 'لطفاً توضیحات پروژه را وارد کنید (حداقل ۵ کاراکتر).',
      },
    },
    footer: {
      tagline: 'برنامه‌نویس فول‌استک و متخصص شبکه — مشهد',
      copyright: '© ۱۴۰۵ ارین جوان (MR.JS1). تمامی حقوق محفوظ است.',
      backToTop: 'بازگشت به بالا',
    },
  },
};

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

export function normalizeContactDigits(value: string): string {
  return String(value ?? '').replace(/[۰-۹٠-٩]/g, (ch) => {
    const pIdx = PERSIAN_DIGITS.indexOf(ch);
    if (pIdx !== -1) return String(pIdx);
    const aIdx = ARABIC_DIGITS.indexOf(ch);
    if (aIdx !== -1) return String(aIdx);
    return ch;
  });
}

export function validateContactValues(
  values: ContactFormValues,
  lang: SiteLanguage
): ContactFieldErrors {
  const messages = SECTIONS_COPY[lang].contact.validation;
  const errors: ContactFieldErrors = {};

  if (!values.Name.trim() || values.Name.trim().length < 2) {
    errors.Name = messages.Name;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values['E-mail'].trim())) {
    errors['E-mail'] = messages['E-mail'];
  }

  const digits = normalizeContactDigits(values.Phone).replace(/\D/g, '');
  if (!digits || digits.length < 7 || digits.length > 15) {
    errors.Phone = messages.Phone;
  }

  if (!values.Message.trim() || values.Message.trim().length < 5) {
    errors.Message = messages.Message;
  }

  return errors;
}
