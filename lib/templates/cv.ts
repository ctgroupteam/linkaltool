import { SiteData } from '@/types/site';

export type CvDesignId =
  | 'cobalt-architect'
  | 'emerald-rail'
  | 'coral-bento'
  | 'violet-loader'
  | 'swiss-ledger'
  | 'cyan-tech'
  | 'forest-folio'
  | 'obsidian-minimal'
  | 'navy-boardroom'
  | 'indigo-strip';

export interface CvDesignOption {
  key: CvDesignId;
  number: string;
  title: string;
  badge: string;
  desc: string;
  accent: string;
  accent2: string;
  softBg: string;
  softBorder: string;
  isDark?: boolean;
  dummyName: string;
  dummyRole: string;
  dummyLocation: string;
  dummyBadge: string;
}

export const CV_DESIGN_OPTIONS: CvDesignOption[] = [
  {
    key: 'cobalt-architect',
    number: '01',
    title: 'Cobalt Architect',
    badge: '4-Card Grid Classic',
    desc: 'Crisp graph-grid white canvas with electric cobalt accents and a 4-card SVG highlight grid.',
    accent: '#2563EB',
    accent2: '#4F46E5',
    softBg: '#EFF6FF',
    softBorder: '#BFDBFE',
    dummyName: 'Aarav Kulkarni',
    dummyRole: 'Full-Stack & AI Product Engineer',
    dummyLocation: 'Pune, India',
    dummyBadge: 'Available for Product Roles',
  },
  {
    key: 'emerald-rail',
    number: '02',
    title: 'Emerald Rail',
    badge: 'Sidebar + Skill Bars',
    desc: 'White main canvas with a vibrant emerald-teal side rail, visual skill bars, and connected dot timeline.',
    accent: '#059669',
    accent2: '#0D9488',
    softBg: '#ECFDF5',
    softBorder: '#A7F3D0',
    dummyName: 'Zoya Deshmukh',
    dummyRole: 'Senior Product Manager • FinTech',
    dummyLocation: 'Bengaluru, India',
    dummyBadge: 'Open to Leadership Roles',
  },
  {
    key: 'coral-bento',
    number: '03',
    title: 'Sunset Coral Bento',
    badge: 'KPI Bento + Tech Tiles',
    desc: 'Warm alabaster white with coral-orange gradient KPI card, 4-tile capability strip, and project cards.',
    accent: '#E11D48',
    accent2: '#F97316',
    softBg: '#FFF1F2',
    softBorder: '#FECDD3',
    dummyName: 'Rohan Malhotra',
    dummyRole: 'Lead UI/UX & Design Systems',
    dummyLocation: 'Mumbai, India',
    dummyBadge: 'Q4 Advisory Open',
  },
  {
    key: 'violet-loader',
    number: '04',
    title: 'Royal Violet',
    badge: '0.8s Intro Loader',
    desc: 'Opens with an instant 0.8s Name + Spinner loader before revealing a violet gradient hero & projects.',
    accent: '#7C3AED',
    accent2: '#4F46E5',
    softBg: '#F5F3FF',
    softBorder: '#DDD6FE',
    dummyName: 'Meera Iyer',
    dummyRole: 'Cloud & DevOps Architect',
    dummyLocation: 'Hyderabad, India',
    dummyBadge: 'AWS & Kubernetes Certified',
  },
  {
    key: 'swiss-ledger',
    number: '05',
    title: 'Swiss Editorial',
    badge: 'Centered Masthead',
    desc: 'Bold editorial typography on pure white with crisp ink dividers, centered masthead, and tabular ledger.',
    accent: '#D97706',
    accent2: '#EA580C',
    softBg: '#FFFBEB',
    softBorder: '#FDE68A',
    dummyName: 'Kabir Verma',
    dummyRole: 'Growth Marketing & Revenue Lead',
    dummyLocation: 'Delhi NCR, India',
    dummyBadge: '3x B2B SaaS Growth',
  },
  {
    key: 'cyan-tech',
    number: '06',
    title: 'Sky-Cyan Tech Spec',
    badge: 'Git Commit Timeline',
    desc: 'Clean single-column technical dossier with command-bar intro, git-branch career tree, and stack pills.',
    accent: '#0284C7',
    accent2: '#06B6D4',
    softBg: '#F0F9FF',
    softBorder: '#BAE6FD',
    dummyName: 'Vihaan Nair',
    dummyRole: 'Backend & Distributed Systems Dev',
    dummyLocation: 'Kochi, India',
    dummyBadge: 'Go • Rust • PostgreSQL',
  },
  {
    key: 'forest-folio',
    number: '07',
    title: 'Forest Crisp Folio',
    badge: '3-Pillar Manifesto',
    desc: 'Mint-framed pure white resume sheet featuring a centered manifesto quote and 3 expertise pillars.',
    accent: '#15803D',
    accent2: '#059669',
    softBg: '#F0FDF4',
    softBorder: '#BBF7D0',
    dummyName: 'Ananya Joshi',
    dummyRole: 'Data Scientist & ML Researcher',
    dummyLocation: 'Pune, India',
    dummyBadge: 'Published Author • NLP',
  },
  {
    key: 'obsidian-minimal',
    number: '08',
    title: 'Obsidian Minimal',
    badge: 'Pure Black & White',
    desc: 'Sleek matte-black background with crisp white typography, whisper-thin dividers, and spacious rows.',
    accent: '#FFFFFF',
    accent2: '#A1A1AA',
    softBg: '#18181B',
    softBorder: '#27272A',
    isDark: true,
    dummyName: 'Siddharth Rao',
    dummyRole: 'Principal Product Designer',
    dummyLocation: 'Mumbai, India',
    dummyBadge: 'Minimalist Design Lead',
  },
  {
    key: 'navy-boardroom',
    number: '09',
    title: 'Navy & Gold Boardroom',
    badge: 'Executive Dossier',
    desc: 'Formal navy top banner with gold accents, left Education & Licenses column, and right career ledger.',
    accent: '#0F172A',
    accent2: '#D97706',
    softBg: '#F8FAFC',
    softBorder: '#CBD5E1',
    dummyName: 'Vikramaditya Joshi',
    dummyRole: 'Strategy Consultant & Chartered Advisor',
    dummyLocation: 'Ahmedabad, India',
    dummyBadge: 'Ex-Big 4 Advisory',
  },
  {
    key: 'indigo-strip',
    number: '10',
    title: 'Electric Indigo Strip',
    badge: 'KPI Ribbon + Apps',
    desc: 'Clean white layout anchored by a full-width Indigo-Cyan gradient KPI ribbon and 3-column app cards.',
    accent: '#4F46E5',
    accent2: '#0EA5E9',
    softBg: '#EEF2FF',
    softBorder: '#C7D2FE',
    dummyName: 'Tanvi Kapoor',
    dummyRole: 'Mobile App & Flutter Architect',
    dummyLocation: 'Bengaluru, India',
    dummyBadge: '1M+ Play Store Downloads',
  },
];

const LEGACY_MAP: Record<string, CvDesignId> = {
  classic: 'cobalt-architect',
  modern: 'emerald-rail',
  tech: 'cyan-tech',
  elegant: 'navy-boardroom',
  compact: 'swiss-ledger',
};

export function normalizeCvFormat(raw?: string): CvDesignId {
  if (!raw) return 'cobalt-architect';
  if (CV_DESIGN_OPTIONS.some((o) => o.key === raw)) return raw as CvDesignId;
  if (LEGACY_MAP[raw]) return LEGACY_MAP[raw];
  return 'cobalt-architect';
}

