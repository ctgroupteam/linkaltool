import { SiteData } from '@/types/site';
import {
  escapeTemplateHtml as escapeHtml,
  getTemplatePromoBarHtml,
  normalizePhoneDigits as cleanPhone,
} from './catalog';

export interface WeddingThemeConfig {
  id: string;
  name: string;
  tagline: string;
  bgFile: string;
  paperTint: string;
  panelBg: string;
  primary: string;
  accent: string;
  text: string;
  sub: string;
  border: string;
  badgeBg: string;
  badgeText: string;
}

export const WEDDING_THEMES: Record<string, WeddingThemeConfig> = {
  '1': {
    id: '1',
    name: 'Jaipur Crimson Mughal Arch',
    tagline: 'Cream Ivory Stationery, Crimson Scallop Arch & Marigold Corners',
    bgFile: 'bg_01.jpg',
    paperTint: '#faf6ee',
    panelBg: 'rgba(252, 248, 242, 0.90)',
    primary: '#881337',
    accent: '#b45309',
    text: '#3b0a18',
    sub: '#6b3b42',
    border: '#d4af37',
    badgeBg: 'rgba(136, 19, 55, 0.10)',
    badgeText: '#881337',
  },
  '2': {
    id: '2',
    name: 'Rajasthan Sage Peacock Arch',
    tagline: 'Soft Sage Scallop Frame, Watercolor Peacock & Wild Rose',
    bgFile: 'bg_02.jpg',
    paperTint: '#faf5ec',
    panelBg: 'rgba(250, 247, 239, 0.90)',
    primary: '#3f6212',
    accent: '#4d7c0f',
    text: '#1c2b0a',
    sub: '#4d6138',
    border: '#84a955',
    badgeBg: 'rgba(63, 98, 18, 0.11)',
    badgeText: '#3f6212',
  },
  '3': {
    id: '3',
    name: 'Peacock Teal & Pink Lotus',
    tagline: 'Muted Peacock Teal Arch, Pink Sacred Lotuses & Cream Center',
    bgFile: 'bg_03.jpg',
    paperTint: '#faf4e8',
    panelBg: 'rgba(250, 245, 235, 0.91)',
    primary: '#115e59',
    accent: '#0f766e',
    text: '#0f3d39',
    sub: '#3d6b66',
    border: '#c7a454',
    badgeBg: 'rgba(17, 94, 89, 0.11)',
    badgeText: '#115e59',
  },
  '4': {
    id: '4',
    name: 'Ivory Marigold & Jasmine Toran',
    tagline: 'Off-White Cotton Paper, Hanging Jasmine Toran & Brass Bells',
    bgFile: 'bg_04.jpg',
    paperTint: '#fcf9f2',
    panelBg: 'rgba(252, 249, 242, 0.89)',
    primary: '#b45309',
    accent: '#d97706',
    text: '#451a03',
    sub: '#785134',
    border: '#e0b86c',
    badgeBg: 'rgba(180, 83, 9, 0.10)',
    badgeText: '#b45309',
  },
  '5': {
    id: '5',
    name: 'Blush Rose Jharokha Palace',
    tagline: 'Soft Coral Carved Pillars, Damask Cream Paper & Chandelier',
    bgFile: 'bg_05.jpg',
    paperTint: '#fbf4f1',
    panelBg: 'rgba(251, 244, 241, 0.90)',
    primary: '#9f1239',
    accent: '#be123c',
    text: '#4c0519',
    sub: '#7c3f4c',
    border: '#dba69b',
    badgeBg: 'rgba(159, 18, 57, 0.10)',
    badgeText: '#9f1239',
  },
  '6': {
    id: '6',
    name: 'Bougainvillea Sandstone Arch',
    tagline: 'Carved Rajasthan Sandstone Arch & Magenta Bougainvillea Floral',
    bgFile: 'bg_06.jpg',
    paperTint: '#fcf6f4',
    panelBg: 'rgba(252, 246, 244, 0.90)',
    primary: '#be185d',
    accent: '#9d174d',
    text: '#500724',
    sub: '#7e3b55',
    border: '#d6a87c',
    badgeBg: 'rgba(190, 24, 93, 0.10)',
    badgeText: '#be185d',
  },
  '7': {
    id: '7',
    name: 'Udaipur Sunrise Lake Courtyard',
    tagline: 'Champagne Morning Lake Pichola Courtyard & Hanging Lanterns',
    bgFile: 'bg_07.jpg',
    paperTint: '#fef9f1',
    panelBg: 'rgba(254, 249, 241, 0.88)',
    primary: '#9a3412',
    accent: '#c2410c',
    text: '#431407',
    sub: '#7c4e3d',
    border: '#d9b07e',
    badgeBg: 'rgba(154, 52, 18, 0.10)',
    badgeText: '#9a3412',
  },
  '8': {
    id: '8',
    name: 'Burgundy Paisley Royal Scallop',
    tagline: 'Intricate Mughlai Floral Outer Border & Crisp Cream Octagon',
    bgFile: 'bg_08.jpg',
    paperTint: '#faf7ee',
    panelBg: 'rgba(250, 247, 238, 0.93)',
    primary: '#7f1d1d',
    accent: '#991b1b',
    text: '#3b0909',
    sub: '#6d3c3c',
    border: '#c7a454',
    badgeBg: 'rgba(127, 29, 29, 0.10)',
    badgeText: '#7f1d1d',
  },
  '9': {
    id: '9',
    name: 'Lavender Wisteria Pearl Cotton',
    tagline: 'Pearl Cold-Press Cotton, Wisteria Vines & Hairline Gold Frame',
    bgFile: 'bg_09.jpg',
    paperTint: '#fbf9f6',
    panelBg: 'rgba(251, 249, 246, 0.90)',
    primary: '#6d28d9',
    accent: '#7c3aed',
    text: '#2e1065',
    sub: '#5b467a',
    border: '#b89f6b',
    badgeBg: 'rgba(109, 40, 217, 0.10)',
    badgeText: '#6d28d9',
  },
  '10': {
    id: '10',
    name: 'Emerald Gold Arabesque Arch',
    tagline: 'Alabaster Ivory Arch, Forest Emerald Trim & Antique Filigree',
    bgFile: 'bg_10.jpg',
    paperTint: '#f9f6ee',
    panelBg: 'rgba(249, 246, 238, 0.92)',
    primary: '#065f46',
    accent: '#047857',
    text: '#022c22',
    sub: '#2e594d',
    border: '#c4a661',
    badgeBg: 'rgba(6, 95, 70, 0.11)',
    badgeText: '#065f46',
  },
};

