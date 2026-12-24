export type SiteLanguage = 'en' | 'fa';

export const DEFAULT_LANGUAGE: SiteLanguage = 'en';
export const LANGUAGE_STORAGE_KEY = 'mrjs1.lang';

export interface CyberNavLabels {
  brandSubtitle: string;
  items: ReadonlyArray<{
    id: string;
    number: string;
    label: string;
    href: string;
  }>;
  contactCta: string;
  homeAria: string;
  menuToggleAria: string;
  mobileContact: string;
}

export interface SiteDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: CyberNavLabels;
  hero: {
    leftTitleLine1: string;
    leftTitleLine2: string;
    leftMeta1: string;
    leftMeta2: string;
    rightTitleLine1: string;
    rightTitleLine2: string;
    rightMeta1: string;
    rightMeta2: string;
    cta: string;
    ctaAria: string;
    hudLeft: string;
    hudScroll: string;
    hudLatency: string;
  };
  aboutCyber: {
    tag: string;
    titleLine1: string;
    titleLine2Prefix: string;
    titleHighlight: string;
    bio: string;
    stats: ReadonlyArray<{
      value: string;
      label: string;
    }>;
    details: ReadonlyArray<{
      label: string;
      value: string;
      href?: string;
    }>;
    storyCta: string;
    storyCtaAria: string;
    contactCta: string;
    hudLeft: string;
    hudScroll: string;
    hudLatency: string;
  };
  storyModal: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    closeAria: string;
    summary: string;
    milestones: ReadonlyArray<{
      period: string;
      title: string;
      detail: string;
    }>;
    worksBtn: string;
    contactBtn: string;
  };
  portfolioCyber: {
    eyebrow: string;
    featuredLabel: string;
    selectedHeading: string;
    itemsCountLabel: string;
    viewLiveCta: string;
    caseStudyAria: string;
    prevAria: string;
    nextAria: string;
    closeModalAria: string;
    overviewHeading: string;
    roleHeading: string;
    stackHeading: string;
    resultsHeading: string;
    highlightsHeading: string;
    launchCta: string;
    discussCta: string;
    hudLeft: string;
    hudScroll: string;
    hudLatency: string;
  };
  skillsCyber: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    spotlightLabel: string;
    yearsSuffix: string;
    proficiencyLabel: string;
    capabilitiesLabel: string;
    hudLeft: string;
    hudScroll: string;
    hudLatency: string;
  };
  legacyDom: Record<string, string>;
  legacyPlaceholders: Record<string, string>;
}

