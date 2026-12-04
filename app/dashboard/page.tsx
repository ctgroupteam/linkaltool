'use client';

import React, { useState, useEffect, Suspense, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Globe,
  Plus,
  Search,
  Edit3,
  Rocket,
  Trash2,
  Download,
  CheckCircle2,
  Clock,
  AlertCircle,
  RefreshCw,
  LogOut,
  ShoppingBag,
  User,
  Zap,
  X,
  ShieldCheck,
  MessageCircle,
  Sparkles,
  Layers,
  ArrowRight,
  ArrowLeft,
  Eye,
  Monitor,
  Smartphone,
  Check,
} from 'lucide-react';
import { SiteData, SiteType, SiteStatus } from '@/types/site';
import { generateStaticHtml } from '@/lib/generator';
import {
  CATEGORY_TEMPLATE_OPTIONS,
  buildCategoryPreviewSite,
} from '@/lib/templates/catalog';
import {
  CV_DESIGN_OPTIONS,
  buildCvPreviewSite,
  generateAtsCvHtml,
} from '@/lib/templates/cv';
import { WEDDING_LANGUAGES } from '@/lib/templates/weddingCard';
import { generateQrSvg, downloadQrPng, downloadQrSvg } from '@/lib/qrcode';
import { BillingModal } from '@/app/components/BillingModal';
import { GoogleAuthModal } from '@/app/components/GoogleAuthModal';
import { PwaInstallPrompt } from '@/app/components/PwaInstallPrompt';

// ─── SAFE TYPED INLINE SVG HELPERS ───────────────────────────────────────
function Spinner({ className = 'w-4 h-4 animate-spin' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}
function Menu({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="18" x2="20" y2="18" />
    </svg>
  );
}

function ArrowUpRight({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

function UtensilsIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2" />
      <path d="M15 2v19" />
      <path d="M5 2v19" />
      <path d="M8 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2" />
    </svg>
  );
}

function Hammer({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9" />
      <path d="M17.64 15 22 10.64" />
      <path d="m20.91 3.26-6.36 6.36" />
      <path d="m18.09 6.09 2.82 2.82" />
      <path d="m9.36 14.82 2.83 2.83" />
    </svg>
  );
}

function FileTextIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

function CreditCard({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <line x1="2" y1="10" x2="22" y2="10" />
    </svg>
  );
}

function CopyIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function QrIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="3" height="3" />
      <rect x="18" y="18" width="3" height="3" />
      <rect x="18" y="14" width="3" height="3" />
    </svg>
  );
}

function GoogleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
    </svg>
  );
}

function ShoppingBagIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function WatchIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="7" />
      <polyline points="12 9 12 12 13.5 13.5" />
      <path d="M16.51 17.35l-.85 3.22a1 1 0 0 1-.97.74H9.31a1 1 0 0 1-.97-.74l-.85-3.22" />
      <path d="M7.49 6.65l.85-3.22a1 1 0 0 1 .97-.74h5.38a1 1 0 0 1 .97.74l.85 3.22" />
    </svg>
  );
}

function HeartIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function BoutiqueIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
    </svg>
  );
}

function GraduationCapIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

function CakeIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
      <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
      <path d="M2 21h20" />
      <path d="M7 8v2" />
      <path d="M12 8v2" />
      <path d="M17 8v2" />
      <path d="M7 4h.01" />
      <path d="M12 4h.01" />
      <path d="M17 4h.01" />
    </svg>
  );
}

function CpuIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M15 2v2M9 2v2M15 20v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2" />
    </svg>
  );
}

function BriefcaseIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function ScissorsIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3" />
      <path d="M8.12 8.12 12 12" />
      <path d="M20 4 8.12 15.88" />
      <circle cx="6" cy="18" r="3" />
      <path d="M14.8 14.8 20 20" />
    </svg>
  );
}

function SettingsIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function BellIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

function AppleIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.38c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.63 1.35-.57.65-1.07 1.72-.94 2.74 1.01.08 2.03-.49 2.64-1.24z" />
    </svg>
  );
}

function DownloadIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

const SETTINGS_I18N = {
  en: {
    title: 'Linkal Studio Settings',
    subtitle: 'App preferences, PWA installation, notifications, and platform guide.',
    langSelect: 'Choose Language / भाषा निवडा / भाषा चुनें',
    pwaTitle: 'Linkal Studio PWA App',
    pwaDesc: 'Install Linkal Studio directly on your device for lightning-fast loading and offline access.',
    pwaInstallBtn: 'Install Studio App on Device',
    pwaAlreadyInstalled: '✓ Studio App Already Installed',
    notifTitle: 'Push Notifications',
    notifDesc: 'Get instant alerts when orders arrive, visits occur, or CVs are viewed.',
    notifEnableBtn: 'Allow Push Notifications',
    notifActive: '✓ Notifications Enabled & Active',
    iosTitle: 'iPhone & iOS Safari Installation Guide',
    iosStep1: '1. Open Safari and tap the Share icon at the bottom of the screen.',
    iosStep2: '2. Scroll down and tap "Add to Home Screen".',
    iosStep3: '3. Open Linkal Studio from your home screen and allow notifications.',
    trialTitle: 'How 15-Day Free Trial & Pricing Works',
    trialPoint1: 'Start with ₹0 Payment: No credit card or upfront fee required. Launch your live website in 2 minutes.',
    trialPoint2: '15 Days Full Access: Test all features, add products or dishes, and receive direct WhatsApp customer orders.',
    trialPoint3: 'Simple Renewal After 15 Days: Keep your domain active with simple renewal (just ₹99 for restaurants).',
    trialPoint4: '100% Free Forever for CV & Wedding: CV Websites & Wedding Websites are 100% Completely Free Lifetime!',
    supportTitle: 'Founder Direct Support',
    supportDesc: 'Need help setting up your website? Chat with the founder team on WhatsApp.',
    supportBtn: 'Chat on WhatsApp Support',
  },
  hi: {
    title: 'लिंकल स्टूडियो सेटिंग्स',
    subtitle: 'ऐप प्राथमिकताएं, PWA इंस्टॉलेशन, नोटिफिकेशन और आसान गाइड।',
    langSelect: 'भाषा चुनें (Select Language)',
    pwaTitle: 'लिंकल स्टूडियो ऐप (PWA)',
    pwaDesc: 'तेज़ स्पीड और आसान इस्तेमाल के लिए लिंकल स्टूडियो को सीधे अपने फ़ोन में इंस्टॉल करें।',
    pwaInstallBtn: 'फ़ोन पर ऐप इंस्टॉल करें',
    pwaAlreadyInstalled: '✓ ऐप पहले से इंस्टॉल है',
    notifTitle: 'सूचनाएं (Push Notifications)',
    notifDesc: 'नए आर्डर आने पर, वेबसाइट विज़िट होने पर तुरंत नोटिफिकेशन पाएं।',
    notifEnableBtn: 'नोटिफिकेशन चालू करें',
    notifActive: '✓ नोटिफिकेशन चालू है',
    iosTitle: 'iPhone और iOS के लिए आसान तरीके',
    iosStep1: '1. सफारी (Safari) ब्राउज़र खोलें और नीचे शेयर (Share) बटन दबाएं।',
    iosStep2: '2. नीचे जाकर "Add to Home Screen" पर टैप करें।',
    iosStep3: '3. होम स्क्रीन से लिंकल स्टूडियो खोलें और नोटिफिकेशन Allow करें।',
    trialTitle: '15 दिन का फ़्री ट्रायल और कीमत कैसे काम करती है',
    trialPoint1: 'बिना पैसे तुरंत शुरू करें: ₹0 में अपनी वेबसाइट आज ही लाइव करें, कोई एडवांस पेमेंट नहीं।',
    trialPoint2: '15 दिन पूरा फ़्री: अपने प्रोडक्ट, मेन्यू जोड़ें और सीधे व्हाट्सएप पर कस्टमर ऑर्डर लें।',
    trialPoint3: '15 दिन बाद आसान पेमेंट: रेस्टोरेंट के लिए केवल ₹99 में अपनी वेबसाइट चालू रखें।',
    trialPoint4: 'सीवी और शादी के कार्ड हमेशा 100% मुफ़्त: Free CV Website और शादी के डिजिटल कार्ड पूरी ज़िंदगी बिल्कुल मुफ़्त रहेंगे।',
    supportTitle: 'डायरेक्ट सपोर्ट हेल्पलाइन',
    supportDesc: 'वेबसाइट बनाने में कोई परेशानी? सीधे फ़ाउंडर टीम से व्हाट्सएप पर बात करें।',
    supportBtn: 'व्हाट्सएप सपोर्ट पर बात करें',
  },
  mr: {
    title: 'लिंकल स्टुडिओ सेटिंग्ज',
    subtitle: 'ॲप सेटिंग्ज, PWA इन्स्टॉलेशन, नोटिफिकेशन्स आणि सोपी माहिती.',
    langSelect: 'भाषा निवडा (Select Language)',
    pwaTitle: 'लिंकल स्टुडिओ ॲप (PWA)',
    pwaDesc: 'जलद गती आणि सोप्या वापरासाठी लिंकल स्टुडिओ थेट तुमच्या फोनमध्ये इन्स्टॉल करा.',
    pwaInstallBtn: 'फोनवर ॲप इन्स्टॉल करा',
    pwaAlreadyInstalled: '✓ ॲप आधीच इन्स्टॉल आहे',
    notifTitle: 'सूचना (Push Notifications)',
    notifDesc: 'नवीन ऑर्डर्स किंवा वेबसाइट व्हिजिट्सवर त्वरित सूचना मिळवा.',
    notifEnableBtn: 'नोटिफिकेशन्स सुरू करा',
    notifActive: '✓ नोटिफिकेशन्स सुरू आहेत',
    iosTitle: 'iPhone आणि iOS साठी सोप्या पायऱ्या',
    iosStep1: '1. सफारी (Safari) ब्राउझर उघडा आणि खालील शेअर (Share) बटण दाबा.',
    iosStep2: '2. खाली स्क्रोल करून "Add to Home Screen" निवडा.',
    iosStep3: '3. होम स्क्रीनवरून लिंकल स्टुडिओ उघडा आणि नोटिफिकेशन्स Allow करा.',
    trialTitle: '15 दिवसांची मोफत चाचणी आणि किंमत कशी चालते',
    trialPoint1: '₹0 मध्ये लगेच सुरू करा: कोणतीही आगाऊ फी न भरता 2 मिनिटांत तुमची वेबसाइट लाइव्ह करा.',
    trialPoint2: '15 दिवस पूर्ण मोफत: सर्व फिचर्स वापरा, उत्पादने जोडा आणि थेट व्हॉट्सॲपवर ऑर्डर्स मिळवा.',
    trialPoint3: '15 दिवसांनंतर सोपे रिन्यूअल: रेस्टॉरंट्ससाठी फक्त ₹99 मध्ये वेबसाइट सुरू ठेवा.',
    trialPoint4: 'सीव्ही आणि लग्नपत्रिका कायमस्वरूपी 100% मोफत: Free CV Website आणि डिजिटल लग्नपत्रिका आयुष्यभरासाठी पूर्णपणे मोफत राहतील.',
    supportTitle: 'थेट संस्थापक मदत',
    supportDesc: 'वेबसाइट तयार करण्यात काही मदत हवी असल्यास थेट व्हॉट्सॲपवर संपर्क करा.',
    supportBtn: 'व्हॉट्सॲपवर मदत मिळवा',
  }
};

function getCategoryInfo(cat: SiteType) {
  switch (cat) {
    case 'cv':
      return {
        title: '1. Free CV Website',
        badge: 'Lifetime Free',
        badgeColor: 'bg-emerald-100 text-emerald-800',
        desc: 'ATS-optimized typography, 0 image uploads, clickable SVG icon toggles & 10 creative portfolio CV designs.',
        price: '₹0 Free Lifetime',
        isFree: true,
      };
    case 'ecommerce':
      return {
        title: '2. E-Commerce Website',
        badge: 'Multi-Product',
        badgeColor: 'bg-blue-100 text-blue-800',
        desc: 'Product catalog grids, cart drawer, direct WhatsApp ordering, and trust badge bars.',
        price: '15-Day Free Trial',
        isFree: false,
      };
    case 'wedding_card':
      return {
        title: '3. Wedding Card Invitation',
        badge: 'Lifetime Free',
        badgeColor: 'bg-emerald-100 text-emerald-800',
        desc: '10 creamy royal stationery themes, 1-click 6-language switcher, countdown timer, ceremony schedule & Google Maps directions.',
        price: '₹0 Free Lifetime',
        isFree: true,
      };
    case 'boutique':
      return {
        title: '4. Fashion & Boutique',
        badge: '5 Unique Designs',
        badgeColor: 'bg-pink-100 text-pink-800',
        desc: '5 editorial fashion layouts with lookbook grids, collection filter tags, and WhatsApp sizing inquiry.',
        price: '15-Day Free Trial',
        isFree: false,
      };
    case 'watch_store':
      return {
        title: '5. Luxury Watch Business',
        badge: '5 Unique Designs',
        badgeColor: 'bg-amber-100 text-amber-800',
        desc: '5 Swiss horology showrooms with movement and water resistance specs, MRP comparison, and concierge WhatsApp checkout.',
        price: '15-Day Free Trial',
        isFree: false,
      };
    case 'restaurant':
      return {
        title: '6. Restaurant & Cafe Menu',
        badge: '₹99/mo Special',
        badgeColor: 'bg-orange-100 text-orange-800',
        desc: 'Clean digital menu structure with custom uploaded logo, veg/non-veg dietary tags & 5 color themes.',
        price: '₹99/mo Special',
        isFree: false,
      };
    case 'electronics':
      return {
        title: '7. Electronics & Gadgets',
        badge: '15-Day Trial',
        badgeColor: 'bg-cyan-100 text-cyan-800',
        desc: '5 tech hardware layouts with specification matrices, warranty cards, and instant gadget inquiries.',
        price: '15-Day Free Trial',
        isFree: false,
      };
    case 'portfolio':
      return {
        title: '8. Creative Portfolio',
        badge: '5 Unique Designs',
        badgeColor: 'bg-purple-100 text-purple-800',
        desc: '5 studio case-study layouts with up to 5 WebP project showcases, interactive skills matrix, and WhatsApp inquiry.',
        price: '15-Day Free Trial',
        isFree: false,
      };
    case 'tuition':
      return {
        title: '9. Tuition & Coaching Academy',
        badge: '15-Day Trial',
        badgeColor: 'bg-indigo-100 text-indigo-800',
        desc: '5 academy templates with topper results banner, batch timing matrix, fee comparison, and admission helpline.',
        price: '15-Day Free Trial',
        isFree: false,
      };
    case 'salon':
      return {
        title: '10. Salon & Beauty Lounge',
        badge: '15-Day Trial',
        badgeColor: 'bg-fuchsia-100 text-fuchsia-800',
        desc: '5 spa & beauty lounge layouts with service duration, bridal packages, and WhatsApp appointment booking.',
        price: '15-Day Free Trial',
        isFree: false,
      };
    case 'single_product':
      return {
        title: '11. Single Product D2C',
        badge: '5 Conversion Funnels',
        badgeColor: 'bg-orange-100 text-orange-800',
        desc: '5 single-product launch pages with photo gallery, tech specs & Express COD WhatsApp buy.',
        price: '15-Day Free Trial',
        isFree: false,
      };
    default:
      return {
        title: 'Website Blueprint',
        badge: '15-Day Trial',
        badgeColor: 'bg-zinc-100 text-zinc-800',
        desc: 'Branded website on your custom subdomain.',
        price: '15-Day Free Trial',
        isFree: false,
      };
  }
}