export const WEDDING_LANGUAGES = [
  { code: 'en', label: 'English', rtl: false },
  { code: 'hi', label: 'हिन्दी', rtl: false },
  { code: 'ur', label: 'اردو', rtl: true },
  { code: 'mr', label: 'मराठी', rtl: false },
  { code: 'kn', label: 'ಕನ್ನಡ', rtl: false },
  { code: 'te', label: 'తెలుగు', rtl: false },
] as const;

const WEDDING_I18N: Record<string, Record<string, string>> = {
  en: {
    pill: 'Royal Wedding Invitation',
    blessing: 'With The Warm Blessings Of The Almighty',
    intro: 'Together with our families, we joyfully invite your gracious presence and warm blessings as we unite in lifelong togetherness.',
    sonOf: 'Son of',
    daughterOf: 'Daughter of',
    counting: 'Celebrations Begin In',
    d: 'Days', h: 'Hours', m: 'Mins', s: 'Secs',
    cal: 'Save to Google Calendar',
    schedule: 'Ceremony Schedule',
    venueHeading: 'Venue & Full Address',
    mapsBtn: 'Open Venue in Google Maps',
    compliments: 'With warm regards & heartfelt welcome from both families.',
    barTitle: 'Confirm Attendance',
    barSub: 'Send love & blessings',
    waBtn: '"I have received the invitation and I will be there!"',
    waMsg: 'I have received the invitation and I will be there!',
  },
  hi: {
    pill: 'शाही विवाह निमंत्रण',
    blessing: 'ईश्वर के आशीर्वाद एवं परिवारजनों के स्नेह सहित',
    intro: 'हमारे परिवारों के साथ, इस पावन विवाह उत्सव में आपकी स्नेहपूर्ण उपस्थिति एवं आशीर्वाद की सविनय प्रार्थना है।',
    sonOf: 'सुपुत्र',
    daughterOf: 'सुपुत्री',
    counting: 'शुभ विवाह में शेष समय',
    d: 'दिन', h: 'घंटे', m: 'मिनट', s: 'सेकंड',
    cal: 'गूगल कैलेंडर में जोड़ें',
    schedule: 'मांगलिक कार्यक्रम',
    venueHeading: 'विवाह स्थल एवं पता',
    mapsBtn: 'गूगल मैप्स पर मार्ग देखें',
    compliments: 'दोनों परिवारों की ओर से सादर स्नेह निमंत्रण।',
    barTitle: 'उपस्थिति संदेश',
    barSub: 'व्हाट्सएप पर शुभकामनाएं भेजें',
    waBtn: 'निमंत्रण मिला, मैं अवश्य आऊँगा!',
    waMsg: 'निमंत्रण प्राप्त हुआ, मैं विवाह समारोह में अवश्य शामिल होऊँगा/होऊँगी!',
  },
  ur: {
    pill: 'شاہی دعوتِ ولیمہ و نکاح',
    blessing: 'اللہ تعالیٰ کے فضل و کرم اور بزرگوں کی دعاؤں کے ساتھ',
    intro: 'ہمارے خاندانوں کی جانب سے آپ کو اس پُرمسرت تقریب میں شرکت اور دعاؤں سے نوازنے کی پرخلوص دعوت دی جاتی ہے۔',
    sonOf: 'فرزندِ',
    daughterOf: 'دخترِ',
    counting: 'تقریب کے آغاز میں باقی وقت',
    d: 'دن', h: 'گھنٹے', m: 'منٹ', s: 'سیکنڈ',
    cal: 'گوگل کیلنڈر میں محفوظ کریں',
    schedule: 'تقریبات کی تفصیل',
    venueHeading: 'تقریب کا مقام اور مکمل پتہ',
    mapsBtn: 'گوگل میپس پر راستہ دیکھیں',
    compliments: 'دونوں خاندانوں کی جانب سے پُرخلوص خیرمقدم۔',
    barTitle: 'شرکت کی اطلاع',
    barSub: 'دعاؤں اور محبت کا پیغام بھیجیں',
    waBtn: 'دعوت نامہ موصول ہوا، میں ضرور آؤں گا!',
    waMsg: 'مجھے دعوت نامہ موصول ہو گیا ہے اور میں ان شاء اللہ تقریب میں ضرور شرکت کروں گا!',
  },
  mr: {
    pill: 'शाही मंगल परिणय निमंत्रण',
    blessing: 'परमेश्वराच्या कृपेने व वडीलधाऱ्यांच्या आशीर्वादाने',
    intro: 'या शुभ विवाह सोहळ्यास आपली स्नेहपूर्ण उपस्थिती व शुभाशीर्वाद लाभावेत हीच आग्रहाची नम्र विनंती.',
    sonOf: 'सुपुत्र',
    daughterOf: 'सुपुत्री',
    counting: 'शुभमंगल सोहळ्यास उरलेला वेळ',
    d: 'दिवस', h: 'तास', m: 'मिनिटे', s: 'सेकंद',
    cal: 'गूगल कॅलेंडरमध्ये जतन करा',
    schedule: 'विवाह कार्यक्रम पत्रिका',
    venueHeading: 'विवाह स्थळ आणि पत्ता',
    mapsBtn: 'गूगल मॅप्सवर ठिकाण पहा',
    compliments: 'दोन्ही परिवारांतर्फे स्नेहपूर्वक स्वागत आणि आग्रहाचे निमंत्रण.',
    barTitle: 'उपस्थिती कळवा',
    barSub: 'शुभेच्छा पाठवा',
    waBtn: 'निमंत्रण मिळाले, मी नक्की येईन!',
    waMsg: 'मला लग्नाचे निमंत्रण मिळाले आहे आणि मी नक्की उपस्थित राहीन!',
  },
  kn: {
    pill: 'ಶುಭ ವಿವಾಹ ಆಮಂತ್ರಣ ಪತ್ರಿಕೆ',
    blessing: 'ದೇವರ ಅನುಗ್ರಹ ಮತ್ತು ಹಿರಿಯರ ಆಶೀರ್ವಾದದೊಂದಿಗೆ',
    intro: 'ನಮ್ಮ ಕುಟುಂಬದವರೊಂದಿಗೆ ನಡೆಯಲಿರುವ ಈ ಶುಭ ವಿವಾಹ ಮಹೋತ್ಸವಕ್ಕೆ ತಾವು ಕುಟುಂಬ ಸಮೇತ ಆಗಮಿಸಿ ನೂತನ ವಧೂವರರನ್ನು ಹರಸಬೇಕೆಂದು ಕೋರುತ್ತೇವೆ.',
    sonOf: 'ಸುಪುತ್ರ',
    daughterOf: 'ಸುಪುತ್ರಿ',
    counting: 'ಶುಭ ಮುಹೂರ್ತಕ್ಕೆ ಬಾಕಿ ಇರುವ ಸಮಯ',
    d: 'ದಿನಗಳು', h: 'ಗಂಟೆ', m: 'ನಿಮಿಷ', s: 'ಸೆಕೆಂಡ್',
    cal: 'ಗೂಗಲ್ ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ',
    schedule: 'ಶುಭ ಕಾರ್ಯಕ್ರಮಗಳ ವಿವರ',
    venueHeading: 'ಸ್ಥಳ ಮತ್ತು ಸಂಪೂರ್ಣ ವಿಳಾಸ',
    mapsBtn: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ದಾರಿ ನೋಡಿ',
    compliments: 'ಎರಡೂ ಕುಟುಂಬಗಳ ಪ್ರೀತಿಪೂರ್ವಕ ಸ್ವಾಗತ ಮತ್ತು ವಂದನೆಗಳು.',
    barTitle: 'ಹಾಜರಾತಿ ಸಂದೇಶ',
    barSub: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ತಿಳಿಸಿ',
    waBtn: 'ಆಮಂತ್ರಣ ತಲುಪಿದೆ, ನಾನು ಖಂಡಿತ ಬರುತ್ತೇನೆ!',
    waMsg: 'ನನಗೆ ವಿವಾಹ ಆಮಂತ್ರಣ ಪತ್ರಿಕೆ ತಲುಪಿದೆ, ನಾನು ಖಂಡಿತವಾಗಿಯೂ ಬರುತ್ತೇನೆ!',
  },
  te: {
    pill: 'శుభ వివాహ ఆహ్వాన పత్రిక',
    blessing: 'దైవానుగ్రహం మరియు పెద్దల ఆశీస్సులతో',
    intro: 'మా ఇరు కుటుంబాల తరఫున ఈ శుభ వివాహ మహోత్సవానికి మీరు విచ్చేసి నూతన వధూవరులను ఆశీర్వదించాలని కోరుతున్నాము.',
    sonOf: 'కుమారుడు',
    daughterOf: 'కుమార్తె',
    counting: 'శుభ ముహూర్తానికి మిగిలిన సమయం',
    d: 'రోజులు', h: 'గంటలు', m: 'నిమిషాలు', s: 'సెకన్లు',
    cal: 'గూగుల్ క్యాలెండర్‌లో సేవ్ చేయండి',
    schedule: 'వివాహ కార్యక్రమాల వివరాలు',
    venueHeading: 'కళ్యాణ వేదిక మరియు చిరునామా',
    mapsBtn: 'గూగుల్ మ్యాప్స్‌లో వేదిక చూడండి',
    compliments: 'ఇరు కుటుంబాల నుండి ప్రేమపూర్వక ఆహ్వానం మరియు అభినందనలు.',
    barTitle: 'హాజరు సందేశం',
    barSub: 'వాట్సాప్‌లో పంపండి',
    waBtn: 'ఆహ్వానం అందింది, నేను తప్పకుండా వస్తాను!',
    waMsg: 'నాకు వివాహ ఆహ్వానం అందింది, నేను తప్పకుండా వేడుకకు హాజరవుతాను!',
  },
};