export const SITE_COPY: Record<SiteLanguage, SiteDictionary> = {
  en: {
    meta: {
      title: 'Arian Javan | Full-Stack Developer — MR.JS1',
      description:
        'Arian Javan (MR.JS1) — Full-stack developer in Mashhad with 6 years of experience in React JS, Next JS, TypeScript, PHP, Laravel, Tailwind CSS, and Network Infrastructure.',
    },
    nav: {
      brandSubtitle: 'PORTFOLIO // CREATIVE DEV',
      items: [
        { id: 'home', number: '01 /', label: 'HOME', href: '#home' },
        { id: 'about-us', number: '02 /', label: 'ABOUT', href: '#about-us' },
        { id: 'portfolio', number: '03 /', label: 'WORKS', href: '#portfolio' },
        { id: 'skills', number: '04 /', label: 'SKILLS', href: '#skills' },
        { id: 'resume', number: '05 /', label: 'RESUME', href: '#resume' },
      ],
      contactCta: 'CONTACT',
      homeAria: 'MR.JS1 Portfolio Home',
      menuToggleAria: 'Toggle navigation menu',
      mobileContact: 'CONTACT',
    },
    hero: {
      leftTitleLine1: 'CREATIVE',
      leftTitleLine2: 'DEVELOPER',
      leftMeta1: '01 // ARCHITECTING DIGITAL ANOMALIES',
      leftMeta2: 'SYS_OVERRIDE: ONLINE // [2026]',
      rightTitleLine1: 'DIGITAL',
      rightTitleLine2: 'EXPERIENCES',
      rightMeta1: '02 // PUSHING THE BOUNDARIES OF CODE',
      rightMeta2: 'ERROR_CODE: 404 // NOT_FOUND',
      cta: 'ENTER EXPERIENCE',
      ctaAria: 'Enter portfolio experience',
      hudLeft: 'AWWWARDS SOTD // SITE OF THE YEAR NOMINEE',
      hudScroll: 'SCROLL TO EXPLORE',
      hudLatency: 'LATENCY: 12MS // 404_LAB',
    },
    aboutCyber: {
      tag: 'ABOUT ME // ARIAN JAVAN',
      titleLine1: 'Full-Stack Craft',
      titleLine2Prefix: 'Backed by',
      titleHighlight: '6 Years',
      bio: "I'm Arian Javan — a full-stack developer based in Mashhad with 6 years of experience building scalable, high-performance web applications. Specializing in React JS, Next JS, JavaScript, PHP, Laravel, Bootstrap, and Tailwind CSS, I transform ideas into e-commerce platforms, custom admin dashboards, corporate websites, and social web apps — backed by a Software Engineering diploma and certified Network Infrastructure expertise.",
      stats: [
        { value: '25+', label: 'Completed Projects' },
        { value: '6', label: 'Years Experience' },
        { value: '15+', label: 'Happy Clients' },
      ],
      details: [
        { label: 'NAME', value: 'Arian Javan' },
        { label: 'PHONE', value: '+98 903 822 7059', href: 'tel:+989038227059' },
        { label: 'EMAIL', value: 'arianjswan@gmail.com', href: 'mailto:arianjswan@gmail.com' },
        { label: 'LOCATION', value: 'Mashhad, IR' },
      ],
      storyCta: 'My Story',
      storyCtaAria: 'Read Arian Javan story',
      contactCta: 'Start a Project',
      hudLeft: 'MR.JS1 // MASHHAD_NODE',
      hudScroll: 'SCROLL TO WORKS',
      hudLatency: 'STACK: REACT · NEXT · LARAVEL',
    },
    storyModal: {
      eyebrow: '— FULL-STACK PROFILE · MR.JS1',
      titlePrefix: 'Engineering Digital Products with ',
      titleHighlight: 'Speed & Precision',
      closeAria: 'Close story dialog',
      summary:
        'Arian Javan combines 6 years of full-stack JavaScript and PHP/Laravel development with formal Software Engineering and certified Network Infrastructure training — delivering resilient architectures from frontend UI to backend APIs.',
      milestones: [
        {
          period: '01 · FRONTEND',
          title: 'React, Next.js & Modern UI',
          detail:
            'Crafting responsive interfaces, interactive web apps, and custom admin dashboards with React JS, Next JS, Bootstrap, and Tailwind CSS.',
        },
        {
          period: '02 · BACKEND',
          title: 'PHP, Laravel & Data APIs',
          detail:
            'Architecting secure e-commerce engines, authentication pipelines, and clean RESTful backends with PHP, Laravel, and MongoDB.',
        },
        {
          period: '03 · INFRASTRUCTURE',
          title: 'Certified Network Specialist',
          detail:
            'Combining a Software Engineering diploma with accredited IT network engineering for reliable deployments and hardened security.',
        },
      ],
      worksBtn: 'VIEW WORKS',
      contactBtn: 'CONTACT ME',
    },
    portfolioCyber: {
      eyebrow: 'SELECTED WEBSITES',
      featuredLabel: 'FEATURED WORK',
      selectedHeading: 'SELECTED WEBSITES',
      itemsCountLabel: '06 ITEMS',
      viewLiveCta: 'VIEW LIVE',
      caseStudyAria: 'Open project case study',
      prevAria: 'Previous project',
      nextAria: 'Next project',
      closeModalAria: 'Close case study drawer',
      overviewHeading: 'Project Overview',
      roleHeading: 'Role & Architecture',
      stackHeading: 'Core Technology Stack',
      resultsHeading: 'Measured Outcomes',
      highlightsHeading: 'Engineering Highlights',
      launchCta: 'LAUNCH PROJECT',
      discussCta: 'Start a Similar Project',
      hudLeft: 'AWWWARDS SOTD // SITE OF THE YEAR NOMINEE',
      hudScroll: 'SCROLL TO EXPLORE',
      hudLatency: 'LATENCY: 12MS // 404_LAB',
    },
    skillsCyber: {
      eyebrow: 'SKILLS & CORE STACK // 14 CAPABILITIES',
      titlePrefix: 'Full-Stack ',
      titleHighlight: 'Arsenal',
      subtitle:
        'From reactive React & Next.js interfaces and Laravel APIs to MongoDB databases, GSAP motion, and certified network security — every layer engineered cleanly.',
      spotlightLabel: 'SELECTED CAPABILITY',
      yearsSuffix: 'YRS EXP',
      proficiencyLabel: 'MASTERY LEVEL',
      capabilitiesLabel: 'KEY CAPABILITIES',
      hudLeft: 'FULL-STACK // REACT · NEXT · LARAVEL · NETWORK',
      hudScroll: 'SCROLL TO RESUME',
      hudLatency: 'RUNTIME: PRODUCTION // 99_UPTIME',
    },
    legacyDom: {
      'nav.home': 'Home',
      'nav.portfolio': 'Portfolio',
      'nav.about': 'About Me',
      'nav.resume': 'Resume',
      'nav.contact': 'Contact',
      'header.contact': 'Contact Me',
      'portfolio.subtitle': 'Portfolio',
      'portfolio.title': 'Selected Projects & Builds',
      'portfolio.p1.title': 'E-Commerce Platform',
      'portfolio.p1.descr': 'Full-featured online store engineered with Laravel and Bootstrap.',
      'portfolio.p2.title': 'Custom Admin Dashboard',
      'portfolio.p2.descr': 'Modern interactive analytics and management dashboard built with React JS and Tailwind CSS.',
      'portfolio.p3.title': 'Social Network Web App',
      'portfolio.p3.descr': 'High-speed social media frontend experience powered by Next JS and MongoDB.',
      'portfolio.p4.title': 'Corporate Web Portal',
      'portfolio.p4.descr': 'Tailored brand presence crafted with core HTML, CSS, and modern JavaScript.',
      'about.subtitle': 'About Me',
      'about.title': 'Full-Stack Developer with 6 Years of Experience',
      'about.stat1.num': '25+',
      'about.stat1.label': 'Completed Projects',
      'about.stat2.num': '6',
      'about.stat2.label': 'Years Experience',
      'about.stat3.num': '15+',
      'about.stat3.label': 'Happy Clients',
      'about.p1':
        "I'm Arian Javan, a full-stack developer with 6 years of experience in web design and engineering. My core expertise spans React JS, Next JS, JavaScript, PHP, Laravel, Bootstrap, and Tailwind CSS, delivering projects ranging from e-commerce platforms and custom admin dashboards to corporate websites and social networks.",
      'about.p2':
        "I also hold an accredited Network Certification and a Software Engineering diploma, equipping me to solve challenges across the IT stack. Based in Mashhad, I'm always ready to collaborate on ambitious and challenging projects.",
      'about.cta': 'Contact Me',
      'about.info.nameLabel': 'Name',
      'about.info.nameValue': 'Arian Javan',
      'about.info.phoneLabel': 'Phone',
      'about.info.phoneValue': '+98 903 822 7059',
      'about.info.emailLabel': 'Email',
      'about.info.locationLabel': 'Location',
      'about.info.locationValue': 'Mashhad',
      'services.s1.title': 'Frontend Development',
      'services.s1.descr': 'Modern, responsive user interfaces engineered with React JS and Next JS.',
      'services.s2.title': 'Backend Engineering',
      'services.s2.descr': 'Scalable, secure APIs and server architectures built with PHP and Laravel.',
      'services.s3.title': 'UI/UX Design',
      'services.s3.descr': 'Clean visual systems and smooth user journeys crafted with Bootstrap and Tailwind.',
      'services.s4.title': 'Network Consulting',
      'services.s4.descr': 'Network infrastructure planning, hardening, and security advisory.',
      'resume.subtitle': 'Resume',
      'resume.title': 'Education & Hands-On Experience',
      'resume.intro':
        'Across 6 years in web development and networking, I have delivered diverse production systems while continuously sharpening my stack with modern technologies.',
      'resume.edu.heading': 'Education & Certifications',
      'resume.edu1.date': '2019 - Present',
      'resume.edu1.title': 'Software Engineering',
      'resume.edu1.prefix': 'University —',
      'resume.edu1.school': 'Payame Noor Mashhad',
      'resume.edu1.descr': "Pursuing Bachelor's degree in Software Engineering.",
      'resume.edu2.date': '2017 - 2019',
      'resume.edu2.title': 'Software Diploma',
      'resume.edu2.prefix': 'Technical College —',
      'resume.edu2.school': 'Vocational & Technical Institute',
      'resume.edu2.descr': 'Accredited Computer & Software Engineering diploma.',
      'resume.edu3.date': '2018',
      'resume.edu3.title': 'Network Certification',
      'resume.edu3.prefix': 'Institute —',
      'resume.edu3.school': 'Technical Training Center',
      'resume.edu3.descr': 'Completed specialized network engineering track with official certification.',
      'resume.exp.heading': 'Work Experience',
      'resume.exp1.date': '2021 - Present',
      'resume.exp1.title': 'Full-Stack Developer',
      'resume.exp1.prefix': 'At',
      'resume.exp1.company': 'Fanavaran Ettelaat Co.',
      'resume.exp1.descr': 'Engineering production web platforms using modern frontend & backend stacks.',
      'resume.exp2.date': '2019 - 2021',
      'resume.exp2.title': 'Backend Developer',
      'resume.exp2.prefix': 'At',
      'resume.exp2.company': 'E-Commerce Startup',
      'resume.exp2.descr': 'Built e-commerce server architectures and APIs powered by PHP and Laravel.',
      'resume.exp3.date': '2017 - 2019',
      'resume.exp3.title': 'Frontend Developer',
      'resume.exp3.prefix': 'At',
      'resume.exp3.company': 'Web Design Studio',
      'resume.exp3.descr': 'Designed and implemented responsive corporate websites and UI systems.',
      'resume.tools.heading': 'Core Stack & Skills',
      'testimonials.subtitle': 'Testimonials',
      'testimonials.title': 'What Clients Say About Working With Me',
      'testimonials.t1.name': 'Reza Mohammadi',
      'testimonials.t1.rolePrefix': 'IT Director at',
      'testimonials.t1.company': 'Novin Pardazesh Co.',
      'testimonials.t1.quote':
        'Arian Javan is a dedicated, highly skilled developer. He delivered our e-commerce platform with exceptional quality and right on schedule. Strongly recommended for web projects.',
      'testimonials.t2.name': 'Sara Ahmadi',
      'testimonials.t2.rolePrefix': 'Product Manager at',
      'testimonials.t2.company': 'Noavaran Startup',
      'testimonials.t2.quote':
        'Working with Arian was a great experience. He played a key role in designing and building our admin dashboard, bringing strong React and Laravel expertise plus creative problem solving.',
      'testimonials.cta': 'View Project',
      'contact.subtitle': 'Contact',
      'contact.title': 'Ready to Collaborate on Your Next Project',
      'contact.replyTitle': 'Message sent successfully!',
      'contact.replyText': 'Thank you for reaching out. I will get back to you shortly.',
      'contact.refLabel': 'Reference:',
      'contact.sendAnother': 'Send another message',
      'contact.copyRef': 'Copy reference code',
      'contact.errTitle': 'Failed to send message',
      'contact.errText': 'Please review the highlighted fields and try again.',
      'contact.retry': 'Try again',
      'contact.submit': 'Send Message',
      'avatar.name': 'Arian Javan',
      'avatar.roleLabel': 'Specialty:',
      'avatar.roleValue': 'Full-Stack Developer',
      'avatar.cta': 'Contact Me!',
    },
    legacyPlaceholders: {
      Name: 'Your Name*',
      Company: 'Company Name',
      'E-mail': 'Email Address*',
      Phone: 'Phone Number*',
      Message: 'Project Details*',
    },
  },
  fa: {
    meta: {
      title: 'ارین جوان | برنامه نویس فول استک مشهد — MR.JS1',
      description:
        'ارین جوان - برنامه نویس فول استک با ۶ سال سابقه کار در زمینه طراحی و توسعه وب. متخصص در React JS, Next JS, JavaScript, PHP, Laravel و شبکه.',
    },
    nav: {
      brandSubtitle: 'پورتفولیو // توسعه‌دهنده خلاق',
      items: [
        { id: 'home', number: '۰۱ /', label: 'خانه', href: '#home' },
        { id: 'about-us', number: '۰۲ /', label: 'درباره من', href: '#about-us' },
        { id: 'portfolio', number: '۰۳ /', label: 'نمونه‌کارها', href: '#portfolio' },
        { id: 'skills', number: '۰۴ /', label: 'مهارت‌ها', href: '#skills' },
        { id: 'resume', number: '۰۵ /', label: 'رزومه', href: '#resume' },
      ],
      contactCta: 'تماس با من',
      homeAria: 'صفحه اصلی پورتفولیو MR.JS1',
      menuToggleAria: 'باز و بسته کردن منو',
      mobileContact: 'تماس',
    },
    hero: {
      leftTitleLine1: 'توسعه‌دهنده',
      leftTitleLine2: 'خلاق وب',
      leftMeta1: '۰۱ // معماری سیستم‌های دیجیتال و رابط‌های مدرن',
      leftMeta2: 'SYS_OVERRIDE: ONLINE // [2026]',
      rightTitleLine1: 'تجربه‌های',
      rightTitleLine2: 'دیجیتال',
      rightMeta1: '۰۲ // عبور از مرزهای معمول کدنویسی و طراحی',
      rightMeta2: 'ERROR_CODE: 404 // NOT_FOUND',
      cta: 'شروع تجربه',
      ctaAria: 'ورود به بخش نمونه‌کارها',
      hudLeft: 'AWWWARDS SOTD // نامزد برترین طراحی سال',
      hudScroll: 'اسکرول برای کاوش',
      hudLatency: 'LATENCY: 12MS // 404_LAB',
    },
    aboutCyber: {
      tag: 'درباره من // ارین جوان',
      titleLine1: 'برنامه‌نویس فول‌استک',
      titleLine2Prefix: 'با پشتوانه',
      titleHighlight: '۶ سال تجربه',
      bio: 'من ارین جوان، برنامه‌نویس فول‌استک ساکن مشهد با ۶ سال سابقه تخصصی در طراحی و توسعه وب هستم. با تمرکز بر تکنولوژی‌های React JS، Next JS، JavaScript، PHP، Laravel، Bootstrap و Tailwind، پروژه‌های متعددی از فروشگاه‌های اینترنتی و پنل‌های مدیریت تا سایت‌های شرکتی و شبکه‌های اجتماعی را خلق کرده‌ام و با داشتن مدرک معتبر شبکه و دیپلم نرم‌افزار، همیشه آماده پروژه‌های جذاب و چالشی هستم.',
      stats: [
        { value: '۲۵+', label: 'پروژه‌های انجام‌شده' },
        { value: '۶', label: 'سال تجربه' },
        { value: '۱۵+', label: 'مشتریان راضی' },
      ],
      details: [
        { label: 'نام', value: 'ارین جوان' },
        { label: 'تلفن', value: '۰۹۰۳۸۲۲۷۰۵۹', href: 'tel:+989038227059' },
        { label: 'ایمیل', value: 'arianjswan@gmail.com', href: 'mailto:arianjswan@gmail.com' },
        { label: 'محل سکونت', value: 'مشهد' },
      ],
      storyCta: 'داستان و مسیر من',
      storyCtaAria: 'مطالعه داستان من',
      contactCta: 'شروع همکاری',
      hudLeft: 'MR.JS1 // گره فنی مشهد',
      hudScroll: 'مشاهده نمونه‌کارها',
      hudLatency: 'STACK: REACT · NEXT · LARAVEL',
    },
    storyModal: {
      eyebrow: '— پروفایل فول‌استک · MR.JS1',
      titlePrefix: 'ترکیب مهندسی نرم‌افزار با ',
      titleHighlight: 'تجربه کاربری متمایز',
      closeAria: 'بستن پنجره',
      summary:
        'ارین جوان با ۶ سال تجربه در توسعه فول‌استک جاوااسکریپت و PHP/Laravel در کنار دیپلم نرم‌افزار و مدرک معتبر شبکه، محصولاتی سریع، امن و مقیاس‌پذیر را از لایه رابط کاربری تا سرور پیاده‌سازی می‌کند.',
      milestones: [
        {
          period: '۰۱ · فرانت‌اند',
          title: 'React، Next.js و رابط مدرن',
          detail:
            'طراحی و پیاده‌سازی رابط‌های واکنش‌گرا، پنل‌های مدیریت سفارشی و اپلیکیشن‌های تعاملی با React JS، Next JS، Bootstrap و Tailwind.',
        },
        {
          period: '۰۲ · بک‌اند',
          title: 'PHP، Laravel و معماری API',
          detail:
            'توسعه هسته فروشگاه‌های اینترنتی، سرویس‌های احراز هویت و APIهای پرسرعت و امن با PHP، Laravel و MongoDB.',
        },
        {
          period: '۰۳ · زیرساخت و شبکه',
          title: 'دیپلم نرم‌افزار و مدرک شبکه',
          detail:
            'تسلط بر اصول مهندسی نرم‌افزار و زیرساخت شبکه برای استقرار پایدار، امنیت بالا و عملکرد بهینه سرویس‌ها.',
        },
      ],
      worksBtn: 'مشاهده نمونه‌کارها',
      contactBtn: 'تماس با من',
    },
    portfolioCyber: {
      eyebrow: 'نمونه‌کارهای منتخب',
      featuredLabel: 'پروژه برگزیده',
      selectedHeading: 'وب‌سایت‌های منتخب',
      itemsCountLabel: '۰۶ پروژه',
      viewLiveCta: 'مشاهده آنلاین',
      caseStudyAria: 'باز کردن جزئیات فنی پروژه',
      prevAria: 'پروژه قبلی',
      nextAria: 'پروژه بعدی',
      closeModalAria: 'بستن پنجره جزئیات',
      overviewHeading: 'معرفی و چالش پروژه',
      roleHeading: 'نقش و معماری سیستم',
      stackHeading: 'تکنولوژی‌های کلیدی',
      resultsHeading: 'دستاوردها و نتایج فنی',
      highlightsHeading: 'ویژگی‌های مهندسی و پیاده‌سازی',
      launchCta: 'اجرای پروژه',
      discussCta: 'سفارش پروژه مشابه',
      hudLeft: 'AWWWARDS SOTD // نامزد برترین طراحی سال',
      hudScroll: 'اسکرول برای کاوش',
      hudLatency: 'LATENCY: 12MS // 404_LAB',
    },
    skillsCyber: {
      eyebrow: 'مهارت‌ها و تکنولوژی‌ها // ۱۴ تخصص فنی',
      titlePrefix: 'زرادخانه فنی و ',
      titleHighlight: 'مهارت‌ها',
      subtitle:
        'از طراحی رابط‌های مدرن با React و Next.js تا معماری بک‌اند با PHP و Laravel، دیتابیس‌های SQL/NoSQL، انیمیشن‌های وب و زیرساخت امن شبکه.',
      spotlightLabel: 'جزئیات مهارت انتخاب‌شده',
      yearsSuffix: 'سال تجربه',
      proficiencyLabel: 'سطح تسلط',
      capabilitiesLabel: 'توانمندی‌های کلیدی',
      hudLeft: 'FULL-STACK // REACT · NEXT · LARAVEL · NETWORK',
      hudScroll: 'مشاهده رزومه و سوابق',
      hudLatency: 'RUNTIME: PRODUCTION // 99_UPTIME',
    },
    legacyDom: {
      'nav.home': 'خانه',
      'nav.portfolio': 'نمونه‌کارها',
      'nav.about': 'درباره من',
      'nav.resume': 'رزومه من',
      'nav.contact': 'تماس با من',
      'header.contact': 'تماس با من',
      'portfolio.subtitle': 'نمونه‌کارها',
      'portfolio.title': 'پروژه‌هایی که انجام دادم',
      'portfolio.p1.title': 'فروشگاه اینترنتی',
      'portfolio.p1.descr': 'توسعه فروشگاه اینترنتی با استفاده از فریمورک Laravel و بوت استرپ',
      'portfolio.p2.title': 'پنل مدیریت',
      'portfolio.p2.descr': 'پیاده‌سازی پنل مدیریت با React JS و Tailwind CSS',
      'portfolio.p3.title': 'شبکه اجتماعی',
      'portfolio.p3.descr': 'توسعه بخش فرانت‌اند شبکه اجتماعی با Next JS',
      'portfolio.p4.title': 'سایت شرکتی',
      'portfolio.p4.descr': 'طراحی و توسعه سایت شرکتی با استفاده از تکنولوژی‌های اصلی وب',
      'about.subtitle': 'درباره من',
      'about.title': 'برنامه نویس فول استک با 6 سال تجربه',
      'about.stat1.num': '۲۵+',
      'about.stat1.label': 'پروژه‌های انجام‌شده',
      'about.stat2.num': '۶',
      'about.stat2.label': 'سال تجربه',
      'about.stat3.num': '۱۵+',
      'about.stat3.label': 'مشتریان راضی',
      'about.p1':
        'من ارین جوان، یک برنامه نویس فول استک با 6 سال تجربه در زمینه طراحی و توسعه وب هستم. تخصص اصلی من در تکنولوژی‌هایی مانند React JS, Next JS, JavaScript, PHP, Laravel, Bootstrap و Tailwind است. طی این سال‌ها توانسته‌ام در پروژه‌های مختلفی اعم از فروشگاه‌های اینترنتی، پنل‌های مدیریت، سایت‌های شرکتی و شبکه‌های اجتماعی مشارکت داشته باشم.',
      'about.p2':
        'همچنین دارای مدرک معتبر شبکه و دیپلم نرم افزار هستم که توانایی کار در زمینه‌های مختلف IT را دارم. محل سکونت من مشهد است و همیشه آماده همکاری در پروژه‌های جذاب و چالشی هستم.',
      'about.cta': 'تماس با من',
      'about.info.nameLabel': 'نام',
      'about.info.nameValue': 'ارین جوان',
      'about.info.phoneLabel': 'تلفن',
      'about.info.phoneValue': '۹۰۳۸۲۲۷۰۵۹',
      'about.info.emailLabel': 'ایمیل',
      'about.info.locationLabel': 'محل سکونت',
      'about.info.locationValue': 'مشهد',
      'services.s1.title': 'توسعه فرانت‌اند',
      'services.s1.descr': 'توسعه رابط کاربری مدرن و واکنش‌گرا با استفاده از React و Next JS',
      'services.s2.title': 'توسعه بک‌اند',
      'services.s2.descr': 'توسعه APIهای قدرتمند و امن با PHP و فریمورک Laravel',
      'services.s3.title': 'طراحی UI/UX',
      'services.s3.descr': 'طراحی رابط کاربری زیبا و تجربه کاربری روان با فریمورک‌های مدرن',
      'services.s4.title': 'مشاوره شبکه',
      'services.s4.descr': 'مشاوره و راه‌اندازی زیرساخت شبکه و امنیت اطلاعات',
      'resume.subtitle': 'رزومه',
      'resume.title': 'تحصیلات و تجربه عملی',
      'resume.intro':
        'با 6 سال تجربه در زمینه توسعه وب و شبکه، توانسته‌ام در پروژه‌های مختلفی مشارکت داشته باشم و مهارت‌های فنی خود را به‌روز نگه دارم. همیشه به دنبال یادگیری تکنولوژی‌های جدید هستم.',
      'resume.edu.heading': 'مدارک تحصیلی و آکادمیک',
      'resume.edu1.date': '۱۳۹۸ - اکنون',
      'resume.edu1.title': 'مهندسی نرم افزار',
      'resume.edu1.prefix': 'دانشگاه غیرانتفاعی',
      'resume.edu1.school': 'پیام نور مشهد',
      'resume.edu1.descr': 'ادامه تحصیل در مقطع کارشناسی نرم افزار',
      'resume.edu2.date': '۱۳۹۶ - ۱۳۹۸',
      'resume.edu2.title': 'دیپلم نرم افزار',
      'resume.edu2.prefix': 'دانشکده',
      'resume.edu2.school': 'فنی و حرفه‌ای',
      'resume.edu2.descr': 'مدرک دیپلم نرم افزار و کامپیوتر',
      'resume.edu3.date': '۱۳۹۷',
      'resume.edu3.title': 'مدرک شبکه',
      'resume.edu3.prefix': 'مرکز',
      'resume.edu3.school': 'آموزش فنی و حرفه‌ای',
      'resume.edu3.descr': 'گذراندن دوره تخصصی شبکه و دریافت مدرک معتبر',
      'resume.exp.heading': 'تجربه کاری',
      'resume.exp1.date': '۱۴۰۰ - اکنون',
      'resume.exp1.title': 'برنامه نویس فول استک',
      'resume.exp1.prefix': 'در',
      'resume.exp1.company': 'شرکت فناوران اطلاعات',
      'resume.exp1.descr': 'توسعه پروژه‌های تحت وب با استفاده از تکنولوژی‌های مدرن',
      'resume.exp2.date': '۱۳۹۸ - ۱۴۰۰',
      'resume.exp2.title': 'برنامه نویس بک اند',
      'resume.exp2.prefix': 'در',
      'resume.exp2.company': 'استارت‌آپ تجارت الکترونیک',
      'resume.exp2.descr': 'توسعه بک‌اند فروشگاه‌های اینترنتی با PHP و Laravel',
      'resume.exp3.date': '۱۳۹۶ - ۱۳۹۸',
      'resume.exp3.title': 'توسعه دهنده فرانت‌اند',
      'resume.exp3.prefix': 'در',
      'resume.exp3.company': 'آژانس طراحی وب',
      'resume.exp3.descr': 'طراحی و توسعه رابط کاربری سایت‌های شرکتی',
      'resume.tools.heading': 'تخصص های من',
      'testimonials.subtitle': 'نظرات مشتریان',
      'testimonials.title': 'مشتریان درباره من چه می‌گویند',
      'testimonials.t1.name': 'رضا محمدی',
      'testimonials.t1.rolePrefix': 'مدیر فناوری اطلاعات در',
      'testimonials.t1.company': 'شرکت نوین پردازش',
      'testimonials.t1.quote':
        'ارین جوان یک برنامه نویس بسیار حرفه‌ای است. پروژه فروشگاه اینترنتی ما را با کیفیت بالا و در زمان تعیین شده تحویل داد. توصیه می‌کنم برای پروژه‌های وب حتماً با او همکاری کنید.',
      'testimonials.t2.name': 'سارا احمدی',
      'testimonials.t2.rolePrefix': 'مدیر محصول در',
      'testimonials.t2.company': 'استارت‌آپ نوآوران',
      'testimonials.t2.quote':
        'همکاری با ارین تجربه بسیار خوبی بود. او در طراحی و توسعه پنل مدیریت ما کمک بزرگی کرد. مهارت‌های قوی در React و Laravel دارد و همیشه راه‌حل‌های خلاقانه ارائه می‌دهد.',
      'testimonials.cta': 'مشاهده پروژه',
      'contact.subtitle': 'تماس',
      'contact.title': 'آماده همکاری در پروژه‌های شما',
      'contact.replyTitle': 'پیام شما با موفقیت ارسال شد!',
      'contact.replyText': 'از پیام شما متشکرم. در کوتاه‌ترین زمان با شما تماس می‌گیرم.',
      'contact.refLabel': 'کد پیگیری:',
      'contact.sendAnother': 'ارسال پیام جدید',
      'contact.copyRef': 'کپی کد پیگیری',
      'contact.errTitle': 'ارسال پیام با خطا مواجه شد',
      'contact.errText': 'لطفاً فیلدهای مشخص‌شده را بررسی کرده و دوباره تلاش کنید.',
      'contact.retry': 'تلاش مجدد',
      'contact.submit': 'ارسال پیام',
      'avatar.name': 'ارین جوان',
      'avatar.roleLabel': 'تخصص:',
      'avatar.roleValue': 'برنامه نویس فول استک',
      'avatar.cta': 'تماس با من!',
    },
    legacyPlaceholders: {
      Name: 'نام شما*',
      Company: 'نام شرکت',
      'E-mail': 'آدرس ایمیل*',
      Phone: 'شماره تلفن*',
      Message: 'توضیحات پروژه*',
    },
  },
};

export function resolveInitialLanguage(storedValue?: string | null): SiteLanguage {
  if (storedValue === 'fa' || storedValue === 'en') {
    return storedValue;
  }
  return DEFAULT_LANGUAGE;
}

/**
 * Synchronizes document attributes, metadata, and legacy HTML sections (#portfolio, #about,
 * #resume, #contact, #avatar) with the active EN/FA language while preserving layout integrity.
 */
export function applySiteLanguageToDocument(lang: SiteLanguage): void {
  if (typeof document === 'undefined') return;
  const copy = SITE_COPY[lang];
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'fa' ? 'rtl' : 'ltr';
  document.title = copy.meta.title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', copy.meta.description);
  }

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && copy.legacyDom[key] !== undefined) {
      el.textContent = copy.legacyDom[key];
    }
  });

  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-i18n-placeholder]').forEach((el) => {
    const fieldName = el.getAttribute('data-i18n-placeholder');
    if (fieldName && copy.legacyPlaceholders[fieldName] !== undefined) {
      el.placeholder = copy.legacyPlaceholders[fieldName];
      el.setAttribute('aria-label', copy.legacyPlaceholders[fieldName].replace('*', ''));
    }
  });
}