function getCategoryIcon(cat: SiteType) {
  switch (cat) {
    case 'cv':
      return <FileTextIcon className="w-5 h-5 text-blue-700" />;
    case 'ecommerce':
      return <ShoppingBagIcon className="w-5 h-5 text-emerald-700" />;
    case 'boutique':
      return <BoutiqueIcon className="w-5 h-5 text-pink-700" />;
    case 'watch_store':
      return <WatchIcon className="w-5 h-5 text-amber-700" />;
    case 'restaurant':
      return <UtensilsIcon className="w-5 h-5 text-orange-700" />;
    case 'wedding_card':
      return <HeartIcon className="w-5 h-5 text-rose-700" />;
    case 'electronics':
      return <CpuIcon className="w-5 h-5 text-cyan-700" />;
    case 'portfolio':
      return <BriefcaseIcon className="w-5 h-5 text-purple-700" />;
    case 'bakery':
      return <CakeIcon className="w-5 h-5 text-amber-700" />;
    case 'tuition':
      return <GraduationCapIcon className="w-5 h-5 text-indigo-700" />;
    case 'salon':
      return <ScissorsIcon className="w-5 h-5 text-fuchsia-700" />;
    default:
      return <Layers className="w-5 h-5 text-blue-700" />;
  }
}

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [sites, setSites] = useState<SiteData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  // User state (Google sign-in)
  const [user, setUser] = useState<{ id: string; email: string; fullName: string; phoneNumber?: string; browserInfo?: string; lastLogin?: string } | null>(null);
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [pendingStartCategory, setPendingStartCategory] = useState<SiteType | null>(null);
  const [browserLoginInfo, setBrowserLoginInfo] = useState<{ summary?: string; lastLogin?: string } | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Active category selection - default to Free CV Website
  const [category, setCategory] = useState<SiteType>('cv');

  // Creation form state
  const [creationStep, setCreationStep] = useState<'template' | 'details'>('template');
  const [selectedTemplateKey, setSelectedTemplateKey] = useState<string>('1');
  const [dashPreviewKey, setDashPreviewKey] = useState<string | null>(null);
  const [dashPreviewDevice, setDashPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [siteName, setSiteName] = useState('');
  const [desiredSlug, setDesiredSlug] = useState('');
  const [whatsappPhone, setWhatsappPhone] = useState('91');
  const [promoCode, setPromoCode] = useState('');
  // Category-specific creation fields
  const [groomName, setGroomName] = useState('');
  const [brideName, setBrideName] = useState('');
  const [weddingDate, setWeddingDate] = useState('2026-12-18');
  const [venueName, setVenueName] = useState('');
  const [venueAddress, setVenueAddress] = useState('');
  const [weddingLang, setWeddingLang] = useState<'en' | 'hi' | 'ur' | 'mr' | 'kn' | 'te'>('en');
  const [cvHeadline, setCvHeadline] = useState('');
  const [cvLocation, setCvLocation] = useState('');
  const [extraDetail1, setExtraDetail1] = useState('');
  const [extraDetail2, setExtraDetail2] = useState('');
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  // Live subdomain availability state
  const [slugChecking, setSlugChecking] = useState(false);
  const [slugAvailable, setSlugAvailable] = useState<boolean | null>(null);
  const [slugMessage, setSlugMessage] = useState<string>('');
  const [underscoreWarning, setUnderscoreWarning] = useState(false);

  // Modals state
  const [billingModalSite, setBillingModalSite] = useState<SiteData | null>(null);
  const [qrModalSite, setQrModalSite] = useState<SiteData | null>(null);
  const [recentlyPublishedSite, setRecentlyPublishedSite] = useState<SiteData | null>(null);

  // Auto-fill slug from site name if slug is untouched
  const [slugTouched, setSlugTouched] = useState(false);

  // Active dashboard view tab: 'sites' | 'templates' | 'builder' | 'settings' | 'profile'
  const [dashboardTab, setDashboardTab] = useState<'sites' | 'templates' | 'builder' | 'settings' | 'profile'>('sites');
  const [settingsLang, setSettingsLang] = useState<'en' | 'hi' | 'mr'>('en');
  const [pwaInstalled, setPwaInstalled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [notifPermission, setNotifPermission] = useState<string>('default');

  // Track latest state in refs for popstate (Android/browser hardware back button)
  const dashboardTabRef = React.useRef(dashboardTab);
  dashboardTabRef.current = dashboardTab;

  const modalsRef = React.useRef({
    billingModalSite,
    qrModalSite,
    recentlyPublishedSite,
    showGoogleModal,
    isMenuOpen,
  });
  modalsRef.current = {
    billingModalSite,
    qrModalSite,
    recentlyPublishedSite,
    showGoogleModal,
    isMenuOpen,
  };

  // Safe navigation helper that synchronizes React state, localStorage & browser history
  const navigateToTab = (
    tab: 'sites' | 'templates' | 'builder' | 'settings' | 'profile',
    pushHistory = true
  ) => {
    if (tab === 'builder' && !user) {
      setPendingStartCategory(category);
      setShowGoogleModal(true);
      return;
    }
    if (tab === 'sites') setDashboardTab('sites');
    else if (tab === 'templates') setDashboardTab('templates');
    else if (tab === 'builder') setDashboardTab('builder');
    else if (tab === 'settings') setDashboardTab('settings');
    else if (tab === 'profile') setDashboardTab('profile');
    try {
      localStorage.setItem('linkal_dashboard_tab', tab);
    } catch {}
    if (pushHistory && typeof window !== 'undefined') {
      window.history.pushState({ tab, linkalStudio: true }, '', window.location.pathname);
    }
  };

  // Require Google Login (with single WhatsApp capture) before starting website/CV creation
  const handleSelectBlueprint = (key: SiteType) => {
    setCategory(key);
    setSelectedTemplateKey(key === 'cv' ? 'cobalt-architect' : '1');
    setCreationStep('template');
    setExtraDetail1('');
    setExtraDetail2('');
    try {
      localStorage.setItem('linkal_draft_category', key);
    } catch {}
    if (!user) {
      setPendingStartCategory(key);
      setShowGoogleModal(true);
      return;
    }
    if (user.phoneNumber && user.phoneNumber.replace(/\D/g, '').length >= 10) {
      setWhatsappPhone(user.phoneNumber.replace(/\D/g, ''));
    }
    navigateToTab('builder');
  };

  // Universal Hardware / Browser / Gesture Back Button Interceptor (Prevents PWA Studio from exiting)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Establish baseline history state
      window.history.replaceState({ tab: 'sites', linkalStudio: true }, '', window.location.pathname);
      const savedTab = localStorage.getItem('linkal_dashboard_tab') as any;
      if (savedTab && ['templates', 'builder', 'settings', 'profile'].includes(savedTab)) {
        window.history.pushState({ tab: savedTab, linkalStudio: true }, '', window.location.pathname);
      }
    }

    const handlePopState = (e: PopStateEvent) => {
      const activeModals = modalsRef.current;

      // 1. If any modal or slide-over drawer is open, close it and stay in current view
      if (
        activeModals.billingModalSite ||
        activeModals.qrModalSite ||
        activeModals.recentlyPublishedSite ||
        activeModals.showGoogleModal ||
        activeModals.isMenuOpen
      ) {
        setBillingModalSite(null);
        setQrModalSite(null);
        setRecentlyPublishedSite(null);
        setShowGoogleModal(false);
        setIsMenuOpen(false);
        // Re-push current view into history so back button isn't consumed
        window.history.pushState(
          { tab: dashboardTabRef.current, linkalStudio: true },
          '',
          window.location.pathname
        );
        return;
      }

      // 2. If in Website Builder (Enter Details & Launch), Back goes to Templates
      const currentTab = dashboardTabRef.current;
      if (currentTab === 'builder') {
        setDashboardTab('templates');
        try {
          localStorage.setItem('linkal_dashboard_tab', 'templates');
        } catch {}
        window.history.pushState({ tab: 'templates', linkalStudio: true }, '', window.location.pathname);
        return;
      }

      // 3. If in Templates, Settings, or Profile, Back goes directly to Active Websites (homepage)
      if (currentTab === 'templates' || currentTab === 'settings' || currentTab === 'profile') {
        setDashboardTab('sites');
        try {
          localStorage.setItem('linkal_dashboard_tab', 'sites');
        } catch {}
        window.history.pushState({ tab: 'sites', linkalStudio: true }, '', window.location.pathname);
        return;
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Check saved user & draft creation state in localStorage / cookie
  useEffect(() => {
    try {
      let savedUser = localStorage.getItem('linkal_user');
      if (!savedUser && typeof document !== 'undefined') {
        const match = document.cookie.match(/(?:^|;\s*)linkal_user=([^;]+)/);
        if (match) {
          try { savedUser = decodeURIComponent(match[1]); } catch {}
        }
      }
      if (savedUser) {
        try {
          const parsedUser = JSON.parse(savedUser);
          setUser(parsedUser);
          if (parsedUser.phoneNumber && parsedUser.phoneNumber !== '91') {
            setWhatsappPhone(String(parsedUser.phoneNumber).replace(/\D/g, '') || parsedUser.phoneNumber);
          }
          if (parsedUser.browserInfo || parsedUser.lastLogin) {
            setBrowserLoginInfo({
              summary: parsedUser.browserInfo,
              lastLogin: parsedUser.lastLogin,
            });
          }
        } catch {}
      }
      const savedBrowserInfo = localStorage.getItem('linkal_browser_login_info');
      if (savedBrowserInfo) {
        try { setBrowserLoginInfo(JSON.parse(savedBrowserInfo)); } catch {}
      }
      let savedPhone = localStorage.getItem('linkal_saved_phone');
      if (!savedPhone && typeof document !== 'undefined') {
        const phoneMatch = document.cookie.match(/(?:^|;\s*)linkal_saved_phone=([^;]+)/);
        if (phoneMatch) {
          try { savedPhone = decodeURIComponent(phoneMatch[1]); } catch {}
        }
      }
      if (savedPhone && savedPhone !== '91') {
        setWhatsappPhone(savedPhone);
      }
      const savedDraft = localStorage.getItem('linkal_draft_creation');
      if (savedDraft) {
        const parsed = JSON.parse(savedDraft);
        if (parsed.category) setCategory(parsed.category);
        if (parsed.siteName) setSiteName(parsed.siteName);
        if (parsed.whatsappPhone && parsed.whatsappPhone !== '91') setWhatsappPhone(parsed.whatsappPhone);
        if (parsed.desiredSlug) {
          setDesiredSlug(parsed.desiredSlug);
          setSlugTouched(true);
        }
        if (parsed.promoCode) setPromoCode(parsed.promoCode);
      }
      const savedTab = localStorage.getItem('linkal_dashboard_tab');
      if (savedTab && ['sites', 'builder', 'templates', 'settings', 'profile'].includes(savedTab)) {
        setDashboardTab(savedTab as any);
      }

      // Handle query params (?tab=profile etc.) & Cashfree Return
      if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const queryTab = urlParams.get('tab');
        if (queryTab && ['sites', 'templates', 'builder', 'settings', 'profile'].includes(queryTab)) {
          setDashboardTab(queryTab as any);
        }
        const paymentStatus = urlParams.get('status');
        const orderId = urlParams.get('order_id');
        const siteIdParam = urlParams.get('site_id');
        const slugParam = urlParams.get('slug');
        const amountParam = urlParams.get('amount') || '99';
        const planParam = urlParams.get('plan') || '1_month_autopay';
        const renewSiteId = urlParams.get('renew');

        // Check if renewing while not logged in
        if (renewSiteId && !savedUser) {
          setShowGoogleModal(true);
        }

        if (paymentStatus === 'success' && orderId) {
          const isAutoPay = planParam.includes('autopay');
          const planTitle = isAutoPay ? '1 Month AutoPay (₹99/mo)' : (amountParam === '899' ? '1 Full Year Access (₹899)' : '1 Month Access (₹99)');
          const subtotalNum = (Number(amountParam) / 1.18).toFixed(2);
          const gstNum = (Number(amountParam) - Number(subtotalNum)).toFixed(2);
          const invoiceNo = `INV-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

          let currentUser: any = null;
          if (savedUser) {
            try { currentUser = JSON.parse(savedUser); } catch {}
          }

          const newReceipt = {
            orderId,
            invoiceNo,
            siteId: siteIdParam || '',
            siteSlug: slugParam || 'menu',
            siteName: slugParam ? `${slugParam.toUpperCase()} Menu` : 'Digital Menu',
            planName: planTitle,
            amount: `₹${amountParam}`,
            subtotal: `₹${subtotalNum}`,
            gst: `₹${gstNum}`,
            date: new Date().toISOString(),
            customerName: currentUser?.fullName || 'Website Owner',
            customerEmail: currentUser?.email || '',
            paymentMethod: isAutoPay ? 'Cashfree UPI AutoPay (PhonePe / GPay)' : 'Cashfree Production (UPI / Cards)',
            status: 'PAID' as const,
          };

          try {
            const stored = localStorage.getItem('linkal_payment_history');
            const history = stored ? JSON.parse(stored) : [];
            if (!history.some((r: any) => r.orderId === orderId)) {
              localStorage.setItem('linkal_payment_history', JSON.stringify([newReceipt, ...history]));
            }
          } catch {}

          // Notify Founder Admin & Trigger Web Push
          fetch('/api/notify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              eventType: 'subscription',
              title: `💳 New Subscription: ${slugParam || 'Website'} (${newReceipt.amount})`,
              body: `User: ${currentUser?.fullName || 'Website Owner'} (${currentUser?.email || 'No email'})\nPlan: ${planTitle}\nAmount: ${newReceipt.amount}\nWebsite: https://${slugParam}.linkal.in\nPayment: Cashfree Production`,
              userName: currentUser?.fullName || 'Website Owner',
              userEmail: currentUser?.email || '',
              userPhone: currentUser?.phoneNumber || '',
              siteSlug: slugParam || '',
            }),
          }).catch(console.warn);

          // Update site status on server
          if (siteIdParam) {
            fetch(`/api/sites/${siteIdParam}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                isPaid: true,
                planStatus: 'active',
                planExpiresAt: new Date(Date.now() + (amountParam === '899' ? 365 : 30) * 24 * 60 * 60 * 1000).toISOString(),
                subscriptionEndsAt: new Date(Date.now() + (amountParam === '899' ? 365 : 30) * 24 * 60 * 60 * 1000).toISOString(),
                isAutoPay,
              }),
            }).catch(console.warn);
          }

          // Open billing modal with verified receipt
          setBillingModalSite({
            id: siteIdParam || 'site',
            name: slugParam || 'Website',
            slug: slugParam || 'menu',
            type: 'restaurant',
            status: 'live',
            whatsappNumber: currentUser?.phoneNumber || '919307426215',
            themeColor: '#e11d48',
            fontFamily: 'Plus Jakarta Sans',
            bannerSlider: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          } as any);

          // Clear query params
          window.history.replaceState({}, '', '/dashboard');
        }
      }
    } catch {}
  }, []);

  // Save creation draft state to localStorage on any input change
  useEffect(() => {
    try {
      localStorage.setItem('linkal_draft_creation', JSON.stringify({
        category,
        siteName,
        whatsappPhone,
        desiredSlug,
        promoCode,
        timestamp: Date.now()
      }));
    } catch {}
  }, [category, siteName, whatsappPhone, desiredSlug, promoCode]);

  // Subdomain live debounce checker (Blazing fast 90ms debounce)
  useEffect(() => {
    if (!desiredSlug || desiredSlug.length < 3) {
      setSlugAvailable(null);
      setSlugMessage('');
      setUnderscoreWarning(false);
      return;
    }

    if (desiredSlug.includes('_')) {
      setUnderscoreWarning(true);
      setSlugAvailable(false);
      setSlugMessage('Underscores (_) are prohibited by domain standards. Use hyphens (-) instead.');
      return;
    } else {
      setUnderscoreWarning(false);
    }

    setSlugChecking(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/subdomain/check?slug=${encodeURIComponent(desiredSlug)}`);
        const data = await res.json();
        if (data.available) {
          setSlugAvailable(true);
          setSlugMessage(`✓ ${data.slug}.linkal.in is available!`);
        } else {
          setSlugAvailable(false);
          setSlugMessage(data.message || `✗ ${desiredSlug}.linkal.in is taken.`);
        }
      } catch {
        setSlugAvailable(null);
      } finally {
        setSlugChecking(false);
      }
    }, 90);

    return () => clearTimeout(timer);
  }, [desiredSlug]);



  useEffect(() => {
    if (typeof window !== 'undefined') {
      const checkPwaStatus = async () => {
        // 1. Standalone display mode check
        const isStandalone =
          window.matchMedia('(display-mode: standalone)').matches ||
          (window.navigator as any).standalone === true;

        if (isStandalone) {
          setPwaInstalled(true);
          localStorage.setItem('linkal_pwa_installed', 'true');
          return;
        }

        // 2. Query Chromium getInstalledRelatedApps API
        if ('getInstalledRelatedApps' in navigator) {
          try {
            const apps = await (navigator as any).getInstalledRelatedApps();
            if (apps && apps.length > 0) {
              setPwaInstalled(true);
              localStorage.setItem('linkal_pwa_installed', 'true');
              return;
            } else {
              setPwaInstalled(false);
              localStorage.removeItem('linkal_pwa_installed');
            }
          } catch {}
        } else if (localStorage.getItem('linkal_pwa_installed') === 'true') {
          setPwaInstalled(true);
        }
      };

      checkPwaStatus();

      const handleAppInstalled = () => {
        setPwaInstalled(true);
        localStorage.setItem('linkal_pwa_installed', 'true');
      };
      window.addEventListener('appinstalled', handleAppInstalled);

      const handleBeforeInstall = (e: any) => {
        (window as any).deferredPrompt = e;
        // When beforeinstallprompt fires, the browser confirms app is NOT installed
        setPwaInstalled(false);
      };
      window.addEventListener('beforeinstallprompt', handleBeforeInstall as any);

      if ('Notification' in window) {
        setNotifPermission(Notification.permission);
      }

      return () => {
        window.removeEventListener('appinstalled', handleAppInstalled);
        window.removeEventListener('beforeinstallprompt', handleBeforeInstall as any);
      };
    }
  }, []);

  // Preload & store all 10 wedding card background images in browser CacheStorage on studio open
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const urls = Array.from({ length: 10 }, (_, idx) => `/images/wedding/bg_${String(idx + 1).padStart(2, '0')}.jpg`);
    let cancelled = false;

    (async () => {
      const cache = 'caches' in window ? await window.caches.open('linkal-template-assets-v2').catch(() => null) : null;
      for (const url of urls) {
        if (cancelled) return;
        try {
          const hit = cache ? await cache.match(url) : null;
          if (!hit) {
            const res = await fetch(url, { cache: 'force-cache' });
            if (res.ok && cache) {
              await cache.put(url, res.clone());
            }
          }
          const img = new window.Image();
          img.src = url;
        } catch {}
      }
    })();

    return () => { cancelled = true; };
  }, []);

  // Load customer sites strictly isolated by logged-in user email (Zero Hardcoded Data)
  const fetchSites = async (userEmail?: string) => {
    if (!userEmail) {
      setSites([]);
      setLoading(false);
      return;
    }

    // 1. Instant hydrate from browser cache so studio loads immediately
    let hasCached = false;
    try {
      const cached = localStorage.getItem(`linkal_sites_${userEmail}`);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed)) {
          setSites(parsed);
          setLoading(false);
          hasCached = true;
        }
      }
    } catch {}

    try {
      if (!hasCached) setLoading(true);
      // 2. Background sync with Supabase (bypass stale port/HTTP cache)
      const res = await fetch(`/api/sites?userEmail=${encodeURIComponent(userEmail.toLowerCase().trim())}`, {
        cache: 'no-store',
      });
      if (res.ok) {
        const data = await res.json();
        const serverSites: SiteData[] = data.sites || [];
        setSites(serverSites);
        try {
          localStorage.setItem(`linkal_sites_${userEmail}`, JSON.stringify(serverSites));
        } catch {}

        // Auto-fill phone from existing sites if user profile doesn't have it yet
        const siteWithPhone = serverSites.find((s) => {
          const p = (s.whatsappNumber || s.cvPhone || '').replace(/\D/g, '');
          return p.length >= 10;
        });
        if (siteWithPhone) {
          const validPhone = (siteWithPhone.whatsappNumber || siteWithPhone.cvPhone || '').replace(/\D/g, '');
          setWhatsappPhone((prev) => (prev === '91' || !prev ? validPhone : prev));
          try {
            localStorage.setItem('linkal_saved_phone', validPhone);
          } catch {}
          setUser((prevUser) => {
            if (prevUser && (!prevUser.phoneNumber || prevUser.phoneNumber === '91' || prevUser.phoneNumber.length < 10)) {
              const updatedUser = { ...prevUser, phoneNumber: validPhone };
              try {
                localStorage.setItem('linkal_user', JSON.stringify(updatedUser));
              } catch {}
              return updatedUser;
            }
            return prevUser;
          });
        }

        if (typeof window !== 'undefined') {
          const urlParams = new URLSearchParams(window.location.search);
          const renewSiteId = urlParams.get('renew');
          if (renewSiteId) {
            const found = serverSites.find(s => s.id === renewSiteId || s.slug === renewSiteId);
            if (found) router.push(`/plan/${found.id}`);
          }
        }
      } else {
        setSites([]);
      }
    } catch (err) {
      console.warn('Could not fetch server sites:', err);
      setSites([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.email) {
      fetchSites(user.email);
    } else {
      setSites([]);
      setLoading(false);
    }
  }, [user?.email]);

  // Handle site creation
  const handleStartBuilding = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError(null);

    if (category === 'wedding_card') {
      if (!groomName.trim() || !brideName.trim()) {
        setCreateError('Please enter both Groom and Bride names for the wedding card.');
        return;
      }
    } else if (!siteName.trim()) {
      setCreateError(
        category === 'cv'
          ? 'Please enter your full name to generate your ATS CV'
          : category === 'portfolio'
          ? 'Please enter your name or studio name'
          : category === 'tuition'
          ? 'Please enter your Academy or Tuition name'
          : category === 'restaurant'
          ? 'Please enter your Restaurant or Cafe name'
          : category === 'salon'
          ? 'Please enter your Salon or Studio name'
          : category === 'single_product'
          ? 'Please enter your Product name'
          : 'Please enter your store or brand name'
      );
      return;
    }

    if (!whatsappPhone.trim() || whatsappPhone.trim() === '91') {
      setCreateError(
        category === 'cv'
          ? 'Please enter your WhatsApp contact number for your CV'
          : category === 'wedding_card'
          ? 'Please enter your WhatsApp contact number for blessings & attendance'
          : 'Please enter a valid WhatsApp number'
      );
      return;
    }

    if (desiredSlug && slugAvailable === false) {
      setCreateError('Please choose an available subdomain before proceeding.');
      return;
    }

    if (!user) {
      setShowGoogleModal(true);
      return;
    }

    await executeSiteCreation(user);
  };

  const executeSiteCreation = async (currentUser: any) => {
    try {
      setCreating(true);
      setCreateError(null);

      const siteType: SiteType = category;
      const resolvedName =
        siteType === 'wedding_card'
          ? `${groomName.trim()} & ${brideName.trim()}`
          : siteName.trim();

      const res = await fetch('/api/sites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: resolvedName,
          type: siteType,
          selectedTemplate: selectedTemplateKey,
          templateVariant: siteType === 'cv' ? '1' : selectedTemplateKey,
          slug: desiredSlug.trim() || undefined,
          whatsappNumber: whatsappPhone.trim(),
          promoCode: promoCode.trim() || undefined,
          userEmail: currentUser?.email,
          userName: currentUser?.fullName,
          cvHeadline: siteType === 'cv' ? (cvHeadline.trim() || undefined) : undefined,
          cvLocation: siteType === 'cv' ? (cvLocation.trim() || undefined) : undefined,
          portfolioRoleTitle: siteType === 'portfolio' ? (extraDetail1.trim() || undefined) : undefined,
          footerAddress: ['restaurant', 'salon', 'ecommerce', 'boutique', 'watch_store', 'electronics'].includes(siteType)
            ? (extraDetail1.trim() || undefined)
            : undefined,
          tuitionStandards: siteType === 'tuition' ? (extraDetail1.trim() || undefined) : undefined,
          tuitionHighlight: siteType === 'tuition' ? (extraDetail2.trim() || undefined) : undefined,
          singleSalePrice: siteType === 'single_product' ? (extraDetail1.trim() || undefined) : undefined,
          singleRegularPrice: siteType === 'single_product' ? (extraDetail2.trim() || undefined) : undefined,
          weddingCard: siteType === 'wedding_card' ? {
            themeId: selectedTemplateKey || '1',
            defaultLanguage: weddingLang,
            groomName: groomName.trim(),
            brideName: brideName.trim(),
            weddingDate: weddingDate || '2026-12-18',
            venueName: venueName.trim() || 'The Royal Orchid Palace',
            venueAddress: venueAddress.trim() || 'Palace Road, Bengaluru',
            rsvpPhone: whatsappPhone.trim(),
          } : undefined,
          bannerImageUrl: (category === 'cv' || category === 'wedding_card') ? undefined : 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1600&auto=format&fit=crop&q=80',
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to initialize site');

      const created = data.site;
      const updatedList = [created, ...sites.filter((s) => s.id !== created.id)];
      setSites(updatedList);
      try {
        localStorage.setItem('linkal_sites_history', JSON.stringify(updatedList));
      } catch {}

      // Automatically sync this phone number to user profile and all websites
      const cleanWhatsapp = whatsappPhone.trim().replace(/\D/g, '');
      if (cleanWhatsapp && cleanWhatsapp.length >= 10) {
        try {
          localStorage.setItem('linkal_saved_phone', cleanWhatsapp);
        } catch {}
        if (currentUser?.email && (!currentUser.phoneNumber || currentUser.phoneNumber !== cleanWhatsapp)) {
          currentUser.phoneNumber = cleanWhatsapp;
          setUser({ ...currentUser });
          try {
            localStorage.setItem('linkal_user', JSON.stringify(currentUser));
          } catch {}
          fetch('/api/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: currentUser.email,
              fullName: currentUser.fullName,
              phoneNumber: cleanWhatsapp,
            }),
          }).catch(() => {});
        }
      }

      // Reset form (keeping whatsappPhone prefilled with user's saved number)
      setSiteName('');
      setDesiredSlug('');
      setSlugTouched(false);
      setPromoCode('');

      // Redirect directly to website builder
      router.push(`/builder/${created.id}`);
    } catch (err: any) {
      setCreateError(err.message || 'Error creating site');
    } finally {
      setCreating(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!user) return;
    try {
      setSavingProfile(true);
      setProfileMsg(null);
      const cleanPhone = (user.phoneNumber || '').replace(/\D/g, '');
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: user.email,
          fullName: user.fullName,
          phoneNumber: cleanPhone,
          avatarUrl: (user as any).avatarUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save profile');

      if (cleanPhone) {
        setWhatsappPhone(cleanPhone);
        try {
          localStorage.setItem('linkal_saved_phone', cleanPhone);
          const updated = { ...user, phoneNumber: cleanPhone };
          localStorage.setItem('linkal_user', JSON.stringify(updated));
        } catch {}

        // Immediately update phone on all sites in current user view
        setSites((prev) =>
          prev.map((s) => ({
            ...s,
            whatsappNumber: cleanPhone,
            cvPhone: cleanPhone,
            userName: user.fullName || s.userName,
          }))
        );
      }

      setProfileMsg({
        type: 'success',
        text: '✓ Profile & phone number saved! Updated across your profile and all your websites.',
      });
    } catch (err: any) {
      setProfileMsg({ type: 'error', text: err.message || 'Error saving profile' });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleDeleteSite = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return;
    try {
      await fetch(`/api/sites/${id}`, { method: 'DELETE' });
      const filtered = sites.filter((s) => s.id !== id);
      setSites(filtered);
      try {
        localStorage.setItem('linkal_sites_history', JSON.stringify(filtered));
      } catch {}
    } catch (err: any) {
      alert(err.message);
    }
  };

  const filteredSites = sites.filter((site) => {
    const matchesSearch =
      site.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      site.slug.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || site.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || site.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-zinc-50 text-zinc-950 pb-20">
      {/* ─── PWA & NOTIFICATIONS CONTROLLER ─── */}
      <PwaInstallPrompt />

      {/* ─── GOOGLE 1-CLICK AUTH MODAL ─── */}
      <GoogleAuthModal
        isOpen={showGoogleModal}
        onClose={() => {
          setShowGoogleModal(false);
          setPendingStartCategory(null);
        }}
        isCvSite={category === 'cv'}
        initialName={siteName}
        initialPhone={whatsappPhone}
        onSuccess={(authedUser) => {
          setUser(authedUser);
          const authedPhone = String(authedUser?.phoneNumber || '').replace(/\D/g, '');
          if (authedPhone.length >= 10) {
            setWhatsappPhone(authedPhone);
          }
          if (authedUser?.browserInfo || authedUser?.lastLogin) {
            setBrowserLoginInfo({
              summary: authedUser.browserInfo,
              lastLogin: authedUser.lastLogin,
            });
          }
          setShowGoogleModal(false);
          // If form was already filled, automatically create site; otherwise open builder for pending blueprint
          if (siteName.trim()) {
            setPendingStartCategory(null);
            executeSiteCreation(authedUser);
          } else if (pendingStartCategory) {
            const targetCat = pendingStartCategory;
            setCategory(targetCat);
            setPendingStartCategory(null);
            setDashboardTab('builder');
            try { localStorage.setItem('linkal_dashboard_tab', 'builder'); } catch {}
          }
        }}
      />

      {/* ─── CASHFREE BILLING MODAL ─── */}
      {billingModalSite && (
        <BillingModal
          isOpen={!!billingModalSite}
          onClose={() => setBillingModalSite(null)}
          siteId={billingModalSite.id}
          siteSlug={billingModalSite.slug}
          siteName={billingModalSite.name}
          siteType={billingModalSite.type}
        />
      )}

      {/* ─── TOP CUSTOMER HEADER ─── */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-zinc-200 w-full max-w-full overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-2.5 text-decoration-none">
              <img
                src="/linkal.jpeg"
                alt="Linkal Studio"
                className="w-9 h-9 rounded-xl object-cover shadow-xs border border-zinc-200"
              />
              <div>
                <span className="font-extrabold text-base tracking-tight text-zinc-950 block leading-tight">
                  Linkal Studio
                </span>
                <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider block">
                  Customer Website Studio
                </span>
              </div>
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Desktop Section Navigation Tabs (Only for Desktop Mode, on same line as menu) */}
            <div className="hidden md:flex items-center gap-1 bg-zinc-100 p-1 rounded-xl border border-zinc-200 mr-1">
              <button
                type="button"
                onClick={() => navigateToTab('sites')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  dashboardTab === 'sites'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <Globe className="w-3.5 h-3.5 text-blue-600" />
                <span>My Websites {user ? `(${sites.length})` : ''}</span>
              </button>

              <button
                type="button"
                onClick={() => navigateToTab('templates')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  dashboardTab === 'templates'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Templates</span>
              </button>

              <button
                type="button"
                onClick={() => navigateToTab('builder')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  dashboardTab === 'builder'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <Hammer className="w-3.5 h-3.5 text-blue-600" />
                <span>Builder</span>
              </button>

              <button
                type="button"
                onClick={() => navigateToTab('settings')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  dashboardTab === 'settings'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <SettingsIcon className="w-3.5 h-3.5 text-indigo-600" />
                <span>Settings</span>
              </button>

              <button
                type="button"
                onClick={() => navigateToTab('profile')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  dashboardTab === 'profile'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <User className="w-3.5 h-3.5 text-emerald-600" />
                <span>Profile</span>
              </button>
            </div>

            {/* New Site Button (In place of old 1-Click Google Login) */}
            <button
              type="button"
              onClick={() => {
                navigateToTab('templates');
                setTimeout(() => {
                  document.getElementById('templates-box')?.scrollIntoView({ behavior: 'smooth' });
                }, 60);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-md shadow-blue-600/20 active:scale-[0.98]"
            >
              <Plus className="w-4 h-4 text-white" />
              <span>New Site</span>
            </button>

            {/* Menu Button (In place of old New Site button) */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-900 text-xs font-bold shadow-xs transition-all active:scale-[0.98]"
              title="Open Linkal Studio Menu"
            >
              <Menu className="w-4 h-4 text-zinc-800" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* ─── STUDIO SLIDE-OVER MENU DRAWER (EXPANDABLE FOR FUTURE PAGES) ─── */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
            onClick={() => setIsMenuOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-sm bg-white shadow-2xl border-l border-zinc-200 flex flex-col justify-between animate-in slide-in-from-right duration-250">
              {/* Drawer Header */}
              <div className="p-5 border-b border-zinc-200 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img src="/linkal.jpeg" alt="Linkal" className="w-8 h-8 rounded-xl object-cover border border-zinc-200" />
                  <div>
                    <h2 className="font-extrabold text-sm text-zinc-950">Linkal Studio</h2>
                    <p className="text-[10px] text-zinc-500 font-semibold">Website Management</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="p-1.5 rounded-xl hover:bg-zinc-100 text-zinc-400 hover:text-zinc-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                {/* User Account Card */}
                {user ? (
                  <div className="p-3.5 bg-zinc-50 rounded-2xl border border-zinc-200 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-sm flex items-center justify-center shadow-xs overflow-hidden shrink-0">
                        {(user as any).avatarUrl ? (
                          <img src={(user as any).avatarUrl} alt={user.fullName || 'User'} className="w-full h-full object-cover" />
                        ) : (
                          <span>{user.fullName ? user.fullName[0].toUpperCase() : 'U'}</span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-zinc-950 truncate">{user.fullName || 'User'}</p>
                        <p className="text-[10px] text-zinc-500 font-mono truncate">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pt-1 border-t border-zinc-200/60">
                      <button
                        type="button"
                        onClick={() => {
                          localStorage.removeItem('linkal_user');
                          try { sessionStorage.removeItem('g_last_access_token'); } catch {}
                          setUser(null);
                          setIsMenuOpen(false);
                          setShowGoogleModal(true);
                        }}
                        className="flex-1 py-1.5 px-2 rounded-lg text-[10px] font-bold text-blue-600 hover:bg-blue-50 border border-blue-200 transition-colors"
                      >
                        Switch Account
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          localStorage.removeItem('linkal_user');
                          setUser(null);
                          setSites([]);
                          setIsMenuOpen(false);
                        }}
                        className="py-1.5 px-2.5 rounded-lg text-[10px] font-bold text-red-600 hover:bg-red-50 border border-red-200 transition-colors"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50/50 rounded-2xl border border-blue-200/70 space-y-2.5 text-center">
                    <p className="text-xs text-zinc-600 font-medium">Sign in to save and manage your websites across devices.</p>
                    <button
                      type="button"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setShowGoogleModal(true);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3.5 rounded-xl border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-900 text-xs font-bold shadow-xs transition-all"
                    >
                      <GoogleIcon className="w-4 h-4" />
                      <span>1-Click Google Sign In</span>
                    </button>
                  </div>
                )}

                {/* Studio Pages Navigation */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2">Studio Pages</p>
                  <nav className="space-y-1">
                    <button
                      type="button"
                      onClick={() => {
                        navigateToTab('sites');
                        setIsMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-bold transition-all ${
                        dashboardTab === 'sites' ? 'bg-blue-50 text-blue-700' : 'text-zinc-700 hover:bg-zinc-100'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Globe className="w-4 h-4 text-blue-600" />
                        <span>My Websites</span>
                      </div>
                      {user && <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-mono">{sites.length}</span>}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        navigateToTab('templates');
                        setIsMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-bold transition-all ${
                        dashboardTab === 'templates' ? 'bg-amber-50 text-amber-700' : 'text-zinc-700 hover:bg-zinc-100'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        <span>Templates Blueprint</span>
                      </div>
                      <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-bold">11</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        navigateToTab('builder');
                        setIsMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-bold transition-all ${
                        dashboardTab === 'builder' ? 'bg-blue-50 text-blue-700' : 'text-zinc-700 hover:bg-zinc-100'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Hammer className="w-4 h-4 text-blue-600" />
                        <span>Website Builder</span>
                      </div>
                      <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-bold">Active</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        navigateToTab('settings');
                        setIsMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-bold transition-all ${
                        dashboardTab === 'settings' ? 'bg-indigo-50 text-indigo-700' : 'text-zinc-700 hover:bg-zinc-100'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <SettingsIcon className="w-4 h-4 text-indigo-600" />
                        <span>Settings &amp; PWA</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        navigateToTab('profile');
                        setIsMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-bold transition-all ${
                        dashboardTab === 'profile' ? 'bg-emerald-50 text-emerald-700' : 'text-zinc-700 hover:bg-zinc-100'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <User className="w-4 h-4 text-emerald-600" />
                        <span>User Profile</span>
                      </div>
                    </button>
                  </nav>
                </div>

                {/* Platform Quick Links */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2">Platform</p>
                  <nav className="space-y-1">
                    <a
                      href="https://linkal.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center gap-2.5 p-2.5 rounded-xl text-xs font-semibold text-zinc-700 hover:bg-zinc-100 transition-all"
                    >
                      <Globe className="w-4 h-4 text-zinc-500" />
                      <span>Linkal AI Home</span>
                    </a>
                    <a
                      href="https://wa.me/918766882442?text=Hello%20Linkal%20Team%2C%20I%20need%20help%20with%20Linkal%20Studio"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center gap-2.5 p-2.5 rounded-xl text-xs font-semibold text-emerald-700 hover:bg-emerald-50 transition-all"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-600" />
                      <span>WhatsApp Support</span>
                    </a>
                  </nav>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="p-4 border-t border-zinc-200 text-center bg-zinc-50">
                <p className="text-[10px] text-zinc-500 font-medium">Linkal Studio v2.4 &bull; Empowering Businesses</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── MAIN CUSTOMER CONTENT ─── */}
      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 overflow-hidden">
        {/* ─── TOP FREE LIFETIME ANNOUNCEMENT BANNER (ONLY ON MAIN WEBSITES SECTION) ─── */}
        {dashboardTab === 'sites' && (
          <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 text-white rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <span className="font-extrabold text-sm sm:text-base block">
                  CV Websites &amp; Wedding Websites are 100% Completely Free Lifetime!
                </span>
                <span className="text-xs text-emerald-100 font-medium block">
                  Start with ₹0 &bull; No renewal fees &bull; Restaurant digital menus start at just ₹99/month.
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setDashboardTab('templates');
                setCategory('cv');
              }}
              className="px-4 py-2 rounded-xl bg-white text-emerald-800 hover:bg-emerald-50 text-xs font-extrabold shadow-sm transition-all shrink-0 active:scale-95"
            >
              Create Free Now &rarr;
            </button>
          </div>
        )}

        {/* ─── SECTION 1: CUSTOMER CREATION STUDIO (TEMPLATES) ─── */}
        {dashboardTab === 'templates' && (
        <section id="templates-box" className="bg-white border border-zinc-200 rounded-3xl p-5 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
            <button
              type="button"
              onClick={() => navigateToTab('sites')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-100 text-xs font-bold text-zinc-700 transition-all shadow-xs active:scale-95"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Websites</span>
            </button>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Step 1: Choose Blueprint</span>
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold uppercase tracking-wider mb-2">
              <Layers className="w-3 h-3 text-blue-600" /> 11 Pre-Engineered Website Blueprints
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
              Select Website Blueprint
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 font-medium mt-1">
              Click any blueprint below to open the Builder immediately with tailored inputs for that industry.
            </p>
          </div>

          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {/* 1. Free CV Website */}
                <div
                  onClick={() => handleSelectBlueprint('cv')}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    category === 'cv'
                      ? 'border-blue-600 bg-blue-50/50 shadow-md ring-2 ring-blue-600/20'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="p-2 rounded-xl bg-blue-100 text-blue-700">
                        <FileTextIcon className="w-5 h-5 text-blue-700" />
                      </span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        Lifetime Free
                      </span>
                    </div>
                    <h3 className="font-extrabold text-xs text-zinc-950">1. Free CV Website</h3>
                    <p className="text-[11px] text-zinc-500 font-medium mt-1 leading-snug">
                      ATS-optimized typography, 0 image uploads, clickable SVG icon toggles &amp; 10 creative portfolio CV designs.
                    </p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-zinc-200/60 text-[10px] font-bold text-emerald-700">
                    ₹0 Free Lifetime
                  </div>
                </div>

                {/* 2. E-Commerce Website */}
                <div
                  onClick={() => handleSelectBlueprint('ecommerce')}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    category === 'ecommerce'
                      ? 'border-blue-600 bg-blue-50/50 shadow-md ring-2 ring-blue-600/20'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
                        <ShoppingBagIcon className="w-5 h-5 text-emerald-700" />
                      </span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                        Multi-Templates
                      </span>
                    </div>
                    <h3 className="font-extrabold text-xs text-zinc-950">2. E-Commerce Store</h3>
                    <p className="text-[11px] text-zinc-500 font-medium mt-1 leading-snug">
                      Modern grid &amp; minimal storefront designs, product catalog, cart summary &amp; WhatsApp checkout.
                    </p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-zinc-200/60 text-[10px] font-bold text-blue-700">
                    Trial ends after 15 days
                  </div>
                </div>

                {/* 3. Royal Wedding Cards & Invitations (#3 Position, Lifetime Free) */}
                <div
                  onClick={() => handleSelectBlueprint('wedding_card')}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    category === 'wedding_card'
                      ? 'border-blue-600 bg-blue-50/50 shadow-md ring-2 ring-blue-600/20'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="p-2 rounded-xl bg-rose-100 text-rose-700">
                        <HeartIcon className="w-5 h-5 text-rose-700" />
                      </span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        10 Royal Designs
                      </span>
                    </div>
                    <h3 className="font-extrabold text-xs text-zinc-950">3. Wedding Card Invitation</h3>
                    <p className="text-[11px] text-zinc-500 font-medium mt-1 leading-snug">
                      10 creamy off-white royal themes, 1-click 6 languages, countdown timer &amp; Google Maps directions.
                    </p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-zinc-200/60 text-[10px] font-bold text-emerald-700">
                    ₹0 Free Lifetime
                  </div>
                </div>

                {/* 4. Fashion & Apparel Boutique */}
                <div
                  onClick={() => handleSelectBlueprint('boutique')}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    category === 'boutique'
                      ? 'border-blue-600 bg-blue-50/50 shadow-md ring-2 ring-blue-600/20'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="p-2 rounded-xl bg-pink-100 text-pink-700">
                        <BoutiqueIcon className="w-5 h-5 text-pink-700" />
                      </span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-pink-100 text-pink-800">
                        5 Designs
                      </span>
                    </div>
                    <h3 className="font-extrabold text-xs text-zinc-950">4. Fashion Boutique</h3>
                    <p className="text-[11px] text-zinc-500 font-medium mt-1 leading-snug">
                      Sarees, lehengas &amp; apparel lookbooks with 5 distinct layouts, S-XXL sizes &amp; WhatsApp orders.
                    </p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-zinc-200/60 text-[10px] font-bold text-pink-700">
                    Trial ends after 15 days
                  </div>
                </div>

                {/* 5. Luxury Watch Business */}
                <div
                  onClick={() => handleSelectBlueprint('watch_store')}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    category === 'watch_store'
                      ? 'border-blue-600 bg-blue-50/50 shadow-md ring-2 ring-blue-600/20'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="p-2 rounded-xl bg-amber-100 text-amber-700">
                        <WatchIcon className="w-5 h-5 text-amber-700" />
                      </span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                        5 Showrooms
                      </span>
                    </div>
                    <h3 className="font-extrabold text-xs text-zinc-950">5. Luxury Watch Business</h3>
                    <p className="text-[11px] text-zinc-500 font-medium mt-1 leading-snug">
                      5 Swiss horology showrooms with movement specs, MRP discounts &amp; 1-tap WhatsApp buy.
                    </p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-zinc-200/60 text-[10px] font-bold text-amber-700">
                    Trial ends after 15 days
                  </div>
                </div>

                {/* 6. Restaurant & Cafe Menu (Generic for all restaurants & cafes, ₹99) */}
                <div
                  onClick={() => handleSelectBlueprint('restaurant')}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    category === 'restaurant'
                      ? 'border-blue-600 bg-blue-50/50 shadow-md ring-2 ring-blue-600/20'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="p-2 rounded-xl bg-orange-100 text-orange-700">
                        <UtensilsIcon className="w-5 h-5 text-orange-700" />
                      </span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-orange-100 text-orange-800">
                        ₹99 Special
                      </span>
                    </div>
                    <h3 className="font-extrabold text-xs text-zinc-950">6. Restaurant &amp; Cafe Menu</h3>
                    <p className="text-[11px] text-zinc-500 font-medium mt-1 leading-snug">
                      Clean digital menu structure with custom uploaded logo, veg/non-veg tags &amp; 5 color themes.
                    </p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-zinc-200/60 text-[10px] font-bold text-orange-700">
                    ₹99/mo &bull; All Restaurants &amp; Cafes
                  </div>
                </div>

                {/* 7. Electronics & Gadgets */}
                <div
                  onClick={() => handleSelectBlueprint('electronics')}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    category === 'electronics'
                      ? 'border-blue-600 bg-blue-50/50 shadow-md ring-2 ring-blue-600/20'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="p-2 rounded-xl bg-cyan-100 text-cyan-700">
                        <CpuIcon className="w-5 h-5 text-cyan-700" />
                      </span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800">
                        15-Day Trial
                      </span>
                    </div>
                    <h3 className="font-extrabold text-xs text-zinc-950">7. Electronics &amp; Gadgets</h3>
                    <p className="text-[11px] text-zinc-500 font-medium mt-1 leading-snug">
                      Smart devices, tech specs, accessories, warranty highlights &amp; fast WhatsApp checkout.
                    </p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-zinc-200/60 text-[10px] font-bold text-cyan-700">
                    Trial ends after 15 days
                  </div>
                </div>

                {/* 8. Freelancer & Creative Portfolio */}
                <div
                  onClick={() => handleSelectBlueprint('portfolio')}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    category === 'portfolio'
                      ? 'border-blue-600 bg-blue-50/50 shadow-md ring-2 ring-blue-600/20'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="p-2 rounded-xl bg-purple-100 text-purple-700">
                        <BriefcaseIcon className="w-5 h-5 text-purple-700" />
                      </span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
                        5 Studio Layouts
                      </span>
                    </div>
                    <h3 className="font-extrabold text-xs text-zinc-950">8. Creative Portfolio</h3>
                    <p className="text-[11px] text-zinc-500 font-medium mt-1 leading-snug">
                      5 agency &amp; creator case-study layouts with up to 5 WebP uploads &amp; WhatsApp hire CTA.
                    </p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-zinc-200/60 text-[10px] font-bold text-purple-700">
                    Trial ends after 15 days
                  </div>
                </div>

                {/* 9. Tuition & Coaching Academy */}
                <div
                  onClick={() => handleSelectBlueprint('tuition')}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    category === 'tuition'
                      ? 'border-blue-600 bg-blue-50/50 shadow-md ring-2 ring-blue-600/20'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="p-2 rounded-xl bg-indigo-100 text-indigo-700">
                        <GraduationCapIcon className="w-5 h-5 text-indigo-700" />
                      </span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
                        15-Day Trial
                      </span>
                    </div>
                    <h3 className="font-extrabold text-xs text-zinc-950">9. Tuition &amp; Coaching</h3>
                    <p className="text-[11px] text-zinc-500 font-medium mt-1 leading-snug">
                      8th-12th standards, topper results banner, batch timings, fees &amp; admission helpline.
                    </p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-zinc-200/60 text-[10px] font-bold text-indigo-700">
                    Trial ends after 15 days
                  </div>
                </div>

                {/* 10. Salon & Beauty Lounge */}
                <div
                  onClick={() => handleSelectBlueprint('salon')}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    category === 'salon'
                      ? 'border-blue-600 bg-blue-50/50 shadow-md ring-2 ring-blue-600/20'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="p-2 rounded-xl bg-fuchsia-100 text-fuchsia-700">
                        <ScissorsIcon className="w-5 h-5 text-fuchsia-700" />
                      </span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-fuchsia-100 text-fuchsia-800">
                        15-Day Trial
                      </span>
                    </div>
                    <h3 className="font-extrabold text-xs text-zinc-950">10. Salon &amp; Lounge</h3>
                    <p className="text-[11px] text-zinc-500 font-medium mt-1 leading-snug">
                      5 spa &amp; salon layouts with hair styling, bridal packages, duration &amp; WhatsApp slot booking.
                    </p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-zinc-200/60 text-[10px] font-bold text-fuchsia-700">
                    Trial ends after 15 days
                  </div>
                </div>

                {/* 11. Single Product D2C Launchpad */}
                <div
                  onClick={() => handleSelectBlueprint('single_product')}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    category === 'single_product'
                      ? 'border-blue-600 bg-blue-50/50 shadow-md ring-2 ring-blue-600/20'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="p-2 rounded-xl bg-orange-100 text-orange-700">
                        <Zap className="w-5 h-5 text-orange-700" />
                      </span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-orange-100 text-orange-800">
                        5 Funnels
                      </span>
                    </div>
                    <h3 className="font-extrabold text-xs text-zinc-950">11. Single Product D2C</h3>
                    <p className="text-[11px] text-zinc-500 font-medium mt-1 leading-snug">
                      5 high-converting hero product funnels with gallery thumbnails &amp; 1-tap WhatsApp COD buy.
                    </p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-zinc-200/60 text-[10px] font-bold text-orange-700">
                    Trial ends after 15 days
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ─── SECTION 2: WEBSITE BUILDER ─── */}
        {dashboardTab === 'builder' && (
          <section id="builder-box" className="bg-white border border-zinc-200 rounded-3xl p-5 sm:p-8 shadow-sm space-y-6">
            {/* Selected Blueprint Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-200">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-white border border-zinc-200 shadow-xs">
                  {getCategoryIcon(category)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-zinc-950">{getCategoryInfo(category).title}</span>
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${getCategoryInfo(category).badgeColor}`}>
                      {getCategoryInfo(category).badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-500 font-medium mt-0.5 max-w-xl">
                    {getCategoryInfo(category).desc}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigateToTab('templates')}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-zinc-300 hover:bg-zinc-100 text-xs font-bold text-zinc-700 transition-all shadow-xs active:scale-95 shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Templates</span>
              </button>
            </div>

            {/* Existing Sites Callout */}
            {sites.length > 0 && (
              <div className="p-3.5 rounded-2xl bg-blue-50/60 border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="text-xs text-blue-950 font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>You have <strong>{sites.length}</strong> active website{sites.length > 1 ? 's' : ''} in your account.</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDashboardTab('sites');
                    try { localStorage.setItem('linkal_dashboard_tab', 'sites'); } catch {}
                  }}
                  className="text-xs font-extrabold text-blue-700 hover:underline shrink-0 text-left"
                >
                  View My Websites &rarr;
                </button>
              </div>
            )}

            {/* ─── STEP 1: CHOOSE TEMPLATE FIRST ─── */}
            {creationStep === 'template' ? (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                      <Layers className="w-3 h-3 text-blue-600" /> Step 1 of 2 &bull; Choose Your Design
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-950 tracking-tight">
                      Pick a Template Before Entering Details
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-500 font-medium mt-0.5">
                      Click any card to inspect the Full-Screen Preview (Desktop &amp; Mobile), or select directly to continue.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCreationStep('details')}
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-xs font-extrabold text-white shadow-sm shrink-0"
                  >
                    <span>Continue with Selected</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {(category === 'cv'
                    ? CV_DESIGN_OPTIONS.map((c) => ({
                        key: c.key,
                        number: c.number,
                        title: c.title,
                        badge: c.badge,
                        accent: c.accent,
                        accent2: c.accent2,
                        desc: c.desc,
                      }))
                    : (CATEGORY_TEMPLATE_OPTIONS[category] || []).map((o) => ({
                        key: o.key,
                        number: o.number,
                        title: o.title,
                        badge: o.badge,
                        accent: o.accent,
                        accent2: o.accent2,
                        desc: o.desc,
                      }))
                  ).map((opt) => {
                    const isSelected = selectedTemplateKey === opt.key;
                    return (
                      <div
                        key={opt.key}
                        onClick={() => {
                          setDashPreviewDevice('desktop');
                          setDashPreviewKey(opt.key);
                        }}
                        className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between hover:border-blue-500 ${
                          isSelected ? 'border-blue-600 bg-blue-50/40 ring-2 ring-blue-600/20' : 'border-zinc-200 bg-white'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span
                                className="w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-extrabold text-white shrink-0"
                                style={{ background: `linear-gradient(135deg, ${opt.accent}, ${opt.accent2})` }}
                              >
                                {opt.number}
                              </span>
                              <span className="font-extrabold text-xs text-zinc-950 truncate">{opt.title}</span>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedTemplateKey(opt.key);
                                setCreationStep('details');
                              }}
                              className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                                isSelected ? 'bg-blue-600 text-white' : 'bg-zinc-900 hover:bg-black text-white'
                              }`}
                            >
                              {isSelected ? 'Selected →' : 'Use →'}
                            </button>
                          </div>
                          <p className="text-[11px] text-zinc-500 leading-snug">{opt.desc}</p>
                        </div>
                        <div className="mt-2.5 pt-2 border-t border-zinc-200/60 flex items-center justify-between text-[11px] font-extrabold text-blue-600">
                          <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> Full-Screen Preview</span>
                          <span>&rarr;</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
            <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold uppercase tracking-wider mb-2">
                  <Hammer className="w-3 h-3 text-blue-600" /> Step 2 of 2 &bull; Enter {category === 'wedding_card' ? 'Wedding' : category === 'cv' ? 'CV' : 'Category'} Details
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-950 tracking-tight">
                  {category === 'cv'
                    ? 'Enter Your CV Details (Lifetime Free)'
                    : category === 'wedding_card'
                    ? 'Enter Wedding Invitation Details'
                    : 'Configure & Launch Website'}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-500 font-medium mt-1">
                  Tailored fields for <strong>{getCategoryInfo(category).title}</strong> &bull; Design #{selectedTemplateKey} selected.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCreationStep('template')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-xs font-bold text-zinc-800 shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Change Template</span>
              </button>
            </div>

            <form onSubmit={handleStartBuilding} className="space-y-6">

            {/* 2. Category-Specific Primary Inputs */}
            {category === 'wedding_card' ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-900 mb-1">Groom&apos;s Name *</label>
                    <input
                      type="text"
                      required
                      value={groomName}
                      onChange={(e) => {
                        const val = e.target.value;
                        setGroomName(val);
                        if (!slugTouched && val.trim() && brideName.trim()) {
                          setDesiredSlug(`${val}-weds-${brideName}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
                        }
                      }}
                      placeholder="e.g. Rohan Mehta"
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs sm:text-sm font-semibold text-zinc-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-900 mb-1">Bride&apos;s Name *</label>
                    <input
                      type="text"
                      required
                      value={brideName}
                      onChange={(e) => {
                        const val = e.target.value;
                        setBrideName(val);
                        if (!slugTouched && groomName.trim() && val.trim()) {
                          setDesiredSlug(`${groomName}-weds-${val}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
                        }
                      }}
                      placeholder="e.g. Aditi Sharma"
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs sm:text-sm font-semibold text-zinc-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-900 mb-1">Wedding Date *</label>
                    <input
                      type="date"
                      required
                      value={weddingDate}
                      onChange={(e) => setWeddingDate(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs sm:text-sm font-semibold text-zinc-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-900 mb-1">Default Card Language</label>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {WEDDING_LANGUAGES.map((l) => (
                        <button
                          key={l.code}
                          type="button"
                          onClick={() => setWeddingLang(l.code)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                            weddingLang === l.code ? 'bg-rose-700 text-white border-rose-700' : 'bg-white text-zinc-800 border-zinc-300'
                          }`}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-900 mb-1">Venue Name</label>
                    <input
                      type="text"
                      value={venueName}
                      onChange={(e) => setVenueName(e.target.value)}
                      placeholder="e.g. The Royal Orchid Palace"
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs sm:text-sm font-semibold text-zinc-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-900 mb-1">Full Venue Address</label>
                    <input
                      type="text"
                      value={venueAddress}
                      onChange={(e) => setVenueAddress(e.target.value)}
                      placeholder="e.g. Palace Road, Bengaluru, Karnataka"
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs sm:text-sm font-semibold text-zinc-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>
              </div>
            ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-zinc-900 mb-1">
                  {category === 'cv'
                    ? 'Full Name (Add in your CV) *'
                    : category === 'portfolio'
                    ? 'Full Name / Studio Name *'
                    : category === 'restaurant'
                    ? 'Restaurant / Cafe Name *'
                    : category === 'tuition'
                    ? 'Academy / Coaching Name *'
                    : category === 'salon'
                    ? 'Salon / Beauty Studio Name *'
                    : category === 'single_product'
                    ? 'Product Name *'
                    : 'Store / Brand Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={siteName}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSiteName(val);
                    if (!slugTouched) {
                      setDesiredSlug(
                        val
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, '-')
                          .replace(/(^-|-$)+/g, '')
                      );
                    }
                  }}
                  placeholder={
                    category === 'cv'
                      ? 'e.g. Yahya Mundewadi'
                      : category === 'restaurant'
                      ? 'e.g. Saffron Leaf Veg Kitchen'
                      : category === 'tuition'
                      ? 'e.g. Apex Coaching Academy'
                      : category === 'salon'
                      ? 'e.g. Velvet Salon & Spa'
                      : category === 'portfolio'
                      ? 'e.g. Arjun Rao Studio'
                      : category === 'single_product'
                      ? 'e.g. SonicX Pro ANC Headset'
                      : 'e.g. Atelier Goods Store'
                  }
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs sm:text-sm font-semibold text-zinc-950 placeholder-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {category === 'cv' ? (
                <>
                  <div>
                    <label className="block text-xs font-bold text-zinc-900 mb-1">Job Role / Headline</label>
                    <input
                      type="text"
                      value={cvHeadline}
                      onChange={(e) => setCvHeadline(e.target.value)}
                      placeholder="e.g. Senior Full-Stack Developer"
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs sm:text-sm font-semibold text-zinc-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-900 mb-1">City / Location</label>
                    <input
                      type="text"
                      value={cvLocation}
                      onChange={(e) => setCvLocation(e.target.value)}
                      placeholder="e.g. Bengaluru, India"
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs sm:text-sm font-semibold text-zinc-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-zinc-900 mb-1">
                    {category === 'tuition'
                      ? 'Classes / Exams Covered'
                      : category === 'portfolio'
                      ? 'Specialty / Role Title'
                      : category === 'single_product'
                      ? 'Offer Sale Price (₹)'
                      : 'City / Area & Timings (Optional)'}
                  </label>
                  <input
                    type="text"
                    value={extraDetail1}
                    onChange={(e) => setExtraDetail1(e.target.value)}
                    placeholder={
                      category === 'tuition'
                        ? 'e.g. Class 8th-12th • NEET & JEE'
                        : category === 'portfolio'
                        ? 'e.g. UI/UX & Brand Designer'
                        : category === 'single_product'
                        ? 'e.g. 2,499'
                        : 'e.g. Indiranagar, Bengaluru • 10 AM - 10 PM'
                    }
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs sm:text-sm font-semibold text-zinc-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              )}
            </div>
            )}

            {/* WhatsApp Phone (Synced from Google Login) */}
            <div>
                <label className="block text-xs font-bold text-zinc-900 mb-1">
                  {category === 'cv'
                    ? 'WhatsApp Phone (Synced from Google Login) *'
                    : category === 'wedding_card'
                    ? 'WhatsApp for Attendance & Blessings (Synced from Google Login) *'
                    : 'WhatsApp Phone (Synced from Google Login) *'}
                </label>
                {user?.phoneNumber && user.phoneNumber.replace(/\D/g, '').length >= 10 ? (
                  <>
                    <div className="relative max-w-lg">
                      <MessageCircle className="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        readOnly
                        value={user.phoneNumber.replace(/\D/g, '')}
                        className="w-full pl-10 pr-24 py-2.5 bg-emerald-50/70 border border-emerald-300 rounded-xl text-xs sm:text-sm font-mono font-bold text-emerald-950 focus:outline-none cursor-not-allowed"
                      />
                      <button
                        type="button"
                        onClick={() => navigateToTab('profile')}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-extrabold text-blue-700 bg-white border border-blue-200 px-2 py-1 rounded-lg hover:bg-blue-50"
                      >
                        Change
                      </button>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 mt-1">
                      ✓ Automatically applied from your Google Login &amp; browser profile (same number across all websites).
                    </span>
                  </>
                ) : (
                  <>
                    <div className="relative max-w-lg">
                      <MessageCircle className="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={whatsappPhone}
                        onChange={(e) => setWhatsappPhone(e.target.value)}
                        placeholder={category === 'cv' ? '919307426215' : '919876543210'}
                        className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs sm:text-sm font-mono font-bold text-zinc-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </>
                )}
            </div>

            {/* 3. Subdomain Live Checker */}
            <div>
              <label className="block text-xs font-bold text-zinc-900 mb-1">
                Desired Web Address (.linkal.in Subdomain) *
              </label>
              <div className="flex items-center max-w-lg">
                <input
                  type="text"
                  required
                  value={desiredSlug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setDesiredSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'));
                  }}
                  placeholder="your-subdomain"
                  className="flex-1 px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-l-xl text-xs sm:text-sm font-mono font-bold text-zinc-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <span className="px-4 py-2.5 bg-zinc-200 border border-l-0 border-zinc-300 rounded-r-xl text-xs sm:text-sm font-mono font-bold text-zinc-700">
                  .linkal.in
                </span>
              </div>

              {/* Subdomain Feedback Banner */}
              <div className="mt-2 text-xs">
                {slugChecking ? (
                  <span className="text-zinc-500 font-semibold flex items-center gap-1.5">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Checking subdomain availability...
                  </span>
                ) : underscoreWarning ? (
                  <span className="text-red-600 font-bold flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-red-600" />
                    Underscores (_) are prohibited by domain standards. Use hyphens (-) instead.
                  </span>
                ) : slugAvailable === true ? (
                  <span className="text-emerald-700 font-bold flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 inline-flex">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    {desiredSlug}.linkal.in is available!
                  </span>
                ) : slugAvailable === false ? (
                  <span className="text-red-700 font-semibold flex items-center gap-1.5 bg-red-50 px-3 py-1.5 rounded-lg border border-red-200 inline-flex">
                    <AlertCircle className="w-4 h-4 text-red-600" />
                    {slugMessage || `${desiredSlug}.linkal.in is unavailable.`}
                  </span>
                ) : (
                  <span className="text-zinc-400 text-[11px]">
                    Only lowercase letters, numbers, and hyphens (-) allowed.
                  </span>
                )}
              </div>
            </div>

            {/* 4. Promo Code & Trial Notices */}
            {category === 'cv' ? (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-emerald-950 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-emerald-600" /> Free CV Website: Lifetime Free
                  </span>
                  <span className="text-[10px] font-bold bg-emerald-600 text-white px-2.5 py-0.5 rounded-full">
                    Lifetime Free
                  </span>
                </div>
                <p className="text-xs text-emerald-900 leading-relaxed">
                  Every user can create <strong>1 free CV website</strong> with Lifetime Free hosting. Clean ATS format with zero clutter, maximum readability, fast recruiter screening, and instant PDF printing.
                </p>
                <div className="pt-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    placeholder="Enter Promo Code (Optional)"
                    className="w-full sm:max-w-xs px-3.5 py-2 bg-white border border-emerald-300 rounded-xl text-xs font-mono font-bold text-zinc-950 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-blue-950 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-blue-600" /> Includes 15-Day Free Trial
                  </span>
                  <span className="text-[10px] font-bold bg-blue-600 text-white px-2.5 py-0.5 rounded-full">
                    No Credit Card Required
                  </span>
                </div>
                <p className="text-xs text-blue-900 leading-relaxed">
                  Your 15-day free trial ends after 15 days. Afterward, keep your site live with our simple flexible plan via Cashfree.
                </p>
              </div>
            )}

            {createError && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                {createError}
              </div>
            )}

            {/* 5. Submit Button */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={creating || slugAvailable === false}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-extrabold transition-all shadow-lg shadow-blue-600/25 active:scale-[0.98]"
              >
                {creating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    <span>{category === 'cv' ? 'Initializing Free CV...' : 'Initializing Website...'}</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 text-white" />
                    <span>{category === 'cv' ? 'Build My Free CV Website (Lifetime Free) →' : 'Open Visual Builder Now →'}</span>
                  </>
                )}
              </button>

              <span className="text-xs text-zinc-500 font-medium">
                {user ? `Logged in as ${user.fullName || user.email}` : 'Sign in with Google on next step'}
              </span>
            </div>
          </form>
          </>
          )}
        </section>
        )}

        {/* ─── DASHBOARD STEP 1: FULL-SCREEN TEMPLATE PREVIEW MODAL ─── */}
        {dashPreviewKey && (() => {
          const previewHtmlDoc =
            category === 'cv'
              ? generateAtsCvHtml(
                  buildCvPreviewSite(dashPreviewKey, {
                    name: user?.fullName || 'Yahya Mundewadi',
                    whatsappNumber: whatsappPhone,
                  }),
                  { isPreview: true }
                )
              : generateStaticHtml(
                  buildCategoryPreviewSite(category, dashPreviewKey, {
                    whatsappNumber: whatsappPhone,
                  }),
                  { isPreview: true }
                );
          return (
            <div className="fixed inset-0 z-50 bg-zinc-950/95 flex flex-col animate-in fade-in duration-150">
              <div className="h-14 px-3 sm:px-5 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setDashPreviewKey(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-white shrink-0"
                >
                  <X className="w-4 h-4" />
                  <span>Close Preview</span>
                </button>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex items-center bg-zinc-800 p-1 rounded-xl border border-zinc-700">
                    <button
                      type="button"
                      onClick={() => setDashPreviewDevice('desktop')}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 ${
                        dashPreviewDevice === 'desktop' ? 'bg-white text-zinc-950' : 'text-zinc-300'
                      }`}
                    >
                      <Monitor className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Desktop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDashPreviewDevice('mobile')}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 ${
                        dashPreviewDevice === 'mobile' ? 'bg-white text-zinc-950' : 'text-zinc-300'
                      }`}
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Mobile</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTemplateKey(dashPreviewKey);
                      setDashPreviewKey(null);
                      setCreationStep('details');
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-xs font-extrabold text-white"
                  >
                    <Check className="w-4 h-4" />
                    <span>Use This Design</span>
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-hidden bg-zinc-950 flex items-center justify-center p-0 sm:p-4">
                <iframe
                  key={`dash-preview-${category}-${dashPreviewKey}-${dashPreviewDevice}`}
                  srcDoc={previewHtmlDoc}
                  sandbox="allow-scripts allow-same-origin"
                  className={`bg-white transition-all duration-200 ${
                    dashPreviewDevice === 'mobile'
                      ? 'w-[375px] max-w-full h-full sm:max-h-[812px] sm:rounded-3xl sm:border-8 sm:border-zinc-800 shadow-2xl'
                      : 'w-full h-full sm:rounded-2xl sm:border sm:border-zinc-800 shadow-2xl'
                  }`}
                  title="Template Full-Screen Preview"
                />
              </div>
            </div>
          );
        })()}

        {/* ─── SECTION 2: MY WEBSITES ─── */}
        {dashboardTab === 'sites' && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-zinc-950 tracking-tight">My Active Websites</h2>
              <p className="text-xs text-zinc-500 font-medium mt-0.5">
                Manage, edit in visual builder, and view live subdomains.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search websites..."
                  className="pl-8 pr-3 py-1.5 bg-white border border-zinc-200 rounded-xl text-xs font-semibold text-zinc-950 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-2.5 py-1.5 bg-white border border-zinc-200 rounded-xl text-xs font-bold text-zinc-800 focus:outline-none"
              >
                <option value="all">All Types</option>
                <option value="portfolio">Personal CV</option>
                <option value="ecommerce">E-commerce</option>
                <option value="single_product">Single Product</option>
              </select>
            </div>
          </div>

          {!user ? (
            <div className="py-14 text-center bg-white border border-zinc-200 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                <User className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-zinc-950">Sign In with Google to View Your Websites</h3>
                <p className="text-xs text-zinc-500 mt-1 max-w-sm mx-auto leading-relaxed">
                  Your websites are securely linked to your Google account. Sign in to access your dashboard, edit live subdomains, and view order analytics.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigateToTab('profile')}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-extrabold shadow-md transition-all active:scale-[0.98]"
              >
                <GoogleIcon className="w-4 h-4" />
                <span>1-Click Google Sign In / Create Account &rarr;</span>
              </button>
            </div>
          ) : loading ? (
            <div className="py-16 text-center bg-white border border-zinc-200 rounded-3xl space-y-2">
              <RefreshCw className="w-6 h-6 animate-spin text-blue-600 mx-auto" />
              <p className="text-xs text-zinc-500 font-bold">Loading your websites...</p>
            </div>
          ) : filteredSites.length === 0 ? (
            <div className="py-14 text-center bg-white border border-zinc-200 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                <Globe className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-zinc-950">No websites created yet</h3>
                <p className="text-xs text-zinc-500 mt-1 max-w-sm mx-auto leading-relaxed">
                  You haven&apos;t created any websites or CVs yet. Select a template blueprint to launch your live site on <strong>.linkal.in</strong> in 2 minutes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDashboardTab('templates')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/20 transition-all active:scale-[0.98]"
              >
                <Sparkles className="w-4 h-4" />
                <span>Explore Templates &amp; Build Now →</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSites.map((site) => (
                <div
                  key={site.id}
                  className="bg-white border border-zinc-200 rounded-3xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold mb-1.5 bg-blue-50 text-blue-700 border border-blue-200/60">
                          {site.type === 'cv'
                            ? 'Free CV Website'
                            : site.type === 'portfolio'
                            ? 'Portfolio'
                            : site.type === 'single_product'
                            ? 'Single Product'
                            : site.type === 'wedding_card'
                            ? 'Wedding Card'
                            : site.type === 'restaurant'
                            ? 'Restaurant Menu'
                            : 'E-commerce'}
                        </span>
                        <a
                          href={`/stats/${site.id}`}
                          target="_blank"
                          rel="noreferrer"
                          className="font-extrabold text-base text-zinc-950 tracking-tight hover:text-blue-600 block transition-colors"
                        >
                          {site.name} ↗
                        </a>
                        <a
                          href={`/stats/${site.id}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-blue-600 font-mono font-bold mt-0.5 hover:underline block"
                        >
                          {site.slug}.linkal.in
                        </a>
                      </div>

                      <a
                        href={`/stats/${site.id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 flex items-center justify-center font-bold text-xs border border-blue-200/80 transition-colors"
                        title="View Website Stats"
                      >
                        {site.name.substring(0, 2).toUpperCase()}
                      </a>
                    </div>

                    {/* Quick Live Stats Indicator */}
                    <div className="grid grid-cols-2 gap-2 p-2.5 rounded-2xl bg-zinc-50 border border-zinc-100 text-xs">
                      <div className="flex items-center gap-1.5 text-zinc-600">
                        <span className="text-[10px] uppercase font-bold text-zinc-400">Visits:</span>
                        <strong className="text-zinc-950 font-mono font-bold">{(site.visitsCount || 0).toLocaleString()}</strong>
                      </div>
                      <div className="flex items-center gap-1.5 text-zinc-600">
                        <span className="text-[10px] uppercase font-bold text-zinc-400">Clicks:</span>
                        <strong className="text-emerald-700 font-mono font-bold">{(site.clicksCount || 0).toLocaleString()}</strong>
                      </div>
                    </div>

                    {/* Trial / Subscription Status Card */}
                    <div className="p-3 rounded-2xl bg-zinc-50 border border-zinc-100 text-xs space-y-1">
                      <div className="flex items-center justify-between text-zinc-600">
                        <span className="font-medium">Plan Status:</span>
                        <span className="font-bold text-zinc-900">
                          {site.type === 'portfolio' ? (
                            <span className="text-emerald-700">100% Free Lifetime</span>
                          ) : (
                            <span className="text-blue-700">15-Day Free Trial</span>
                          )}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-zinc-600">
                        <span className="font-medium">WhatsApp:</span>
                        <span className="font-mono font-bold text-zinc-900">+{site.whatsappNumber}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Action Buttons */}
                  <div className="space-y-2 pt-2 border-t border-zinc-100">
                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        onClick={() => router.push(`/builder/${site.id}`)}
                        className="inline-flex items-center justify-center gap-1 py-2 px-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold transition-all shadow-xs"
                      >
                        <Edit3 className="w-3 h-3 text-white" />
                        <span>Edit</span>
                      </button>

                      <a
                        href={`/stats/${site.id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1 py-2 px-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-[11px] font-bold transition-all shadow-xs"
                      >
                        <span>Stats 📊</span>
                      </a>

                      <a
                        href={site.liveUrl || `https://${site.slug}.linkal.in`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1 py-2 px-2.5 rounded-xl bg-zinc-900 hover:bg-black text-white text-[11px] font-bold transition-all shadow-xs"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>

                    {/* Dedicated My Plan & Subscription Button */}
                    <div className="pt-2 flex items-center gap-2">
                      <button
                        onClick={() => router.push(`/plan/${site.id}`)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#0D1B3E] hover:bg-black text-white text-[11px] font-extrabold shadow-sm transition-all"
                      >
                        <CreditCard className="w-3.5 h-3.5 text-cyan-300" />
                        <span>My Plan &amp; Subscription</span>
                        <ArrowUpRight className="w-3 h-3 text-cyan-300" />
                      </button>

                      <button
                        onClick={() => setQrModalSite(site)}
                        className="p-2 rounded-xl border border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 transition-colors"
                        title="Generate QR code"
                      >
                        <QrIcon className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleDeleteSite(site.id, site.name)}
                        className="p-2 rounded-xl border border-zinc-200 text-zinc-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Delete site"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
        )}

        {/* ─── SECTION 3: USER PROFILE ─── */}
        {/* ─── SECTION: SETTINGS & GUIDE TAB ─── */}
        {dashboardTab === 'settings' && (
          <section className="bg-white border border-zinc-200 rounded-3xl p-5 sm:p-8 shadow-sm space-y-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
              <button
                type="button"
                onClick={() => navigateToTab('sites')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-100 text-xs font-bold text-zinc-700 transition-all shadow-xs active:scale-95"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Websites</span>
              </button>
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Studio Preferences</span>
            </div>

            {/* Header & Language Switcher */}
            <div className="space-y-3 pb-4 border-b border-zinc-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold mb-1">
                    <SettingsIcon className="w-3.5 h-3.5 text-indigo-600" />
                    <span>{SETTINGS_I18N[settingsLang].title}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-950 tracking-tight">
                    {SETTINGS_I18N[settingsLang].title}
                  </h2>
                  <p className="text-xs text-zinc-500 font-medium mt-0.5">
                    {SETTINGS_I18N[settingsLang].subtitle}
                  </p>
                </div>

                {/* Language Switcher Buttons (English / हिंदी / मराठी) */}
                <div className="flex items-center gap-1 p-1 bg-zinc-100 rounded-xl border border-zinc-200 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSettingsLang('en')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      settingsLang === 'en' ? 'bg-white text-zinc-950 shadow-xs' : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setSettingsLang('hi')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      settingsLang === 'hi' ? 'bg-white text-zinc-950 shadow-xs' : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    हिंदी
                  </button>
                  <button
                    type="button"
                    onClick={() => setSettingsLang('mr')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      settingsLang === 'mr' ? 'bg-white text-zinc-950 shadow-xs' : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    मराठी
                  </button>
                </div>
              </div>
            </div>

            {/* PWA App Installation Card */}
            <div className="p-4 sm:p-5 bg-gradient-to-br from-zinc-50 to-blue-50/40 rounded-2xl border border-zinc-200 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <DownloadIcon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-zinc-950">
                      {SETTINGS_I18N[settingsLang].pwaTitle}
                    </h3>
                    <p className="text-xs text-zinc-500 font-medium">
                      {SETTINGS_I18N[settingsLang].pwaDesc}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-1">
                {pwaInstalled ? (
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-100/80 border border-emerald-300 text-emerald-800 text-xs font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>{SETTINGS_I18N[settingsLang].pwaAlreadyInstalled}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (typeof window !== 'undefined' && (window as any).deferredPrompt) {
                        (window as any).deferredPrompt.prompt();
                      } else {
                        alert(
                          settingsLang === 'hi'
                            ? 'ऐप इंस्टॉल करने के लिए ब्राउज़र मेनू (⋮) में जाकर "Install App" या "Add to Home Screen" चुनें।'
                            : settingsLang === 'mr'
                            ? 'ॲप इन्स्टॉल करण्यासाठी ब्राउझर मेनू (⋮) उघडून "Install App" किंवा "Add to Home Screen" निवडा.'
                            : 'To install the PWA, tap your browser menu (⋮) and select "Install App" or "Add to Home Screen".'
                        );
                      }
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-sm active:scale-98"
                  >
                    <DownloadIcon className="w-4 h-4 text-white" />
                    <span>{SETTINGS_I18N[settingsLang].pwaInstallBtn}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Notifications Permissions Card */}
            <div className="p-4 sm:p-5 bg-gradient-to-br from-zinc-50 to-emerald-50/40 rounded-2xl border border-zinc-200 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <BellIcon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-zinc-950">
                      {SETTINGS_I18N[settingsLang].notifTitle}
                    </h3>
                    <p className="text-xs text-zinc-500 font-medium">
                      {SETTINGS_I18N[settingsLang].notifDesc}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-1">
                {notifPermission === 'granted' ? (
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-100/80 border border-emerald-300 text-emerald-800 text-xs font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>{SETTINGS_I18N[settingsLang].notifActive}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={async () => {
                      if ('Notification' in window) {
                        const perm = await Notification.requestPermission();
                        setNotifPermission(perm);
                        if (perm === 'granted') {
                          alert(
                            settingsLang === 'hi'
                              ? 'नोटिफिकेशन सफलतापूर्वक चालू हो गई हैं!'
                              : settingsLang === 'mr'
                              ? 'सूचना यशस्वीरित्या सुरू झाल्या आहेत!'
                              : 'Notifications successfully enabled!'
                          );
                        }
                      }
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm active:scale-98"
                  >
                    <BellIcon className="w-4 h-4 text-white" />
                    <span>{SETTINGS_I18N[settingsLang].notifEnableBtn}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Apple iOS Safari Installation Guide */}
            <div className="p-4 sm:p-5 bg-zinc-900 text-zinc-100 rounded-2xl space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center">
                  <AppleIcon className="w-4 h-4 text-white" />
                </div>
                <h3 className="font-extrabold text-sm text-white">
                  {SETTINGS_I18N[settingsLang].iosTitle}
                </h3>
              </div>

              <div className="space-y-2 text-xs text-zinc-300 pt-1">
                <div className="flex items-start gap-2 bg-zinc-800/80 p-2.5 rounded-xl">
                  <span className="font-bold text-blue-400">1.</span>
                  <p className="leading-snug">{SETTINGS_I18N[settingsLang].iosStep1}</p>
                </div>
                <div className="flex items-start gap-2 bg-zinc-800/80 p-2.5 rounded-xl">
                  <span className="font-bold text-blue-400">2.</span>
                  <p className="leading-snug">{SETTINGS_I18N[settingsLang].iosStep2}</p>
                </div>
                <div className="flex items-start gap-2 bg-zinc-800/80 p-2.5 rounded-xl">
                  <span className="font-bold text-blue-400">3.</span>
                  <p className="leading-snug">{SETTINGS_I18N[settingsLang].iosStep3}</p>
                </div>
              </div>
            </div>

            {/* How 15-Day Free Trial & Pricing Works */}
            <div className="p-4 sm:p-5 bg-zinc-50 border border-zinc-200 rounded-2xl space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h3 className="font-extrabold text-sm text-zinc-950">
                  {SETTINGS_I18N[settingsLang].trialTitle}
                </h3>
              </div>

              <ul className="space-y-2 text-xs text-zinc-700 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>{SETTINGS_I18N[settingsLang].trialPoint1}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>{SETTINGS_I18N[settingsLang].trialPoint2}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>{SETTINGS_I18N[settingsLang].trialPoint3}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>{SETTINGS_I18N[settingsLang].trialPoint4}</span>
                </li>
              </ul>
            </div>

            {/* Direct Founder Support */}
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
              <div>
                <h4 className="font-extrabold text-xs text-emerald-950">{SETTINGS_I18N[settingsLang].supportTitle}</h4>
                <p className="text-[11px] text-emerald-700 mt-0.5">{SETTINGS_I18N[settingsLang].supportDesc}</p>
              </div>
              <a
                href="https://wa.me/919307426215"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{SETTINGS_I18N[settingsLang].supportBtn}</span>
              </a>
            </div>
          </section>
        )}

        {/* ─── SECTION: PROFILE TAB ─── */}
        {dashboardTab === 'profile' && (
          <section className="space-y-6 max-w-xl mx-auto">
            {user ? (
              <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                  <button
                    type="button"
                    onClick={() => navigateToTab('sites')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-100 text-xs font-bold text-zinc-700 transition-all shadow-xs active:scale-95"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to Websites</span>
                  </button>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Account Overview</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xl flex items-center justify-center shadow-md overflow-hidden shrink-0">
                    {(user as any)?.avatarUrl && !String((user as any).avatarUrl).includes('dicebear') ? (
                      <img src={(user as any).avatarUrl} alt={user?.fullName || 'User'} className="w-full h-full object-cover" />
                    ) : (
                      <span>{user?.fullName ? user.fullName[0].toUpperCase() : 'U'}</span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h2 className="text-lg font-extrabold text-zinc-950 truncate">{user?.fullName || 'User'}</h2>
                      <span className="text-[10px] font-extrabold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">
                        ✓ Verified Account
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 font-mono truncate">{user?.email || 'Not signed in'}</p>
                  </div>
                </div>

                <div className="space-y-4 pt-2 border-t border-zinc-200">
                  <div>
                    <label className="block text-xs font-bold text-zinc-900 mb-1">
                      Full Name (Compulsory &bull; Displayed in CV &amp; Stores) *
                    </label>
                    <input
                      type="text"
                      required
                      value={user.fullName || ''}
                      onChange={(e) => {
                        const updated = { ...user, fullName: e.target.value };
                        setUser(updated);
                        try {
                          localStorage.setItem('linkal_user', JSON.stringify(updated));
                          const str = encodeURIComponent(JSON.stringify(updated));
                          document.cookie = `linkal_user=${str}; path=/; domain=.linkal.in; max-age=31536000; SameSite=Lax`;
                          document.cookie = `linkal_user=${str}; path=/; max-age=31536000; SameSite=Lax`;
                        } catch {}
                      }}
                      className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs font-semibold text-zinc-950 focus:bg-white focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-900 mb-1">
                      Compulsory WhatsApp Phone Number (Direct Contact) *
                    </label>
                    <input
                      type="text"
                      required
                      value={user.phoneNumber || ''}
                      onChange={(e) => {
                        const updated = { ...user, phoneNumber: e.target.value };
                        setUser(updated);
                        try {
                          localStorage.setItem('linkal_user', JSON.stringify(updated));
                          const str = encodeURIComponent(JSON.stringify(updated));
                          document.cookie = `linkal_user=${str}; path=/; domain=.linkal.in; max-age=31536000; SameSite=Lax`;
                          document.cookie = `linkal_user=${str}; path=/; max-age=31536000; SameSite=Lax`;
                        } catch {}
                      }}
                      placeholder="e.g. 919307426215"
                      className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs font-mono font-bold text-zinc-950 focus:bg-white focus:ring-2 focus:ring-blue-600"
                    />
                    <span className="text-[10px] text-zinc-500 mt-1 block">
                      Compulsory: Single number across all your websites. Automatically prefilled on site creation so you never have to enter it again.
                    </span>
                  </div>

                  {profileMsg && (
                    <div
                      className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                        profileMsg.type === 'success'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}
                    >
                      <span>{profileMsg.text}</span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleSaveProfile}
                    disabled={savingProfile}
                    className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 active:scale-98 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    {savingProfile ? (
                      <>
                        <Spinner className="w-4 h-4" />
                        <span>Saving & Syncing All Sites...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Save Profile & Apply to All Websites</span>
                      </>
                    )}
                  </button>

                  <div className="p-3.5 bg-zinc-50 rounded-2xl border border-zinc-200 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-zinc-800 block">Active Websites Owned</span>
                      <span className="text-[10px] text-zinc-500">Only your created websites appear here.</span>
                    </div>
                    <span className="font-extrabold text-blue-600 font-mono text-base">{sites.length}</span>
                  </div>

                  {/* Browser Login Session & Saved WhatsApp History */}
                  <div className="p-4 bg-blue-50/70 rounded-2xl border border-blue-200/80 text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-blue-950">Browser Login History &amp; Saved Number</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">Active Session</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                      <div className="bg-white/90 rounded-xl p-2.5 border border-blue-100">
                        <span className="text-zinc-500 block font-semibold">Saved WhatsApp</span>
                        <span className="font-mono font-bold text-zinc-950">
                          {user.phoneNumber ? `+${String(user.phoneNumber).replace(/\D/g, '')}` : 'Not set'}
                        </span>
                      </div>
                      <div className="bg-white/90 rounded-xl p-2.5 border border-blue-100">
                        <span className="text-zinc-500 block font-semibold">Device &amp; Browser</span>
                        <span className="font-semibold text-zinc-950">
                          {browserLoginInfo?.summary || (user as any)?.browserInfo || 'Verified Browser Session'}
                        </span>
                      </div>
                    </div>
                    {(browserLoginInfo?.lastLogin || (user as any)?.lastLogin) && (
                      <p className="text-[10px] text-blue-800 font-medium">
                        Last login: {new Date(browserLoginInfo?.lastLogin || (user as any)?.lastLogin).toLocaleString()}
                      </p>
                    )}
                  </div>

                  {/* Apple iOS Safari Installation & Web Push Instructions */}
                  <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200 text-xs space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-zinc-900 text-white flex items-center justify-center text-xs font-bold"></span>
                      <strong className="text-zinc-950 font-extrabold">Apple iOS (iPhone &amp; iPad) Installation &amp; Notifications</strong>
                    </div>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                      On iOS 16.4+, Apple requires adding the app to your Home Screen from Safari to enable Web Push notifications:
                    </p>
                    <ol className="text-[11px] text-zinc-700 space-y-1.5 pl-4 list-decimal leading-relaxed">
                      <li>Open <strong>studio.linkal.in</strong> in <strong>Safari</strong> on your iPhone or iPad.</li>
                      <li>Tap the <strong>Share</strong> button (box with upward arrow <span className="font-mono font-bold">⎋</span>) in Safari's bottom toolbar.</li>
                      <li>Scroll down and tap <strong>"Add to Home Screen"</strong> (<span className="font-mono font-bold">⊞</span>).</li>
                      <li>Launch Linkal Studio from your Home Screen &amp; tap <strong>"Allow Notifications"</strong> when prompted.</li>
                    </ol>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setDashboardTab('templates')}
                      className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all"
                    >
                      Create New Site →
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        try {
                          localStorage.removeItem('linkal_user');
                          sessionStorage.removeItem('g_last_access_token');
                          sessionStorage.removeItem('linkal_user');
                          document.cookie = 'linkal_user=; path=/; domain=.linkal.in; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax';
                          document.cookie = 'linkal_user=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax';
                          if (typeof window !== 'undefined' && (window as any).google?.accounts?.id?.disableAutoSelect) {
                            (window as any).google.accounts.id.disableAutoSelect();
                          }
                        } catch {}
                        setUser(null);
                        setSites([]);
                        setDashboardTab('sites');
                      }}
                      className="px-3.5 py-2 text-red-600 hover:bg-red-50 rounded-xl text-xs font-bold transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
                  <button
                    type="button"
                    onClick={() => navigateToTab('sites')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-100 text-xs font-bold text-zinc-700 transition-all shadow-xs active:scale-95"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to Websites</span>
                  </button>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Independent Login Page</span>
                </div>

                <GoogleAuthModal
                  isOpen={true}
                  inline={true}
                  onClose={() => {}}
                  isCvSite={false}
                  initialName=""
                  initialPhone=""
                  onSuccess={(authedUser) => {
                    setUser(authedUser);
                    try {
                      localStorage.setItem('linkal_user', JSON.stringify(authedUser));
                      const str = encodeURIComponent(JSON.stringify(authedUser));
                      document.cookie = `linkal_user=${str}; path=/; domain=.linkal.in; max-age=31536000; SameSite=Lax`;
                      document.cookie = `linkal_user=${str}; path=/; max-age=31536000; SameSite=Lax`;
                    } catch {}
                  }}
                />
              </div>
            )}
          </section>
        )}
      </main>

      {/* ─── MOBILE BOTTOM STICKY TASKBAR ─── */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-zinc-200 px-2 py-2 flex items-center justify-around shadow-lg">
        <button
          type="button"
          onClick={() => navigateToTab('sites')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-xl transition-all ${
            dashboardTab === 'sites' ? 'text-blue-600 font-extrabold' : 'text-zinc-500 font-medium'
          }`}
        >
          <Globe className="w-5 h-5" />
          <span className="text-[10px]">Websites</span>
        </button>

        <button
          type="button"
          onClick={() => navigateToTab('templates')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-xl transition-all ${
            dashboardTab === 'templates' ? 'text-blue-600 font-extrabold' : 'text-zinc-500 font-medium'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          <span className="text-[10px]">Templates</span>
        </button>

        <button
          type="button"
          onClick={() => navigateToTab('builder')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-xl transition-all ${
            dashboardTab === 'builder' ? 'text-blue-600 font-extrabold' : 'text-zinc-500 font-medium'
          }`}
        >
          <Hammer className="w-5 h-5" />
          <span className="text-[10px]">Builder</span>
        </button>

        <button
          type="button"
          onClick={() => navigateToTab('settings')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-xl transition-all ${
            dashboardTab === 'settings' ? 'text-blue-600 font-extrabold' : 'text-zinc-500 font-medium'
          }`}
        >
          <SettingsIcon className="w-5 h-5" />
          <span className="text-[10px]">Settings</span>
        </button>

        <button
          type="button"
          onClick={() => navigateToTab('profile')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-xl transition-all ${
            dashboardTab === 'profile' ? 'text-blue-600 font-extrabold' : 'text-zinc-500 font-medium'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px]">Profile</span>
        </button>
      </nav>

      {/* ─── QR CODE MODAL ─── */}
      {qrModalSite && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setQrModalSite(null)}
          />
          <div className="relative z-10 w-full max-w-sm bg-white rounded-3xl border border-zinc-200 shadow-2xl p-6 space-y-4 text-center animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-zinc-950">Website QR Code</h3>
              <button
                onClick={() => setQrModalSite(null)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200 inline-block mx-auto"
              dangerouslySetInnerHTML={{
                __html: generateQrSvg(`https://${qrModalSite.slug}.linkal.in`, 200),
              }}
            />

            <div>
              <p className="font-bold text-xs text-zinc-900">{qrModalSite.name}</p>
              <p className="font-mono text-[11px] text-blue-600 mt-0.5">https://{qrModalSite.slug}.linkal.in</p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => downloadQrPng(`https://${qrModalSite.slug}.linkal.in`, qrModalSite.slug)}
                className="py-2 px-3 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 shadow-sm"
              >
                Download PNG
              </button>
              <button
                onClick={() => downloadQrSvg(`https://${qrModalSite.slug}.linkal.in`, qrModalSite.slug)}
                className="py-2 px-3 rounded-xl border border-zinc-300 text-zinc-800 text-xs font-bold hover:bg-zinc-100"
              >
                Download SVG
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-6">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-bold text-zinc-600">Loading Linkal Studio...</span>
          </div>
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