export function buildCvPreviewSite(formatKey: string, currentSite?: Partial<SiteData>): SiteData {
  const norm = normalizeCvFormat(formatKey);
  const opt = CV_DESIGN_OPTIONS.find((o) => o.key === norm) || CV_DESIGN_OPTIONS[0];

  return {
    id: currentSite?.id || 'preview-cv',
    name: opt.dummyName,
    slug: currentSite?.slug || opt.dummyName.toLowerCase().split(' ')[0],
    type: 'cv',
    status: 'live',
    whatsappNumber: currentSite?.whatsappNumber || '919307426215',
    themeColor: opt.accent,
    fontFamily: 'Plus Jakarta Sans',
    bannerSlider: [],
    cvTitle: opt.dummyName,
    cvHeadline: opt.dummyRole,
    cvLocation: opt.dummyLocation,
    cvEmail: `${opt.dummyName.split(' ')[0].toLowerCase()}@linkal.in`,
    cvPhone: currentSite?.whatsappNumber || '+91 93074 26215',
    cvLinkedin: 'https://linkedin.com',
    cvLinkedinClickable: true,
    cvGithub: 'https://github.com',
    cvGithubClickable: true,
    cvWebsite: 'https://linkal.in',
    cvWebsiteClickable: true,
    cvBadgeText: opt.dummyBadge,
    cvFormat: norm,
    cvSummary:
      'Strategic builder and problem solver delivering scalable platforms, intuitive user journeys, and measurable enterprise outcomes across high-growth teams.',
    cvHighlights: [
      { id: 'hl-1', title: '12+ Major Launches', subtitle: 'Delivered end-to-end production apps' },
      { id: 'hl-2', title: '99.8% Uptime SLA', subtitle: 'Engineered resilient cloud systems' },
      { id: 'hl-3', title: '10K+ GitHub Stars', subtitle: 'Creator of open-source dev kits' },
      { id: 'hl-4', title: 'B.Tech Honors (9.4 CGPA)', subtitle: 'Computer Science & Engineering' },
    ],
    cvExperiences: [
      {
        id: 'exp-1',
        role: 'Senior Lead Specialist',
        company: 'Acme Cloud Systems',
        period: '2023 — Present',
        location: opt.dummyLocation,
        description:
          '• Architected scalable multi-tenant workflows delivering 3.4x throughput across 40+ enterprise launches.\n• Mentored a cross-functional engineering and design squad of 14 specialists.',
        companyUrl: 'https://linkal.in',
        isCompanyUrlClickable: true,
      },
      {
        id: 'exp-2',
        role: 'Product Engineer',
        company: 'Nova Digital Labs',
        period: '2020 — 2023',
        location: opt.dummyLocation,
        description:
          '• Engineered real-time analytics dashboards serving 50,000+ daily active users.\n• Automated CI/CD deployment pipelines reducing release cycle time by 68%.',
        companyUrl: '',
        isCompanyUrlClickable: false,
      },
    ],
    cvEducations: [
      {
        id: 'edu-1',
        degree: 'B.Tech in Computer Science & Engineering',
        institution: 'National Institute of Technology',
        year: '2016 — 2020',
        honors: 'First Class with Distinction (9.4 CGPA)',
      },
    ],
    cvSkills: [
      'System Architecture',
      'React & Next.js',
      'Node.js & APIs',
      'Cloud & Edge CDN',
      'UI/UX Engineering',
      'Product Strategy',
    ],
    cvProjects: [
      {
        id: 'proj-1',
        title: 'PulseFlow Analytics Engine',
        description: 'Real-time multi-tenant analytics dashboard servicing 50k+ daily users with zero-latency edge queries.',
        link: 'https://linkal.in',
        isLinkClickable: true,
        techStack: 'Next.js, TypeScript, Supabase',
      },
      {
        id: 'proj-2',
        title: 'SwiftKit Design Tokens',
        description: 'Modular vector icon & responsive layout kit adopted across 180+ client digital platforms.',
        link: 'https://linkal.in',
        isLinkClickable: true,
        techStack: 'Design Systems, SVG, Tailwind',
      },
      {
        id: 'proj-3',
        title: 'CloudEdge Order Gateway',
        description: 'Instant serverless webhook pipeline processing real-time mobile notifications under 40ms.',
        link: 'https://linkal.in',
        isLinkClickable: true,
        techStack: 'Node.js, Web Push, PostgreSQL',
      },
    ],
    cvCertifications: [
      {
        id: 'cert-1',
        name: 'AWS Certified Solutions Architect',
        issuer: 'Amazon Web Services',
        year: '2024',
        url: '',
      },
      {
        id: 'cert-2',
        name: 'Google Cloud Digital Leader',
        issuer: 'Google Cloud',
        year: '2023',
        url: '',
      },
    ],
    cvShowSummary: true,
    cvShowExperience: true,
    cvShowEducation: true,
    cvShowSkills: true,
    cvShowProjects: true,
    cvShowCertifications: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

function cleanPhone(raw?: string): string {
  if (!raw) return '';
  return raw.replace(/[^0-9]/g, '');
}

function escapeHtml(text?: string): string {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeUrl(raw?: string): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^mailto:/i.test(trimmed) || /^tel:/i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

// Crisp Inline SVG Icons (Zero Emojis)
const SVG = {
  briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  grad: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  ext: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  zap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.771.815 2.796.815 3.182 0 5.768-2.587 5.768-5.767.001-3.18-2.585-5.766-5.768-5.766zm9.969 5.768c0 5.48-4.453 9.932-9.969 9.932-1.748 0-3.38-.456-4.807-1.252l-5.224 1.38 1.399-5.109c-.896-1.487-1.408-3.228-1.408-5.087 0-5.48 4.453-9.932 9.969-9.932 5.516 0 10.04 4.452 10.04 9.932z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
};

export function generateAtsCvHtml(site: SiteData, options?: { isPreview?: boolean }): string {
  const isPreview = Boolean(options?.isPreview);
  const formatId = normalizeCvFormat(site.cvFormat);
  const design = CV_DESIGN_OPTIONS.find((d) => d.key === formatId) || CV_DESIGN_OPTIONS[0];

  const rawName = site.cvTitle || site.name || design.dummyName;
  const fullName = escapeHtml(rawName);
  const initials = escapeHtml(
    rawName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('') || 'CV'
  );
  const headline = escapeHtml(site.cvHeadline || site.portfolioRoleTitle || design.dummyRole);
  const location = escapeHtml(site.cvLocation || '');
  const emailRaw = site.cvEmail || site.userEmail || '';
  const email = escapeHtml(emailRaw);
  const displayPhone = escapeHtml(site.cvPhone || site.whatsappNumber || '');
  const phoneDigits = cleanPhone(site.cvPhone || site.whatsappNumber);
  const waDigits = cleanPhone(site.whatsappNumber || site.cvPhone);
  const waHref = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(site.defaultWhatsappMessage || `Hello ${rawName}, I reviewed your CV on Linkal and would like to connect.`)}`
    : '';
  const linkedin = site.cvLinkedin || '';
  const github = site.cvGithub || '';
  const website = site.cvWebsite || '';
  const domainHost = escapeHtml(`${(site.slug || 'portfolio').toLowerCase()}.linkal.in`);
  const badgeText = escapeHtml(site.cvBadgeText || headline);
  const summary = escapeHtml(
    site.cvSummary ||
      site.portfolioAbout ||
      'Results-driven professional delivering high-impact digital products, streamlined architecture, and measurable business growth.'
  );

  const showSummary = site.cvShowSummary !== false && Boolean((site.cvSummary || site.portfolioAbout || '').trim() || !site.cvSummary);
  const showExperience = site.cvShowExperience !== false;
  const showEducation = site.cvShowEducation !== false;
  const showSkills = site.cvShowSkills !== false;
  const showProjects = site.cvShowProjects !== false;
  const showCertifications = site.cvShowCertifications !== false;

  const experiences = site.cvExperiences && site.cvExperiences.length > 0
    ? site.cvExperiences
    : [
        {
          id: 'exp-1',
          company: 'Organization',
          role: 'Senior Lead Role',
          period: '2022 — Present',
          location: location || 'India',
          description: 'Architected scalable workflows and delivered high-impact solutions with measurable outcomes.',
          companyUrl: '',
          isCompanyUrlClickable: false,
        },
      ];

  const educations = site.cvEducations && site.cvEducations.length > 0
    ? site.cvEducations
    : [
        {
          id: 'edu-1',
          institution: 'University / Institute',
          degree: 'Bachelor of Technology / Business',
          year: '2018 — 2022',
          honors: 'First Class with Distinction',
        },
      ];

  const skills = site.cvSkills && site.cvSkills.length > 0
    ? site.cvSkills
    : ['System Architecture', 'Product Strategy', 'Leadership', 'React & Next.js', 'Cloud Infrastructure'];

  const projects = site.cvProjects && site.cvProjects.length > 0
    ? site.cvProjects
    : [
        {
          id: 'proj-1',
          title: 'Core Production Platform',
          description: 'Designed and launched end-to-end scalable architecture serving thousands of active users.',
          link: `https://${site.slug || 'mysite'}.linkal.in`,
          isLinkClickable: true,
          techStack: 'Modern Stack & Cloud',
        },
      ];

  const certifications = site.cvCertifications || [];
  const customCats = (site.cvCustomCategories || []).filter((c) => c.visible !== false && c.items && c.items.length > 0);

  const highlights = site.cvHighlights && site.cvHighlights.length > 0
    ? site.cvHighlights
    : [
        { id: 'hl-1', title: `${projects.length}+ Featured Projects`, subtitle: 'End-to-end delivered builds' },
        { id: 'hl-2', title: `${experiences.length}+ Core Roles`, subtitle: 'Proven domain leadership' },
        { id: 'hl-3', title: `${skills.length}+ Core Skills`, subtitle: 'Verified technical & strategic tools' },
        { id: 'hl-4', title: educations[0]?.degree || 'Academic Honors', subtitle: educations[0]?.institution || 'Graduated with Distinction' },
      ];

  // Dark vs Light tokens
  const isDark = Boolean(design.isDark);
  const gAccent = isDark ? 'linear-gradient(135deg, #ffffff, #d4d4d8)' : `linear-gradient(135deg, ${design.accent}, ${design.accent2})`;
  const pageBg = isDark ? '#09090B' : formatId === 'forest-folio' ? design.softBg : '#FFFFFF';
  const textPrimary = isDark ? '#FAFAFA' : '#0F172A';
  const textSecondary = isDark ? '#A1A1AA' : '#475569';
  const cardBg = isDark ? '#111115' : '#FFFFFF';
  const cardSubtleBg = isDark ? '#18181B' : '#F8FAFC';
  const borderCol = isDark ? '#27272A' : '#E2E8F0';
  const accentText = isDark ? '#FFFFFF' : design.accent;

  // Top Linkal Promotional Bar (ONLY on real published sites — HIDDEN in Studio Template Preview!)
  const linkalPromoBar = isPreview
    ? ''
    : `
    <a href="https://linkal.in" target="_blank" rel="noopener noreferrer" class="linkal-top-bar no-print" aria-label="Powered by Linkal AI - Create your Free CV and get Free Domain">
      <div class="ltb-inner">
        <span class="ltb-brand">
          <span class="ltb-ic">${SVG.link}</span>
          <span>Powered by <strong>Linkal AI</strong> &bull; <strong>linkal.in</strong></span>
        </span>
        <span class="ltb-cta" style="background:${isDark ? '#ffffff' : gAccent}; color:${isDark ? '#09090b' : '#ffffff'};">
          Create your Free CV and Get Free Domain &rarr;
        </span>
      </div>
    </a>`;

  // Contact Chips helper (Zero emojis, crisp SVGs, direct clickable links)
  const contactChipsHtml = `
    <div class="contact-chips">
      ${location ? `<span class="c-chip"><span class="ic">${SVG.pin}</span>${location}</span>` : ''}
      ${email ? `<a href="mailto:${email}" class="c-chip c-link"><span class="ic">${SVG.mail}</span>${email}</a>` : ''}
      ${displayPhone ? `<a href="tel:${phoneDigits || displayPhone}" class="c-chip c-link"><span class="ic">${SVG.phone}</span>${displayPhone}</a>` : ''}
      ${waHref ? `<a href="${waHref}" target="_blank" rel="noopener noreferrer" class="c-chip c-link c-wa"><span class="ic">${SVG.whatsapp}</span>WhatsApp</a>` : ''}
      ${linkedin && site.cvLinkedinClickable !== false ? `<a href="${safeUrl(linkedin)}" target="_blank" rel="noopener noreferrer" class="c-chip c-link"><span class="ic">${SVG.linkedin}</span>LinkedIn</a>` : ''}
      ${github && site.cvGithubClickable !== false ? `<a href="${safeUrl(github)}" target="_blank" rel="noopener noreferrer" class="c-chip c-link"><span class="ic">${SVG.github}</span>GitHub</a>` : ''}
      ${website && site.cvWebsiteClickable !== false ? `<a href="${safeUrl(website)}" target="_blank" rel="noopener noreferrer" class="c-chip c-link"><span class="ic">${SVG.globe}</span>Website</a>` : ''}
    </div>
  `;

  // Action Buttons
  const primaryContactHref = waHref || (email ? `mailto:${email}` : '#contact-footer');
  const primaryActionsHtml = `
    <div class="hero-actions no-print">
      <a href="${primaryContactHref}" ${waHref ? 'target="_blank" rel="noopener noreferrer"' : ''} class="btn-solid" style="background:${isDark ? '#ffffff' : gAccent}; color:${isDark ? '#09090b' : '#ffffff'};">
        <span class="ic">${waHref ? SVG.whatsapp : SVG.mail}</span>
        <span>${waHref ? 'Connect on WhatsApp' : 'Get in Touch'}</span>
        <span class="ic">${SVG.arrow}</span>
      </a>
      <button type="button" onclick="window.print()" class="btn-outline">
        <span class="ic">${SVG.download}</span>
        <span>Save PDF / Print</span>
      </button>
    </div>
  `;

  // Sticky Top Nav Bar inside Site
  const navTabs = [
    { id: 'sec-overview', label: 'Overview', show: true },
    { id: 'sec-experience', label: 'Experience', show: showExperience && experiences.length > 0 },
    { id: 'sec-projects', label: 'Projects', show: showProjects && projects.length > 0 },
    { id: 'sec-skills', label: 'Skills', show: showSkills && skills.length > 0 },
    { id: 'sec-education', label: 'Education', show: showEducation && educations.length > 0 },
  ].filter((t) => t.show);

  const navbarHtml = `
    <nav class="site-nav no-print">
      <div class="nav-wrap">
        <a href="#sec-overview" class="nav-brand">
          <span class="brand-badge" style="background:${isDark ? '#ffffff' : gAccent}; color:${isDark ? '#09090b' : '#ffffff'};">${initials}</span>
          <span class="brand-host">${domainHost}</span>
        </a>
        <div class="nav-links" id="nav-links">
          ${navTabs
            .map(
              (t, idx) =>
                `<a href="#${t.id}" class="nav-pill ${idx === 0 ? 'active' : ''}">${t.label}</a>`
            )
            .join('')}
        </div>
        <div class="nav-cta-right">
          <button type="button" onclick="window.print()" class="nav-btn-sm">${SVG.download} <span>CV</span></button>
          <a href="${primaryContactHref}" ${waHref ? 'target="_blank" rel="noopener noreferrer"' : ''} class="nav-btn-pri" style="background:${isDark ? '#ffffff' : gAccent}; color:${isDark ? '#09090b' : '#ffffff'};">Contact</a>
        </div>
      </div>
    </nav>
  `;

  // Reusable Section Blocks
  const renderExperienceCards = (variant: 'card' | 'timeline' | 'ledger' | 'git' | 'minimal' = 'card') => {
    if (!showExperience || experiences.length === 0) return '';
    if (variant === 'timeline') {
      return `
        <section id="sec-experience" class="cv-sec">
          <h2 class="sec-title"><span class="sec-ic" style="color:${accentText};">${SVG.briefcase}</span> Career Progression</h2>
          <div class="timeline-list">
            ${experiences
              .map(
                (exp) => `
              <div class="tl-item">
                <span class="tl-dot" style="background:${design.accent};"></span>
                <div class="tl-head">
                  <strong>${escapeHtml(exp.role)}</strong> &bull;
                  ${exp.companyUrl && exp.isCompanyUrlClickable !== false
                    ? `<a href="${safeUrl(exp.companyUrl)}" target="_blank" rel="noopener noreferrer" class="ext-link">${escapeHtml(exp.company)}</a>`
                    : `<span>${escapeHtml(exp.company)}</span>`}
                </div>
                <div class="tl-meta">${escapeHtml(exp.period)}${exp.location ? ` &bull; ${escapeHtml(exp.location)}` : ''}</div>
                <div class="tl-desc">${escapeHtml(exp.description).replace(/\n/g, '<br>')}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `;
    }
    if (variant === 'ledger') {
      return `
        <section id="sec-experience" class="cv-sec">
          <div class="swiss-kicker">01 / CAREER LEDGER</div>
          <div class="ledger-list">
            ${experiences
              .map(
                (exp) => `
              <div class="ledger-row">
                <div class="ledger-date">${escapeHtml(exp.period)}</div>
                <div>
                  <div class="ledger-role">${escapeHtml(exp.role)} &bull; ${escapeHtml(exp.company)}</div>
                  <div class="ledger-desc">${escapeHtml(exp.description).replace(/\n/g, '<br>')}</div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `;
    }
    if (variant === 'git') {
      return `
        <section id="sec-experience" class="cv-sec">
          <h2 class="sec-title"><span class="sec-ic" style="color:${accentText};">${SVG.code}</span> Commit History (Experience)</h2>
          <div class="git-tree">
            ${experiences
              .map(
                (exp, i) => `
              <div class="git-node">
                <div class="git-top">
                  <span class="git-msg">${i === 0 ? 'feat(lead)' : 'build(role)'}: ${escapeHtml(exp.role)} @ ${escapeHtml(exp.company)}</span>
                  <span class="git-date">${escapeHtml(exp.period)}</span>
                </div>
                <div class="git-desc">${escapeHtml(exp.description).replace(/\n/g, '<br>')}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `;
    }
    if (variant === 'minimal') {
      return `
        <section id="sec-experience" class="cv-sec">
          <div class="min-kicker">Selected Experience</div>
          ${experiences
            .map(
              (exp) => `
            <div class="min-row">
              <div class="min-date">${escapeHtml(exp.period)}</div>
              <div class="min-body">
                <strong>${escapeHtml(exp.role)}, ${escapeHtml(exp.company)}</strong>
                <p>${escapeHtml(exp.description).replace(/\n/g, '<br>')}</p>
              </div>
            </div>
          `
            )
            .join('')}
        </section>
      `;
    }
    return `
      <section id="sec-experience" class="cv-sec">
        <h2 class="sec-title"><span class="sec-ic" style="color:${accentText};">${SVG.briefcase}</span> Experience</h2>
        <div class="cards-stack">
          ${experiences
            .map(
              (exp) => `
            <div class="std-card">
              <div class="std-card-top">
                <div class="std-ic" style="background:${design.softBg};color:${accentText};border:1px solid ${design.softBorder};">${SVG.briefcase}</div>
                <div style="flex:1;min-width:0;">
                  <div class="std-title">${escapeHtml(exp.role)} &bull; ${escapeHtml(exp.company)}</div>
                  <div class="std-meta">${escapeHtml(exp.period)}${exp.location ? ` &bull; ${escapeHtml(exp.location)}` : ''}</div>
                </div>
              </div>
              <div class="std-desc">${escapeHtml(exp.description).replace(/\n/g, '<br>')}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </section>
    `;
  };

  const renderProjectsGrid = (cols: 2 | 3 = 2) => {
    if (!showProjects || projects.length === 0) return '';
    return `
      <section id="sec-projects" class="cv-sec">
        <h2 class="sec-title"><span class="sec-ic" style="color:${accentText};">${SVG.layers}</span> Featured Projects</h2>
        <div class="proj-grid cols-${cols}">
          ${projects
            .map(
              (proj) => `
            <div class="proj-card">
              <div class="proj-head">
                <span class="proj-tag">${escapeHtml(proj.techStack || 'Project')}</span>
                ${proj.link && proj.isLinkClickable !== false
                  ? `<a href="${safeUrl(proj.link)}" target="_blank" rel="noopener noreferrer" class="proj-link" aria-label="Open Project">${SVG.ext}</a>`
                  : ''}
              </div>
              <div class="proj-title">${escapeHtml(proj.title)}</div>
              <div class="proj-desc">${escapeHtml(proj.description)}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </section>
    `;
  };

  const renderSkillsBlock = (variant: 'pills' | 'bars' = 'pills') => {
    if (!showSkills || skills.length === 0) return '';
    if (variant === 'bars') {
      const pcts = [95, 92, 88, 85, 82, 80];
      return `
        <section id="sec-skills" class="cv-sec">
          <h2 class="sec-title"><span class="sec-ic" style="color:${accentText};">${SVG.zap}</span> Competency &amp; Skill Mastery</h2>
          <div class="skill-bars-grid">
            ${skills
              .slice(0, 6)
              .map((sk, idx) => {
                const pct = pcts[idx % pcts.length];
                return `
                <div class="sb-item">
                  <div class="sb-label"><span>${escapeHtml(sk)}</span><strong style="color:${accentText};">${pct}%</strong></div>
                  <div class="sb-track"><div class="sb-fill" style="width:${pct}%;background:${gAccent};"></div></div>
                </div>
              `;
              })
              .join('')}
          </div>
          ${skills.length > 6
            ? `<div class="skills-pills" style="margin-top:10px;">${skills
                .slice(6)
                .map((s) => `<span class="sk-pill">${escapeHtml(s)}</span>`)
                .join('')}</div>`
            : ''}
        </section>
      `;
    }
    return `
      <section id="sec-skills" class="cv-sec">
        <h2 class="sec-title"><span class="sec-ic" style="color:${accentText};">${SVG.code}</span> Core Skills &amp; Capabilities</h2>
        <div class="skills-pills">
          ${skills
            .map(
              (s, idx) =>
                `<span class="sk-pill ${idx < 2 ? 'highlight' : ''}">${escapeHtml(s)}</span>`
            )
            .join('')}
        </div>
      </section>
    `;
  };

  const renderEducationAndCerts = () => {
    const hasEdu = showEducation && educations.length > 0;
    const hasCert = showCertifications && certifications.length > 0;
    if (!hasEdu && !hasCert && customCats.length === 0) return '';
    return `
      <section id="sec-education" class="cv-sec">
        <div class="edu-cert-grid">
          ${hasEdu
            ? `
            <div class="std-card">
              <h3 class="sub-hdr"><span class="sec-ic" style="color:${accentText};">${SVG.grad}</span> Education</h3>
              ${educations
                .map(
                  (e) => `
                <div class="edu-row">
                  <strong>${escapeHtml(e.degree)}</strong>
                  <div class="std-meta">${escapeHtml(e.institution)} &bull; ${escapeHtml(e.year)}</div>
                  ${e.honors ? `<div class="edu-honors">${escapeHtml(e.honors)}</div>` : ''}
                </div>
              `
                )
                .join('')}
            </div>
          `
            : ''}
          ${hasCert
            ? `
            <div class="std-card">
              <h3 class="sub-hdr"><span class="sec-ic" style="color:${accentText};">${SVG.award}</span> Certifications &amp; Credentials</h3>
              ${certifications
                .map(
                  (c) => `
                <div class="edu-row">
                  <strong>${escapeHtml(c.name)}</strong>
                  <div class="std-meta">${escapeHtml(c.issuer)}${c.year ? ` &bull; ${escapeHtml(c.year)}` : ''}</div>
                </div>
              `
                )
                .join('')}
            </div>
          `
            : ''}
        </div>
        ${customCats
          .map(
            (cat) => `
          <div class="std-card" style="margin-top:14px;">
            <h3 class="sub-hdr"><span class="sec-ic" style="color:${accentText};">${SVG.layers}</span> ${escapeHtml(cat.name)}</h3>
            <div class="custom-cat-grid">
              ${cat.items
                .map(
                  (item) => `
                <div class="cc-item">
                  <strong>${escapeHtml(item.title)}</strong>
                  ${item.subtitle ? `<span class="std-meta"> — ${escapeHtml(item.subtitle)}</span>` : ''}
                  ${item.description ? `<p class="std-desc" style="margin-top:2px;">${escapeHtml(item.description)}</p>` : ''}
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `
          )
          .join('')}
      </section>
    `;
  };

  // Design-Specific Main Content Shell (All 10 Distinct Structures!)
  let mainLayoutHtml = '';
  let splashLoaderHtml = '';

  if (formatId === 'cobalt-architect') {
    // 01: ONLY ONE WITH 4-BOX HIGHLIGHTS GRID
    mainLayoutHtml = `
      <div class="container grid-canvas" id="sec-overview">
        <div class="hero-block">
          <span class="status-pill"><span class="status-dot"></span> ${badgeText}</span>
          <h1 class="hero-title">${fullName}</h1>
          <p class="hero-subtitle">${headline}${location ? ` &bull; <span style="color:${accentText};">${location}</span>` : ''}</p>
          ${showSummary ? `<p class="hero-summary">${summary}</p>` : ''}
          ${contactChipsHtml}
          ${primaryActionsHtml}
        </div>
        <div class="highlights-4grid">
          ${highlights
            .slice(0, 4)
            .map((h, i) => {
              const ic = i === 0 ? SVG.award : i === 1 ? SVG.zap : i === 2 ? SVG.code : SVG.grad;
              const col = i % 2 === 0 ? design.accent : design.accent2;
              return `
              <div class="hl-box" style="border-left:3px solid ${col};">
                <div class="hl-ic" style="color:${col};">${ic}</div>
                <div><strong>${escapeHtml(h.title)}</strong><span>${escapeHtml(h.subtitle)}</span></div>
              </div>
            `;
            })
            .join('')}
        </div>
        <div class="two-col-split">
          ${renderExperienceCards('card')}
          ${renderProjectsGrid(2)}
        </div>
        ${renderSkillsBlock('pills')}
        ${renderEducationAndCerts()}
      </div>
    `;
  } else if (formatId === 'emerald-rail') {
    // 02: Split Left Gradient Sidebar + Skill Bars + Connected Dot Timeline
    mainLayoutHtml = `
      <div class="split-rail-shell" id="sec-overview">
        <aside class="left-rail" style="background:${gAccent};">
          <span class="rail-pill">${SVG.check} ${badgeText}</span>
          <h1 class="rail-name">${fullName}</h1>
          <p class="rail-role">${headline}</p>
          ${showSummary ? `<p class="rail-bio">${summary}</p>` : ''}
          <div class="rail-meta">
            ${location ? `<div><span class="ic">${SVG.pin}</span> ${location}</div>` : ''}
            ${email ? `<div><span class="ic">${SVG.mail}</span> <a href="mailto:${email}" style="color:#fff;">${email}</a></div>` : ''}
            ${displayPhone ? `<div><span class="ic">${SVG.phone}</span> <a href="tel:${phoneDigits || displayPhone}" style="color:#fff;">${displayPhone}</a></div>` : ''}
          </div>
          <div class="rail-stats">
            <div><strong>${experiences.length}+</strong><span>Roles</span></div>
            <div><strong>${projects.length}+</strong><span>Projects</span></div>
          </div>
          <div class="rail-actions no-print">
            ${waHref ? `<a href="${waHref}" target="_blank" rel="noopener noreferrer" class="rail-btn-w" style="color:${design.accent};">${SVG.whatsapp} WhatsApp</a>` : ''}
            <button type="button" onclick="window.print()" class="rail-btn-o">${SVG.download} Save PDF</button>
          </div>
        </aside>
        <div class="right-content">
          ${renderSkillsBlock('bars')}
          ${renderExperienceCards('timeline')}
          ${renderProjectsGrid(2)}
          ${renderEducationAndCerts()}
        </div>
      </div>
    `;
  } else if (formatId === 'coral-bento') {
    // 03: Coral Hero + Gradient KPI Snapshot + 4 Capability Tiles + Case Studies
    const capTiles = [
      { title: skills[0] || 'Design Systems', sub: 'Core Craft', ic: SVG.layers },
      { title: skills[1] || 'Product UI', sub: 'Execution', ic: SVG.code },
      { title: skills[2] || 'Strategy', sub: 'Growth Focus', ic: SVG.globe },
      { title: skills[3] || 'Performance', sub: 'Fast Delivery', ic: SVG.zap },
    ];
    mainLayoutHtml = `
      <div class="container" id="sec-overview">
        <div class="bento-hero-row">
          <div class="bento-left" style="background:linear-gradient(135deg,#ffffff 55%,${design.softBg} 100%);border:1.5px solid ${design.softBorder};">
            <span class="status-pill">${SVG.zap} ${badgeText}</span>
            <h1 class="hero-title">${fullName}</h1>
            <p class="hero-subtitle">${headline}${location ? ` &bull; ${location}` : ''}</p>
            ${showSummary ? `<p class="hero-summary">${summary}</p>` : ''}
            ${contactChipsHtml}
            ${primaryActionsHtml}
          </div>
          <div class="bento-kpi-card" style="background:${gAccent};">
            <div class="bento-kicker">Profile Snapshot</div>
            <div class="bento-kpis">
              <div><strong>${experiences.length}+</strong><span>Roles</span></div>
              <div><strong>${projects.length}+</strong><span>Builds</span></div>
              <div><strong>${skills.length}+</strong><span>Skills</span></div>
            </div>
            <p class="bento-note">Delivering measurable impact across modern digital products and engineering systems.</p>
          </div>
        </div>
        <h2 class="sec-title"><span class="sec-ic" style="color:${accentText};">${SVG.cpu}</span> Core Capabilities</h2>
        <div class="cap-4grid">
          ${capTiles
            .map(
              (t) => `
            <div class="cap-tile" style="border-color:${design.softBorder};">
              <span class="cap-ic" style="background:${design.softBg};color:${design.accent};">${t.ic}</span>
              <div><strong>${escapeHtml(t.title)}</strong><span>${escapeHtml(t.sub)}</span></div>
            </div>
          `
            )
            .join('')}
        </div>
        ${renderExperienceCards('card')}
        ${renderProjectsGrid(2)}
        ${renderEducationAndCerts()}
      </div>
    `;
  } else if (formatId === 'violet-loader') {
    // 04: 0.8s Name Intro Splash Loader + Violet Gradient Hero Banner + Metric Projects
    splashLoaderHtml = `
      <div id="tz-intro-loader" class="intro-loader no-print">
        <div class="loader-card">
          <div class="loader-ring" style="border-top-color:${design.accent};"></div>
          <div class="loader-name">${fullName}</div>
          <div class="loader-role">${headline}</div>
        </div>
      </div>
    `;
    mainLayoutHtml = `
      <div id="sec-overview">
        <header class="violet-banner" style="background:${gAccent};">
          <div class="container vb-inner">
            <div>
              <span class="vb-pill">${SVG.award} ${badgeText}</span>
              <h1 class="vb-title">${fullName}</h1>
              <p class="vb-sub">${headline}${location ? ` &bull; ${location}` : ''}</p>
            </div>
            <div class="vb-actions no-print">
              ${waHref ? `<a href="${waHref}" target="_blank" rel="noopener noreferrer" class="rail-btn-w" style="color:${design.accent};">${SVG.whatsapp} Chat on WhatsApp</a>` : ''}
              <button type="button" onclick="window.print()" class="rail-btn-o">${SVG.download} Save PDF</button>
            </div>
          </div>
        </header>
        <div class="container">
          ${showSummary ? `<p class="hero-summary" style="margin-bottom:14px;">${summary}</p>` : ''}
          ${contactChipsHtml}
          ${renderProjectsGrid(2)}
          ${renderExperienceCards('card')}
          ${renderSkillsBlock('pills')}
          ${renderEducationAndCerts()}
        </div>
      </div>
    `;
  } else if (formatId === 'swiss-ledger') {
    // 05: Centered Swiss Masthead + Heavy Rules + 2-Column Editorial Ledger
    mainLayoutHtml = `
      <div class="container" id="sec-overview">
        <header class="swiss-masthead">
          <div class="swiss-kicker-top">${badgeText.toUpperCase()}${location ? ` &bull; ${location.toUpperCase()}` : ''}</div>
          <h1 class="swiss-name">${fullName.toUpperCase()}</h1>
          <p class="swiss-role">${headline}</p>
          <div class="swiss-links">${contactChipsHtml}</div>
          <div style="display:flex;justify-content:center;margin-top:10px;">${primaryActionsHtml}</div>
        </header>
        ${showSummary ? `<p class="swiss-summary">${summary}</p>` : ''}
        <div class="swiss-grid">
          <div>${renderExperienceCards('ledger')}</div>
          <div>
            ${renderSkillsBlock('pills')}
            ${renderEducationAndCerts()}
          </div>
        </div>
        ${renderProjectsGrid(2)}
      </div>
    `;
  } else if (formatId === 'cyan-tech') {
    // 06: Single-Column Tech Dossier + Command Header + Git Commit Experience Tree
    mainLayoutHtml = `
      <div class="container tech-narrow" id="sec-overview">
        <div class="cli-bar">
          <span class="cli-path">~/profiles/${escapeHtml((site.slug || 'dev').toLowerCase())} &bull; main</span>
          ${location ? `<span class="cli-loc">${SVG.pin} ${location}</span>` : ''}
        </div>
        <h1 class="hero-title">${fullName}</h1>
        <p class="hero-subtitle" style="color:${accentText};">${headline}</p>
        ${showSummary ? `<p class="hero-summary">${summary}</p>` : ''}
        ${contactChipsHtml}
        ${primaryActionsHtml}
        ${renderSkillsBlock('pills')}
        ${renderExperienceCards('git')}
        ${renderProjectsGrid(2)}
        ${renderEducationAndCerts()}
      </div>
    `;
  } else if (formatId === 'forest-folio') {
    // 07: Soft Mint Backdrop framing Pure White Paper Sheet + Centered Manifesto + 3 Pillars
    mainLayoutHtml = `
      <div class="mint-outer" id="sec-overview">
        <div class="mint-sheet">
          <div class="mint-hero">
            <span class="status-pill">${SVG.award} ${badgeText}</span>
            <h1 class="hero-title">${fullName}</h1>
            <p class="hero-subtitle" style="color:${accentText};">${headline}${location ? ` &bull; ${location}` : ''}</p>
            ${showSummary ? `<p class="manifesto-quote">"${summary}"</p>` : ''}
            <div style="display:flex;justify-content:center;">${contactChipsHtml}</div>
            <div style="display:flex;justify-content:center;">${primaryActionsHtml}</div>
          </div>
          <div class="pillars-3">
            <div class="pillar-card">
              <span class="p-ic">${SVG.cpu}</span>
              <h3>Core Expertise</h3>
              <p>${skills.slice(0, 4).map(escapeHtml).join(' &bull; ')}</p>
            </div>
            <div class="pillar-card">
              <span class="p-ic">${SVG.layers}</span>
              <h3>Key Deliveries</h3>
              <p>${projects.slice(0, 2).map((p) => escapeHtml(p.title)).join(' &bull; ')}</p>
            </div>
            <div class="pillar-card">
              <span class="p-ic">${SVG.grad}</span>
              <h3>Credentials</h3>
              <p>${escapeHtml(educations[0]?.degree || 'Academic Honors')} — ${escapeHtml(educations[0]?.institution || '')}</p>
            </div>
          </div>
          ${renderExperienceCards('card')}
          ${renderProjectsGrid(2)}
          ${renderEducationAndCerts()}
        </div>
      </div>
    `;
  } else if (formatId === 'obsidian-minimal') {
    // 08: THE ONLY DARK THEME — Pure Black (#09090B) + White Typography + Minimal Rows
    mainLayoutHtml = `
      <div class="container min-narrow" id="sec-overview">
        <header class="min-header">
          <div>
            <div class="min-kicker">${badgeText}${location ? ` &mdash; ${location}` : ''}</div>
            <h1 class="min-title">${fullName}</h1>
            <p class="min-role">${headline}</p>
          </div>
          ${primaryActionsHtml}
        </header>
        ${showSummary ? `<p class="min-summary">${summary}</p>` : ''}
        <div class="min-contacts">${contactChipsHtml}</div>
        ${renderExperienceCards('minimal')}
        ${renderProjectsGrid(2)}
        ${renderSkillsBlock('pills')}
        ${renderEducationAndCerts()}
      </div>
    `;
  } else if (formatId === 'navy-boardroom') {
    // 09: Midnight Navy Formal Banner + Gold Divider + Reversed 2-Col (Education Left, Advisory Right)
    mainLayoutHtml = `
      <div id="sec-overview">
        <header class="navy-banner">
          <div class="container nb-inner">
            <div>
              <div class="nb-kicker">${badgeText}</div>
              <h1 class="nb-name">${fullName}</h1>
              <p class="nb-role">${headline}${location ? ` &bull; ${location}` : ''}</p>
            </div>
            ${primaryActionsHtml}
          </div>
        </header>
        <div class="container">
          ${contactChipsHtml}
          <div class="boardroom-grid">
            <aside class="boardroom-left">
              ${renderEducationAndCerts()}
              ${renderSkillsBlock('pills')}
            </aside>
            <div class="boardroom-right">
              ${showSummary ? `<div class="exec-quote">${summary}</div>` : ''}
              ${renderExperienceCards('card')}
              ${renderProjectsGrid(2)}
            </div>
          </div>
        </div>
      </div>
    `;
  } else {
    // 10: indigo-strip — Split Intro + Full-Width 3-Metric Gradient Ribbon + 3 App/Project Cards
    mainLayoutHtml = `
      <div class="container" id="sec-overview">
        <div class="indigo-top">
          <div>
            <span class="status-pill">${SVG.check} ${badgeText}</span>
            <h1 class="hero-title">${fullName}</h1>
            <p class="hero-subtitle">${headline}${location ? ` &bull; ${location}` : ''}</p>
            ${showSummary ? `<p class="hero-summary">${summary}</p>` : ''}
            ${contactChipsHtml}
          </div>
          ${primaryActionsHtml}
        </div>
        <div class="metric-ribbon" style="background:${gAccent};">
          <div><strong>${projects.length}+</strong><span>Shipped Projects</span></div>
          <div class="mr-mid"><strong>${experiences.length}+</strong><span>Career Milestones</span></div>
          <div><strong>${skills.length}+</strong><span>Technical Skills</span></div>
        </div>
        ${renderProjectsGrid(3)}
        ${renderExperienceCards('card')}
        ${renderSkillsBlock('pills')}
        ${renderEducationAndCerts()}
      </div>
    `;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${fullName} | ${headline}</title>
  <meta name="description" content="${escapeHtml(summary.slice(0, 155))}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;800&family=JetBrains+Mono:wght@500;700&family=Outfit:wght@500;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --primary: ${site.themeColor || design.accent};
      --font: '${site.fontFamily || 'Plus Jakarta Sans'}', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      background: ${pageBg};
      color: ${textPrimary};
      font-family: var(--font);
      line-height: 1.55;
      min-height: 100vh;
      -webkit-font-smoothing: antialiased;
    }
    svg { width: 14px; height: 14px; flex-shrink: 0; }
    a { color: inherit; text-decoration: none; }
    button { font-family: inherit; cursor: pointer; }
    .ic { display: inline-flex; align-items: center; justify-content: center; }

    /* Top Linkal Clickable Bar (1 line on PC, max 2 compact lines on Mobile) */
    .linkal-top-bar {
      display: block;
      width: 100%;
      background: ${isDark ? '#111114' : '#0F172A'};
      border-bottom: 2px solid ${isDark ? '#27272A' : design.accent};
      color: #F8FAFC;
      padding: 7px 14px;
      cursor: pointer;
      transition: opacity 0.2s;
    }
    .linkal-top-bar:hover { opacity: 0.94; }
    .ltb-inner {
      max-width: 1120px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
      font-size: 12px;
    }
    .ltb-brand { display: inline-flex; align-items: center; gap: 6px; }
    .ltb-ic svg { width: 12px; height: 12px; color: #93C5FD; }
    .ltb-cta {
      font-weight: 800;
      padding: 3px 11px;
      border-radius: 99px;
      font-size: 11px;
      white-space: nowrap;
    }
    @media (max-width: 640px) {
      .linkal-top-bar { padding: 6px 10px; }
      .ltb-inner { flex-direction: column; gap: 4px; font-size: 11px; text-align: center; }
      .ltb-cta { font-size: 10.5px; padding: 2.5px 10px; }
    }

    /* Navigation */
    .site-nav {
      position: sticky;
      top: 0;
      z-index: 50;
      background: ${isDark ? 'rgba(9,9,11,0.9)' : 'rgba(255,255,255,0.92)'};
      backdrop-filter: blur(10px);
      border-bottom: 1px solid ${borderCol};
    }
    .nav-wrap {
      max-width: 1120px;
      margin: 0 auto;
      padding: 10px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .nav-brand { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .brand-badge {
      width: 28px; height: 28px; border-radius: 8px;
      display: inline-flex; align-items: center; justify-content: center;
      font-size: 11.5px; font-weight: 900; flex-shrink: 0;
    }
    .brand-host { font-weight: 800; font-size: 13px; color: ${textPrimary}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .nav-links { display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; }
    .nav-links::-webkit-scrollbar { display: none; }
    .nav-pill {
      padding: 5px 11px; border-radius: 8px; font-size: 12px; font-weight: 600;
      color: ${textSecondary}; white-space: nowrap; transition: all 0.15s;
    }
    .nav-pill.active, .nav-pill:hover {
      background: ${design.softBg};
      color: ${accentText};
      border: 1px solid ${design.softBorder};
    }
    .nav-cta-right { display: flex; align-items: center; gap: 7px; flex-shrink: 0; }
    .nav-btn-sm {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 5px 10px; border-radius: 8px; font-size: 11.5px; font-weight: 700;
      background: ${cardSubtleBg}; color: ${textPrimary}; border: 1px solid ${borderCol};
    }
    .nav-btn-pri {
      padding: 6px 12px; border-radius: 8px; font-size: 11.5px; font-weight: 800;
    }
    @media (max-width: 768px) {
      .nav-wrap { padding: 8px 14px; flex-wrap: wrap; row-gap: 8px; }
      .nav-links { order: 3; width: 100%; padding-top: 4px; border-top: 1px solid ${borderCol}; }
      .nav-pill { font-size: 11px; padding: 4px 10px; }
    }

    /* Containers & Shared Hero */
    .container { max-width: 1120px; margin: 0 auto; padding: 28px 20px 56px; }
    .grid-canvas {
      background-image: linear-gradient(to right, rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.035) 1px, transparent 1px);
      background-size: 28px 28px;
    }
    .tech-narrow, .min-narrow { max-width: 860px; }
    .status-pill {
      display: inline-flex; align-items: center; gap: 7px;
      padding: 4px 12px; border-radius: 99px; font-size: 11.5px; font-weight: 700;
      background: ${design.softBg}; color: ${accentText}; border: 1px solid ${design.softBorder};
    }
    .status-dot { width: 7px; height: 7px; border-radius: 50%; background: ${design.accent}; }
    .hero-title {
      font-family: '${formatId === 'navy-boardroom' ? 'Cinzel' : formatId === 'emerald-rail' || formatId === 'swiss-ledger' ? 'Space Grotesk' : formatId === 'coral-bento' || formatId === 'forest-folio' || formatId === 'indigo-strip' ? 'Outfit' : 'Plus Jakarta Sans'}', sans-serif;
      font-size: clamp(26px, 4.4vw, 42px);
      font-weight: 900;
      line-height: 1.12;
      margin-top: 10px;
      letter-spacing: -0.02em;
    }
    .hero-subtitle { font-size: clamp(14px, 2vw, 17px); font-weight: 600; color: ${textSecondary}; margin-top: 6px; }
    .hero-summary { font-size: 14px; color: ${textSecondary}; line-height: 1.6; max-width: 720px; margin-top: 10px; }

    .contact-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
    .c-chip {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 5px 11px; border-radius: 9px; font-size: 12px; font-weight: 600;
      background: ${cardSubtleBg}; border: 1px solid ${borderCol}; color: ${textPrimary};
    }
    .c-link:hover { border-color: ${design.accent}; color: ${accentText}; }
    .c-wa { background: rgba(16,185,129,0.1); border-color: rgba(16,185,129,0.3); color: ${isDark ? '#34d399' : '#047857'}; }

    .hero-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px; }
    .btn-solid {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 10px 18px; border-radius: 11px; font-size: 13px; font-weight: 800;
      box-shadow: 0 6px 18px rgba(15,23,42,0.12); transition: transform 0.15s;
    }
    .btn-solid:hover { transform: translateY(-1px); }
    .btn-outline {
      display: inline-flex; align-items: center; gap: 7px;
      padding: 10px 16px; border-radius: 11px; font-size: 13px; font-weight: 700;
      background: ${cardBg}; color: ${textPrimary}; border: 1px solid ${borderCol};
    }

    /* Sections & Standard Cards */
    .cv-sec { margin-top: 26px; }
    .sec-title {
      font-size: 16px; font-weight: 800; color: ${textPrimary};
      display: flex; align-items: center; gap: 8px; margin-bottom: 12px;
    }
    .sub-hdr { font-size: 14px; font-weight: 800; display: flex; align-items: center; gap: 7px; margin-bottom: 10px; }
    .cards-stack { display: flex; flex-direction: column; gap: 12px; }
    .std-card {
      background: ${cardSubtleBg}; border: 1px solid ${borderCol};
      border-radius: 14px; padding: 14px 16px;
    }
    .std-card-top { display: flex; align-items: center; gap: 11px; margin-bottom: 6px; }
    .std-ic { width: 32px; height: 32px; border-radius: 9px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .std-title { font-size: 14px; font-weight: 800; color: ${textPrimary}; }
    .std-meta { font-size: 12px; color: ${textSecondary}; font-weight: 600; }
    .std-desc { font-size: 13px; color: ${textSecondary}; line-height: 1.55; }
    .ext-link { color: ${accentText}; text-decoration: underline; }

    /* 01: 4 Highlights Grid */
    .highlights-4grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-top: 20px; }
    .hl-box {
      background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px;
      padding: 13px 15px; display: flex; align-items: flex-start; gap: 11px;
      box-shadow: 0 2px 10px rgba(15,23,42,0.03);
    }
    .hl-box strong { display: block; font-size: 13.5px; color: #0F172A; }
    .hl-box span { display: block; font-size: 12px; color: #64748B; margin-top: 2px; }
    .two-col-split { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
    @media (max-width: 768px) {
      .highlights-4grid, .two-col-split { grid-template-columns: 1fr; }
    }

    /* Projects & Skills & Education */
    .proj-grid { display: grid; gap: 12px; }
    .proj-grid.cols-2 { grid-template-columns: repeat(2, 1fr); }
    .proj-grid.cols-3 { grid-template-columns: repeat(3, 1fr); }
    .proj-card {
      background: ${cardBg}; border: 1px solid ${borderCol}; border-radius: 14px; padding: 15px;
      display: flex; flex-direction: column; justify-content: space-between;
    }
    .proj-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 7px; gap: 8px; }
    .proj-tag {
      font-size: 10.5px; font-weight: 800; padding: 3px 9px; border-radius: 99px;
      background: ${design.softBg}; color: ${accentText}; border: 1px solid ${design.softBorder};
    }
    .proj-link { color: ${accentText}; display: inline-flex; padding: 4px; border-radius: 6px; background: ${design.softBg}; }
    .proj-title { font-size: 14.5px; font-weight: 800; color: ${textPrimary}; }
    .proj-desc { font-size: 12.5px; color: ${textSecondary}; margin-top: 4px; line-height: 1.5; }
    @media (max-width: 768px) {
      .proj-grid.cols-2, .proj-grid.cols-3 { grid-template-columns: 1fr; }
    }

    .skills-pills { display: flex; flex-wrap: wrap; gap: 8px; }
    .sk-pill {
      font-size: 12px; font-weight: 600; padding: 6px 13px; border-radius: 9px;
      background: ${cardSubtleBg}; border: 1px solid ${borderCol}; color: ${textPrimary};
    }
    .sk-pill.highlight {
      background: ${design.softBg}; color: ${accentText}; border-color: ${design.softBorder}; font-weight: 800;
    }

    .edu-cert-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 14px; }
    .edu-row { padding-bottom: 8px; margin-bottom: 8px; border-bottom: 1px dashed ${borderCol}; font-size: 13px; }
    .edu-row:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
    .edu-honors { font-size: 11.5px; color: ${accentText}; font-weight: 700; margin-top: 2px; }
    .custom-cat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; }

    /* 02: Emerald Split Rail */
    .split-rail-shell { max-width: 1140px; margin: 0 auto; display: grid; grid-template-columns: 330px 1fr; min-height: calc(100vh - 96px); }
    .left-rail { color: #FFFFFF; padding: 32px 24px; display: flex; flex-direction: column; }
    .rail-pill { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 700; background: rgba(255,255,255,0.18); padding: 4px 11px; border-radius: 99px; width: fit-content; }
    .rail-name { font-family: 'Space Grotesk', sans-serif; font-size: 30px; font-weight: 800; line-height: 1.12; margin-top: 16px; }
    .rail-role { font-size: 14px; opacity: 0.92; margin-top: 6px; font-weight: 600; }
    .rail-bio { font-size: 12.5px; opacity: 0.88; margin-top: 12px; line-height: 1.55; }
    .rail-meta { margin-top: 18px; display: flex; flex-direction: column; gap: 8px; font-size: 12.5px; }
    .rail-meta div { display: flex; align-items: center; gap: 8px; }
    .rail-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 20px; }
    .rail-stats > div { background: rgba(255,255,255,0.16); border-radius: 12px; padding: 11px; }
    .rail-stats strong { display: block; font-size: 20px; }
    .rail-stats span { font-size: 11px; opacity: 0.9; }
    .rail-actions { margin-top: 22px; display: flex; flex-direction: column; gap: 8px; }
    .rail-btn-w { background: #FFFFFF; padding: 10px 14px; border-radius: 10px; font-size: 12.5px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
    .rail-btn-o { border: 1px solid rgba(255,255,255,0.45); background: transparent; color: #FFFFFF; padding: 9px 14px; border-radius: 10px; font-size: 12.5px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
    .right-content { padding: 28px 32px 56px; background: #FFFFFF; }
    .skill-bars-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .sb-label { display: flex; justify-content: space-between; font-size: 12.5px; font-weight: 700; margin-bottom: 5px; }
    .sb-track { height: 7px; background: #E2E8F0; border-radius: 99px; overflow: hidden; }
    .sb-fill { height: 100%; border-radius: 99px; }
    .timeline-list { border-left: 2px solid ${design.softBorder}; padding-left: 18px; margin-left: 6px; display: flex; flex-direction: column; gap: 16px; }
    .tl-item { position: relative; }
    .tl-dot { position: absolute; left: -24px; top: 4px; width: 10px; height: 10px; border-radius: 50%; border: 2px solid #FFFFFF; }
    .tl-head { font-size: 14px; font-weight: 800; }
    .tl-meta { font-size: 12px; color: ${design.accent}; font-weight: 700; margin-top: 2px; }
    .tl-desc { font-size: 13px; color: #475569; margin-top: 4px; line-height: 1.5; }
    @media (max-width: 860px) {
      .split-rail-shell { grid-template-columns: 1fr; }
      .left-rail { padding: 20px 16px; }
      .right-content { padding: 20px 16px 48px; }
      .skill-bars-grid { grid-template-columns: 1fr; }
    }

    /* 03: Coral Bento */
    .bento-hero-row { display: grid; grid-template-columns: 1.55fr 0.95fr; gap: 16px; margin-bottom: 22px; }
    .bento-left, .bento-kpi-card { border-radius: 18px; padding: 22px; }
    .bento-kpi-card { color: #FFFFFF; display: flex; flex-direction: column; justify-content: space-between; }
    .bento-kicker { font-size: 11px; text-transform: uppercase; letter-spacing: 1.2px; font-weight: 800; opacity: 0.9; }
    .bento-kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 16px 0; }
    .bento-kpis strong { display: block; font-size: 24px; }
    .bento-kpis span { font-size: 11px; opacity: 0.9; }
    .bento-note { font-size: 12.5px; opacity: 0.94; line-height: 1.5; }
    .cap-4grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 18px; }
    .cap-tile { background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 12px; display: flex; align-items: center; gap: 10px; }
    .cap-ic { width: 32px; height: 32px; border-radius: 9px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .cap-tile strong { display: block; font-size: 12.5px; }
    .cap-tile span { font-size: 11px; color: #64748B; }
    @media (max-width: 768px) {
      .bento-hero-row { grid-template-columns: 1fr; }
      .cap-4grid { grid-template-columns: 1fr 1fr; }
    }

    /* 04: Violet + 0.8s Intro Splash Loader */
    .intro-loader {
      position: fixed; inset: 0; z-index: 9999;
      background: #FFFFFF;
      display: flex; align-items: center; justify-content: center; padding: 20px;
      transition: opacity 0.35s ease, visibility 0.35s ease;
    }
    .intro-loader.done { opacity: 0; visibility: hidden; pointer-events: none; }
    .loader-card { text-align: center; }
    .loader-ring {
      width: 42px; height: 42px; border-radius: 50%;
      border: 3.5px solid #EDE9FE; border-top-color: #7C3AED;
      margin: 0 auto 14px; animation: tzSpin 0.65s linear infinite;
    }
    @keyframes tzSpin { to { transform: rotate(360deg); } }
    .loader-name { font-size: 22px; font-weight: 900; color: #0F172A; }
    .loader-role { font-size: 13px; font-weight: 600; color: #7C3AED; margin-top: 4px; }
    .violet-banner { color: #FFFFFF; padding: 30px 0; }
    .vb-inner { padding-top: 0; padding-bottom: 0; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; }
    .vb-pill { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 700; background: rgba(255,255,255,0.2); padding: 4px 12px; border-radius: 99px; }
    .vb-title { font-size: clamp(24px, 4vw, 36px); font-weight: 900; margin-top: 8px; }
    .vb-sub { font-size: 14.5px; opacity: 0.92; margin-top: 4px; font-weight: 600; }
    .vb-actions { display: flex; gap: 10px; flex-wrap: wrap; }

    /* 05: Swiss Editorial */
    .swiss-masthead { text-align: center; border-bottom: 2.5px solid #0F172A; padding-bottom: 18px; margin-bottom: 18px; }
    .swiss-kicker-top { font-size: 11px; font-weight: 800; letter-spacing: 2px; color: ${design.accent}; }
    .swiss-name { font-family: 'Space Grotesk', sans-serif; font-size: clamp(26px, 5vw, 44px); font-weight: 900; letter-spacing: -1px; margin-top: 6px; }
    .swiss-role { font-size: 15px; font-weight: 600; color: #334155; margin-top: 4px; }
    .swiss-links { display: flex; justify-content: center; }
    .swiss-summary { font-size: 14px; color: #334155; text-align: center; max-width: 720px; margin: 0 auto 20px; }
    .swiss-grid { display: grid; grid-template-columns: 1.3fr 0.7fr; gap: 24px; }
    .swiss-kicker { font-size: 11.5px; font-weight: 900; letter-spacing: 1.3px; color: ${design.accent}; border-bottom: 1px solid #CBD5E1; padding-bottom: 6px; margin-bottom: 10px; }
    .ledger-row { display: grid; grid-template-columns: 115px 1fr; gap: 12px; padding: 12px 0; border-bottom: 1px solid #E2E8F0; }
    .ledger-date { font-size: 12px; font-weight: 800; color: ${design.accent}; }
    .ledger-role { font-size: 14px; font-weight: 800; color: #0F172A; }
    .ledger-desc { font-size: 12.5px; color: #475569; margin-top: 3px; }
    @media (max-width: 768px) {
      .swiss-grid, .ledger-row { grid-template-columns: 1fr; gap: 6px; }
    }

    /* 06: Cyan Tech Spec */
    .cli-bar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px; padding: 9px 14px; font-size: 12px; }
    .cli-path { font-family: 'JetBrains Mono', monospace; font-weight: 700; color: ${design.accent}; }
    .cli-loc { display: inline-flex; align-items: center; gap: 5px; font-weight: 700; color: #0F172A; }
    .git-tree { border-left: 2px dashed ${design.accent}; padding-left: 16px; display: flex; flex-direction: column; gap: 12px; }
    .git-node { background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 13px 15px; }
    .git-top { display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; font-family: 'JetBrains Mono', monospace; font-size: 11.5px; font-weight: 700; color: ${design.accent}; }
    .git-date { color: #64748B; }
    .git-desc { font-size: 13px; color: #334155; margin-top: 5px; }

    /* 07: Forest Crisp Folio */
    .mint-outer { background: ${design.softBg}; padding: 24px 16px 56px; }
    .mint-sheet { max-width: 1040px; margin: 0 auto; background: #FFFFFF; border: 1px solid ${design.softBorder}; border-radius: 20px; padding: 28px; box-shadow: 0 12px 34px rgba(21,128,61,0.06); }
    .mint-hero { text-align: center; max-width: 680px; margin: 0 auto 22px; }
    .manifesto-quote { font-size: 14px; font-style: italic; color: #334155; margin-top: 10px; }
    .pillars-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    .pillar-card { background: #FFFFFF; border: 1px solid ${design.softBorder}; border-top: 3px solid ${design.accent}; border-radius: 12px; padding: 15px; }
    .p-ic { color: ${design.accent}; display: inline-block; margin-bottom: 6px; }
    .pillar-card h3 { font-size: 14px; font-weight: 800; color: #0F172A; }
    .pillar-card p { font-size: 12.5px; color: #475569; margin-top: 4px; line-height: 1.5; }
    @media (max-width: 768px) {
      .mint-sheet { padding: 18px 14px; }
      .pillars-3 { grid-template-columns: 1fr; }
    }

    /* 08: Obsidian Minimal */
    .min-header { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px; padding-bottom: 20px; border-bottom: 1px solid #27272A; }
    .min-kicker { font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #A1A1AA; margin-bottom: 8px; }
    .min-title { font-size: clamp(28px, 5vw, 44px); font-weight: 900; letter-spacing: -1px; color: #FFFFFF; line-height: 1.08; }
    .min-role { font-size: 15px; color: #D4D4D8; margin-top: 5px; }
    .min-summary { font-size: 14px; color: #A1A1AA; margin-top: 16px; max-width: 680px; }
    .min-contacts { padding-bottom: 18px; border-bottom: 1px solid #27272A; }
    .min-row { display: grid; grid-template-columns: 150px 1fr; gap: 10px; padding: 14px 0; border-bottom: 1px solid #18181B; }
    .min-date { font-size: 12px; font-weight: 600; color: #71717A; }
    .min-body strong { display: block; font-size: 14px; color: #FFFFFF; }
    .min-body p { font-size: 12.5px; color: #A1A1AA; margin-top: 3px; }
    @media (max-width: 640px) { .min-row { grid-template-columns: 1fr; gap: 4px; } }

    /* 09: Navy & Gold Boardroom */
    .navy-banner { background: #0F172A; color: #FFFFFF; padding: 26px 0; border-bottom: 3px solid #D97706; }
    .nb-inner { padding-top: 0; padding-bottom: 0; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; }
    .nb-kicker { font-size: 11px; font-weight: 800; letter-spacing: 1.5px; color: #FBBF24; text-transform: uppercase; }
    .nb-name { font-family: 'Cinzel', serif; font-size: clamp(24px, 4vw, 34px); font-weight: 800; margin-top: 4px; }
    .nb-role { font-size: 13.5px; color: #CBD5E1; margin-top: 3px; }
    .boardroom-grid { display: grid; grid-template-columns: 0.7fr 1.3fr; gap: 22px; margin-top: 20px; }
    .exec-quote { font-size: 13.5px; color: #334155; border-left: 3px solid #D97706; padding-left: 12px; margin-bottom: 16px; }
    @media (max-width: 768px) { .boardroom-grid { grid-template-columns: 1fr; } }

    /* 10: Electric Indigo Strip */
    .indigo-top { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px; margin-bottom: 20px; }
    .metric-ribbon {
      color: #FFFFFF; border-radius: 16px; padding: 18px 20px;
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; text-align: center;
    }
    .metric-ribbon strong { display: block; font-size: clamp(20px, 3vw, 28px); font-weight: 900; }
    .metric-ribbon span { font-size: 11.5px; opacity: 0.9; }
    .mr-mid { border-left: 1px solid rgba(255,255,255,0.25); border-right: 1px solid rgba(255,255,255,0.25); }

    /* Footer */
    .site-footer {
      max-width: 1120px; margin: 0 auto; padding: 20px;
      border-top: 1px solid ${borderCol};
      text-align: center; font-size: 12px; color: ${textSecondary};
    }

    /* Clean Monochrome Print Styles */
    @media print {
      .no-print { display: none !important; }
      body { background: #FFFFFF !important; color: #000000 !important; }
      .std-card, .proj-card, .hl-box, .mint-sheet { box-shadow: none !important; border-color: #CBD5E1 !important; background: #FFFFFF !important; }
      .left-rail, .violet-banner, .navy-banner, .metric-ribbon, .bento-kpi-card { background: #F1F5F9 !important; color: #0F172A !important; }
      * { color-adjust: exact; -webkit-print-color-adjust: exact; }
    }
  </style>
</head>
<body>
  ${splashLoaderHtml}
  ${linkalPromoBar}
  ${navbarHtml}
  <main>
    ${mainLayoutHtml}
  </main>
  <footer id="contact-footer" class="site-footer no-print">
    <span><strong>${fullName}</strong> &bull; ${domainHost}</span>
    ${!isPreview ? ` &bull; <a href="https://linkal.in" target="_blank" rel="noopener noreferrer" style="color:${accentText};font-weight:700;">Built Free on Linkal AI</a>` : ''}
  </footer>

  <script>
    // 0.8s Intro Splash Dismiss (Design 04)
    (function(){
      var loader = document.getElementById('tz-intro-loader');
      if (loader) {
        setTimeout(function() { loader.classList.add('done'); }, 750);
      }
      // Nav pill active highlight on click
      var pills = document.querySelectorAll('.nav-pill');
      pills.forEach(function(p) {
        p.addEventListener('click', function() {
          pills.forEach(function(x){ x.classList.remove('active'); });
          p.classList.add('active');
        });
      });
    })();
  </script>
</body>
</html>`;
}