export function generateWeddingCardHtml(
  site: SiteData,
  options?: { isPreview?: boolean }
): string {
  const isPreview = Boolean(options?.isPreview);
  const w = site.weddingCard || {
    themeId: '1',
    defaultLanguage: 'en',
    groomName: 'Rohan Mehta',
    brideName: 'Aditi Sharma',
    groomParents: 'Mrs. Sunita & Mr. Arvind Mehta',
    brideParents: 'Mrs. Kavita & Mr. Rajesh Sharma',
    weddingDate: '2026-12-18',
    venueName: 'The Royal Orchid Palace',
    venueAddress: '123 Palace Road, Sadashivanagar, Bengaluru, Karnataka',
    venueMapUrl: 'https://maps.google.com',
    rsvpPhone: site.whatsappNumber || '919876543210',
    weddingHashtag: '#RohanWedsAditi',
    events: [
      { id: 'ev-1', name: 'Mehendi & Sangeet', date: 'Dec 17, 2026', time: '6:30 PM Onwards', venue: 'Royal Ballroom' },
      { id: 'ev-2', name: 'Wedding Muhurat Ceremony', date: 'Dec 18, 2026', time: '11:00 AM', venue: 'Heritage Mandap' },
      { id: 'ev-3', name: 'Grand Reception Feast', date: 'Dec 18, 2026', time: '7:30 PM', venue: 'Palace Gardens' },
    ],
  };

  const t = WEDDING_THEMES[String(w.themeId || '1')] || WEDDING_THEMES['1'];
  const accentHex = (site.themeColor && !['#000000', '#2563eb', '#7f1d1d'].includes(site.themeColor))
    ? site.themeColor
    : t.primary;
  const fontFamily = site.fontFamily || 'Plus Jakarta Sans';
  const initLang = WEDDING_I18N[w.defaultLanguage || 'en'] ? (w.defaultLanguage || 'en') : 'en';
  const initCopy = WEDDING_I18N[initLang];

  const groom = escapeHtml(w.groomName || 'Rohan');
  const bride = escapeHtml(w.brideName || 'Aditi');
  const gParents = escapeHtml(w.groomParents || 'Beloved Family');
  const bParents = escapeHtml(w.brideParents || 'Beloved Family');
  const rawDate = escapeHtml(w.weddingDate || '2026-12-18');
  const venue = escapeHtml(w.venueName || 'The Grand Heritage Palace');
  const address = escapeHtml(w.venueAddress || 'Palace Road, Bengaluru');
  const mapUrl = escapeHtml(w.venueMapUrl || `https://maps.google.com/?q=${encodeURIComponent((w.venueName || '') + ' ' + (w.venueAddress || ''))}`);
  const phone = cleanPhone(w.rsvpPhone || site.whatsappNumber || '919876543210');
  const hashtag = escapeHtml(w.weddingHashtag || '');

  const bgAssetUrl = isPreview
    ? `/images/wedding/${t.bgFile}`
    : `https://studio.linkal.in/images/wedding/${t.bgFile}`;

  const promoHtml = getTemplatePromoBarHtml(isPreview, accentHex, 'Create your royal wedding card website in 30 seconds');

  return `<!DOCTYPE html>
<html lang="${initLang}" dir="${initLang === 'ur' ? 'rtl' : 'ltr'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>${groom} &amp; ${bride} • Wedding Invitation</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Noto+Nastaliq+Urdu:wght@400;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
    html, body { max-width: 100vw; width: 100%; overflow-x: hidden; scroll-behavior: smooth; }
    body {
      background-color: ${t.paperTint};
      color: ${t.text};
      font-family: '${fontFamily}', 'Plus Jakarta Sans', sans-serif;
      min-height: 100vh;
      padding-bottom: 5.5rem;
      position: relative;
    }

    /* Fixed Royal Stationery Background — Stays Still While Text Scrolls Inside */
    .wedding-fixed-bg {
      position: fixed;
      inset: 0;
      z-index: 0;
      background-color: ${t.paperTint};
      background-image: url('${bgAssetUrl}');
      background-position: center top;
      background-size: cover;
      background-repeat: no-repeat;
      pointer-events: none;
    }
    @media (min-width: 900px) {
      .wedding-fixed-bg {
        background-size: auto 100%;
        background-position: center center;
        background-color: ${t.paperTint};
      }
    }

    .wedding-page-content {
      position: relative;
      z-index: 2;
      max-width: 580px;
      margin: 0 auto;
      padding: 1.5rem 1rem 2rem;
    }

    /* 1-Click 6-Language Pill Bar */
    .lang-switcher {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 6px;
      margin-bottom: 1rem;
      background: ${t.panelBg};
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      padding: 8px 10px;
      border-radius: 99px;
      border: 1px solid ${t.border}66;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
    }
    .lang-btn {
      border: 1px solid ${accentHex}44;
      background: rgba(255, 255, 255, 0.14); backdrop-filter: blur(4px);
      color: ${t.text};
      font-size: 0.72rem;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 99px;
      cursor: pointer;
      transition: all 0.2s ease;
      font-family: inherit;
    }
    .lang-btn.active {
      background: ${accentHex};
      color: #ffffff;
      border-color: ${accentHex};
    }

    /* Royal Scrollable Matte Ivory Invitation Shell */
    .invitation-wrapper {
      width: 100%;
      background: ${t.panelBg};
      backdrop-filter: blur(5px);
      -webkit-backdrop-filter: blur(5px);
      border: 1.5px solid ${t.border}88;
      border-radius: 26px;
      padding: 2.5rem 1.75rem;
      text-align: center;
      box-shadow: 0 18px 45px rgba(59, 10, 24, 0.08);
      position: relative;
    }

    .invitation-header-pill {
      display: inline-block;
      background: ${t.badgeBg};
      color: ${t.badgeText};
      border: 1px solid ${accentHex}33;
      padding: 0.35rem 1.15rem;
      border-radius: 99px;
      font-size: 0.72rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-bottom: 1rem;
    }

    .shloka-text {
      font-family: 'Cinzel', serif;
      font-size: 0.9rem;
      color: ${accentHex};
      font-weight: 700;
      letter-spacing: 0.8px;
      margin-bottom: 0.65rem;
    }
    .blessing-intro {
      color: ${t.sub};
      font-size: 0.92rem;
      max-width: 440px;
      margin: 0 auto 1.35rem;
      line-height: 1.65;
    }

    .parents-block {
      font-size: 0.85rem;
      color: ${t.sub};
      margin-bottom: 1.5rem;
      line-height: 1.7;
      background: rgba(255, 255, 255, 0.65);
      border: 1px solid ${accentHex}22;
      border-radius: 14px;
      padding: 0.8rem 1rem;
    }
    .parents-block strong { color: ${t.text}; }

    .couple-hero {
      padding: 1.25rem 0;
      margin: 0.75rem 0;
      border-top: 1px solid ${accentHex}26;
      border-bottom: 1px solid ${accentHex}26;
    }
    .groom-name, .bride-name {
      font-family: 'Cormorant Garamond', serif;
      font-size: 3.1rem;
      font-weight: 700;
      line-height: 1.1;
      color: ${t.text};
    }
    .ampersand-sign {
      font-family: 'Cormorant Garamond', serif;
      font-style: italic;
      font-size: 2rem;
      color: ${accentHex};
      margin: 0.15rem 0;
    }

    .hashtag-pill {
      display: inline-block;
      margin-top: 0.9rem;
      padding: 0.35rem 1rem;
      border-radius: 99px;
      background: #ffffff;
      border: 1px solid ${accentHex}44;
      color: ${accentHex};
      font-size: 0.8rem;
      font-weight: 800;
      letter-spacing: 0.5px;
    }

    /* Countdown */
    .countdown-card {
      background: rgba(255, 255, 255, 0.14); backdrop-filter: blur(4px);
      border: 1px solid ${accentHex}28;
      border-radius: 18px;
      padding: 1.2rem;
      margin: 1.5rem 0;
    }
    .countdown-title {
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: ${accentHex};
      font-weight: 800;
      margin-bottom: 0.85rem;
    }
    .countdown-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0.5rem;
    }
    .cd-box {
      background: #ffffff;
      border: 1px solid ${accentHex}26;
      border-radius: 12px;
      padding: 0.65rem 0.25rem;
    }
    .cd-num {
      font-family: 'Cinzel', serif;
      font-size: 1.55rem;
      font-weight: 800;
      color: ${t.text};
      line-height: 1.1;
    }
    .cd-label {
      font-size: 0.65rem;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: ${t.sub};
      font-weight: 700;
      margin-top: 2px;
    }
    .btn-cal {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.45rem;
      margin-top: 1rem;
      padding: 0.55rem 1.1rem;
      border-radius: 99px;
      background: ${t.badgeBg};
      border: 1px solid ${accentHex}44;
      color: ${accentHex};
      text-decoration: none;
      font-size: 0.78rem;
      font-weight: 800;
    }

    /* Ceremony Timeline */
    .section-title {
      font-family: 'Cinzel', serif;
      font-size: 1.25rem;
      font-weight: 800;
      color: ${accentHex};
      letter-spacing: 1px;
      margin: 1.75rem 0 1rem;
    }
    .timeline-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      text-align: start;
      margin-bottom: 1.75rem;
    }
    .event-card {
      background: rgba(255, 255, 255, 0.14); backdrop-filter: blur(4px);
      border: 1px solid ${accentHex}28;
      border-radius: 14px;
      padding: 0.95rem 1.15rem;
    }
    .event-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 0.35rem;
      flex-wrap: wrap;
    }
    .event-name {
      font-family: 'Cinzel', serif;
      font-size: 1rem;
      font-weight: 800;
      color: ${t.text};
    }
    .event-time-badge {
      background: ${t.badgeBg};
      color: ${accentHex};
      font-size: 0.72rem;
      font-weight: 800;
      padding: 0.2rem 0.65rem;
      border-radius: 99px;
    }
    .event-meta {
      font-size: 0.82rem;
      color: ${t.sub};
      line-height: 1.45;
    }

    /* Venue Box & Google Maps CTA */
    .venue-box {
      background: rgba(255, 255, 255, 0.14); backdrop-filter: blur(4px);
      border: 1.5px dashed ${accentHex}66;
      border-radius: 18px;
      padding: 1.4rem 1.2rem;
      margin-bottom: 1.25rem;
    }
    .venue-title {
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 1.8px;
      color: ${accentHex};
      font-weight: 800;
      margin-bottom: 0.4rem;
    }
    .venue-place {
      font-family: 'Cinzel', serif;
      font-size: 1.2rem;
      font-weight: 800;
      color: ${t.text};
      margin-bottom: 0.25rem;
    }
    .venue-detail {
      font-size: 0.86rem;
      color: ${t.sub};
      line-height: 1.5;
      margin-bottom: 1rem;
    }
    .btn-maps {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.45rem;
      background: #ffffff;
      border: 1.5px solid ${accentHex};
      color: ${accentHex};
      padding: 0.6rem 1.25rem;
      border-radius: 11px;
      font-weight: 800;
      font-size: 0.84rem;
      text-decoration: none;
    }

    /* Fixed Bottom WhatsApp Attendance Bar */
    .attendance-sticky-bar {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background: rgba(255, 255, 255, 0.96);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-top: 1.5px solid ${accentHex}33;
      padding: 0.7rem 1rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      z-index: 40;
      box-shadow: 0 -8px 25px rgba(0, 0, 0, 0.08);
    }
    .attendance-label { font-size: 0.82rem; font-weight: 800; color: ${t.text}; }
    .attendance-sublabel { font-size: 0.7rem; color: ${t.sub}; }
    .btn-confirm-wa {
      background: ${accentHex};
      color: #ffffff;
      text-decoration: none;
      padding: 0.6rem 1rem;
      border-radius: 99px;
      font-weight: 800;
      font-size: 0.76rem;
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      white-space: nowrap;
      max-width: 72%;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    body.rtl-mode { font-family: 'Noto Nastaliq Urdu', 'Plus Jakarta Sans', sans-serif; }

    @media (max-width: 640px) {
      .wedding-page-content { padding: 1rem 0.75rem 2rem; }
      .invitation-wrapper { padding: 1.75rem 1.15rem; border-radius: 20px; }
      .groom-name, .bride-name { font-size: 2.35rem; }
      .attendance-prompt { display: none; }
      .btn-confirm-wa { max-width: 100%; width: 100%; justify-content: center; font-size: 0.75rem; }
    }
  </style>
</head>
<body class="${initLang === 'ur' ? 'rtl-mode' : ''}">
  ${promoHtml}
  <div class="wedding-fixed-bg" aria-hidden="true"></div>

  <div class="wedding-page-content">
    <!-- Top Announcement Bar if enabled -->
    ${site.announcementBarEnabled !== false && site.announcementText ? `
      <div style="background:${escapeHtml(site.announcementBgColor || accentHex)};color:${escapeHtml(site.announcementTextColor || '#ffffff')};padding:0.55rem 1rem;text-align:center;font-size:0.8rem;font-weight:700;border-radius:12px;margin-bottom:0.85rem;">
        ${escapeHtml(site.announcementText)}
      </div>
    ` : ''}

    <!-- 1-Click 6-Language Switcher -->
    <div class="lang-switcher" role="group" aria-label="Choose Language">
      ${WEDDING_LANGUAGES.map((l) => `
        <button type="button" class="lang-btn ${l.code === initLang ? 'active' : ''}" data-lang="${l.code}" onclick="setWeddingLang('${l.code}')">${l.label}</button>
      `).join('')}
    </div>

    <article class="invitation-wrapper">
      <div class="invitation-header-pill" data-i18n="pill">${initCopy.pill}</div>
      <div class="shloka-text" data-i18n="blessing">${initCopy.blessing}</div>
      <p class="blessing-intro" data-i18n="intro">${initCopy.intro}</p>

      <div class="parents-block">
        <span data-i18n="sonOf">${initCopy.sonOf}</span> <strong>${gParents}</strong><br>&amp;<br>
        <span data-i18n="daughterOf">${initCopy.daughterOf}</span> <strong>${bParents}</strong>
      </div>

      <div class="couple-hero">
        <div class="groom-name">${groom}</div>
        <div class="ampersand-sign">&amp;</div>
        <div class="bride-name">${bride}</div>
        ${hashtag ? `<div class="hashtag-pill">${hashtag}</div>` : ''}
      </div>

      <!-- Countdown -->
      <div class="countdown-card">
        <div class="countdown-title" data-i18n="counting">${initCopy.counting}</div>
        <div class="countdown-grid">
          <div class="cd-box"><div class="cd-num" id="cd-days">--</div><div class="cd-label" data-i18n="d">${initCopy.d}</div></div>
          <div class="cd-box"><div class="cd-num" id="cd-hours">--</div><div class="cd-label" data-i18n="h">${initCopy.h}</div></div>
          <div class="cd-box"><div class="cd-num" id="cd-mins">--</div><div class="cd-label" data-i18n="m">${initCopy.m}</div></div>
          <div class="cd-box"><div class="cd-num" id="cd-secs">--</div><div class="cd-label" data-i18n="s">${initCopy.s}</div></div>
        </div>
        <a href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(groom + ' & ' + bride + ' Wedding Celebration')}&details=${encodeURIComponent('Wedding celebration of ' + groom + ' & ' + bride + ' at ' + venue)}&location=${encodeURIComponent(venue + ', ' + address)}" target="_blank" rel="noopener noreferrer" class="btn-cal">
          <span data-i18n="cal">${initCopy.cal}</span>
        </a>
      </div>

      <!-- Ceremony Schedule -->
      <h2 class="section-title" data-i18n="schedule">${initCopy.schedule}</h2>
      <div class="timeline-list">
        ${(w.events || []).map((ev) => `
          <div class="event-card">
            <div class="event-head">
              <span class="event-name">${escapeHtml(ev.name)}</span>
              <span class="event-time-badge">${escapeHtml(ev.time)}</span>
            </div>
            <div class="event-meta">${escapeHtml(ev.date)} &bull; ${escapeHtml(ev.venue)}</div>
          </div>
        `).join('')}
      </div>

      <!-- Venue & Google Maps -->
      <div class="venue-box">
        <div class="venue-title" data-i18n="venueHeading">${initCopy.venueHeading}</div>
        <div class="venue-place">${venue}</div>
        <div class="venue-detail">${address}</div>
        <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="btn-maps">
          <span data-i18n="mapsBtn">${initCopy.mapsBtn}</span>
        </a>
      </div>

      <p style="font-size:0.84rem;color:${t.sub};line-height:1.6;" data-i18n="compliments">${initCopy.compliments}</p>
    </article>
  </div>

  <!-- Fixed Attendance Confirmation Bar (Zero RSVP Text) -->
  <footer class="attendance-sticky-bar">
    <div class="attendance-prompt">
      <div class="attendance-label" data-i18n="barTitle">${initCopy.barTitle}</div>
      <div class="attendance-sublabel" data-i18n="barSub">${initCopy.barSub}</div>
    </div>
    <a id="wa-confirm-link" href="https://wa.me/${phone}?text=${encodeURIComponent(initCopy.waMsg)}" target="_blank" rel="noopener noreferrer" class="btn-confirm-wa">
      <span data-i18n="waBtn">${initCopy.waBtn}</span>
    </a>
  </footer>

  <script>
    var I18N_DICT = ${JSON.stringify(WEDDING_I18N)};
    var WA_PHONE = '${phone}';

    function setWeddingLang(code) {
      var d = I18N_DICT[code] || I18N_DICT.en;
      document.documentElement.lang = code;
      document.documentElement.dir = code === 'ur' ? 'rtl' : 'ltr';
      document.body.classList.toggle('rtl-mode', code === 'ur');
      document.querySelectorAll('.lang-btn').forEach(function(btn) {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === code);
      });
      document.querySelectorAll('[data-i18n]').forEach(function(el) {
        var key = el.getAttribute('data-i18n');
        if (d[key]) el.textContent = d[key];
      });
      var waEl = document.getElementById('wa-confirm-link');
      if (waEl && d.waMsg) {
        waEl.href = 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(d.waMsg);
      }
    }

    (function initCountdown() {
      var target = new Date('${rawDate}');
      if (isNaN(target.getTime())) target = new Date('2026-12-18T10:00:00');
      function tick() {
        var diff = Math.max(0, target.getTime() - Date.now());
        var days = Math.floor(diff / 86400000);
        var hrs = Math.floor((diff % 86400000) / 3600000);
        var mins = Math.floor((diff % 3600000) / 60000);
        var secs = Math.floor((diff % 60000) / 1000);
        var set = function(id, v) { var el = document.getElementById(id); if (el) el.textContent = String(v).padStart(2, '0'); };
        set('cd-days', days); set('cd-hours', hrs); set('cd-mins', mins); set('cd-secs', secs);
      }
      tick();
      setInterval(tick, 1000);
    })();
  </script>
</body>
</html>`;
}
