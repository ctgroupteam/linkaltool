import { SiteData, SiteType } from '@/types/site';

export interface CategoryTemplateOption {
  key: string;
  number: string;
  title: string;
  badge: string;
  accent: string;
  accent2: string;
  softBg: string;
  softBorder: string;
  isDark?: boolean;
  desc: string;
}

export function normalizeTemplateVariant(val?: string | null): '1' | '2' | '3' | '4' | '5' {
  const s = String(val || '1').trim();
  if (s === '2' || s === '3' || s === '4' || s === '5') return s;
  return '1';
}

export function normalizePhoneDigits(phone?: string): string {
  return (phone || '').replace(/[^0-9]/g, '');
}

export function escapeTemplateHtml(str?: string): string {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function getTemplatePromoBarHtml(
  isPreview: boolean,
  accent: string,
  ctaText: string,
  darkAccentBtn = false
): string {
  if (isPreview) return '';
  const btnText = darkAccentBtn ? '#111827' : '#ffffff';
  return `
  <a href="https://linkal.in" target="_blank" rel="noopener noreferrer" class="linkal-marketing-banner" style="background:#0f172a;color:#e2e8f0;padding:8px 14px;display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;text-decoration:none;font-size:12px;border-bottom:2px solid ${accent};position:relative;z-index:50;">
    <span style="background:rgba(255,255,255,0.12);color:#fff;padding:2px 8px;border-radius:99px;font-size:10px;font-weight:800;letter-spacing:0.5px;">Powered by Linkal AI</span>
    <span style="color:#cbd5e1;font-weight:500;">${escapeTemplateHtml(ctaText)}</span>
    <span style="background:${accent};color:${btnText};padding:3px 10px;border-radius:99px;font-weight:800;font-size:10.5px;">linkal.in &rarr;</span>
  </a>`;
}

export const CATEGORY_TEMPLATE_OPTIONS: Record<string, CategoryTemplateOption[]> = {
  restaurant: [
    { key: '1', number: '01', title: 'Warm Cream Heritage', badge: 'Zaika Signature', accent: '#0f1d38', accent2: '#e11d48', softBg: '#faf7f2', softBorder: '#e6ded3', desc: 'Crisp warm ivory menu cards with deep navy accents & sticky veg filters.' },
    { key: '2', number: '02', title: 'Saffron Terracotta', badge: 'Warm Bistro', accent: '#9a3412', accent2: '#ea580c', softBg: '#fdf8f3', softBorder: '#ebd8c3', desc: 'Roasted spice terracotta tones with creamy cards & smooth category scroll.' },
    { key: '3', number: '03', title: 'Emerald Pure Garden', badge: 'Fresh Green', accent: '#065f46', accent2: '#10b981', softBg: '#f3faf6', softBorder: '#cde8d8', desc: 'Refreshing mint-cream vegetarian showcase layout with crisp category pills.' },
    { key: '4', number: '04', title: 'Burgundy Rose Lounge', badge: 'Royal Dining', accent: '#881337', accent2: '#be123c', softBg: '#fdf6f7', softBorder: '#efd3d9', desc: 'Velvet burgundy headings balanced against pearl-white portrait cards.' },
    { key: '5', number: '05', title: 'Midnight Amber Gold', badge: 'Dark Edition', accent: '#fbbf24', accent2: '#f59e0b', softBg: '#fef3c7', softBorder: '#fde68a', isDark: true, desc: 'Sleek charcoal evening dining theme with warm amber highlights.' },
  ],
  ecommerce: [
    { key: '1', number: '01', title: 'Slate Grid & Open Cart', badge: '2-Col Grid', accent: '#2563eb', accent2: '#1d4ed8', softBg: '#eff6ff', softBorder: '#bfdbfe', desc: 'Split desktop cart summary with underline tabs & 2-column mobile grid.' },
    { key: '2', number: '02', title: 'Emerald Editorial Hero', badge: 'Lifestyle Split', accent: '#047857', accent2: '#059669', softBg: '#ecfdf5', softBorder: '#a7f3d0', desc: '50/50 flagship banner & crisp showcase cards on desktop and mobile.' },
    { key: '3', number: '03', title: 'Terracotta Bento Drop', badge: 'Bento Mosaic', accent: '#c2410c', accent2: '#ea580c', softBg: '#ffedd5', softBorder: '#fed7aa', desc: 'Asymmetric hero mosaic tiles with warm festive highlights & quick add.' },
    { key: '4', number: '04', title: 'Indigo Sidebar Catalog', badge: 'Filter List', accent: '#4f46e5', accent2: '#4338ca', softBg: '#eef2ff', softBorder: '#c7d2fe', desc: 'Left category sidebar with searchable compact list cards on mobile.' },
    { key: '5', number: '05', title: 'Obsidian Luxe Drop', badge: 'Dark Flagship', accent: '#f59e0b', accent2: '#d97706', softBg: '#fef3c7', softBorder: '#fde68a', isDark: true, desc: 'Dark obsidian flagship showcase with amber gold Express Order actions.' },
  ],
  wedding_card: [
    { key: '1', number: '01', title: 'Jaipur Crimson Mughal Arch', badge: 'Marigold & Crimson', accent: '#881337', accent2: '#b45309', softBg: '#faf6ee', softBorder: '#e9dcc9', desc: 'Hand-painted crimson & antique gold Mughal scallop frame on ivory stationery.' },
    { key: '2', number: '02', title: 'Rajasthan Sage Peacock Arch', badge: 'Sage & Ivory', accent: '#3f6212', accent2: '#4d7c0f', softBg: '#faf5ec', softBorder: '#d9e0cc', desc: 'Soft sage-green scalloped arch with painterly peacock & wild rose border.' },
    { key: '3', number: '03', title: 'Peacock Teal & Pink Lotus', badge: 'Lotus Pavilion', accent: '#115e59', accent2: '#0f766e', softBg: '#faf4e8', softBorder: '#cbe0dc', desc: 'Teal outer arch adorned with pink sacred lotuses & cream arched center.' },
    { key: '4', number: '04', title: 'Ivory Marigold & Jasmine Toran', badge: 'Floral Toran', accent: '#b45309', accent2: '#d97706', softBg: '#fcf9f2', softBorder: '#eddcb9', desc: 'Warm off-white cotton paper topped with hanging jasmine bells & marigolds.' },
    { key: '5', number: '05', title: 'Blush Rose Jharokha Palace', badge: 'Heritage Jharokha', accent: '#9f1239', accent2: '#be123c', softBg: '#fbf4f1', softBorder: '#ecd6d1', desc: 'Soft coral terracotta engraved pillars, subtle chandelier & balcony courtyard.' },
    { key: '6', number: '06', title: 'Bougainvillea Sandstone Arch', badge: 'Floral Arch', accent: '#be185d', accent2: '#9d174d', softBg: '#fcf6f4', softBorder: '#efd5df', desc: 'Carved sandstone arch framed with cascading magenta bougainvillea blossoms.' },
    { key: '7', number: '07', title: 'Udaipur Sunrise Lake Courtyard', badge: 'Palace Terrace', accent: '#9a3412', accent2: '#c2410c', softBg: '#fef9f1', softBorder: '#edd8c4', desc: 'Serene sunrise lake palace vista framed by sandstone pillars & lanterns.' },
    { key: '8', number: '08', title: 'Burgundy Paisley Royal Scallop', badge: 'Heirloom Scallop', accent: '#7f1d1d', accent2: '#991b1b', softBg: '#faf7ee', softBorder: '#e5cfcf', desc: 'Rich maroon floral paisley outer border framing a crisp cream octagon.' },
    { key: '9', number: '09', title: 'Lavender Wisteria Pearl Cotton', badge: 'Pastel Wisteria', accent: '#6d28d9', accent2: '#7c3aed', softBg: '#fbf9f6', softBorder: '#ddd6fe', desc: 'Cold-press pearl paper bordered by lavender wisteria & hairline gold trim.' },
    { key: '10', number: '10', title: 'Emerald Gold Arabesque Arch', badge: 'Emerald Filigree', accent: '#065f46', accent2: '#047857', softBg: '#f9f6ee', softBorder: '#cde3d8', desc: 'Deep emerald border with champagne-gold filigree & alabaster cream arch.' },
  ],
  boutique: [
    { key: '1', number: '01', title: 'Ivory Atelier Cart', badge: 'Lookbook Cart', accent: '#9f1239', accent2: '#be123c', softBg: '#fdf2f8', softBorder: '#fbcfe8', desc: 'Warm cream atelier grid with side selection panel & 2-col mobile feed.' },
    { key: '2', number: '02', title: 'Rosewood Split Runway', badge: 'Magazine Hero', accent: '#be123c', accent2: '#e11d48', softBg: '#ffe4e6', softBorder: '#fecdd3', desc: 'Editorial 50/50 runway split hero with large bridal portrait cards.' },
    { key: '3', number: '03', title: 'Sage Garden Trousseau', badge: 'Bento Collage', accent: '#047857', accent2: '#059669', softBg: '#dcfce7', softBorder: '#bbf7d0', desc: 'Collage lookbook hero paired with seasonal linen & silk cards.' },
    { key: '4', number: '04', title: 'Champagne Saree Directory', badge: 'Category List', accent: '#b45309', accent2: '#d97706', softBg: '#fef3c7', softBorder: '#fde68a', desc: 'Filterable saree, lehenga & custom fit directory rows.' },
    { key: '5', number: '05', title: 'Midnight Velvet Gold', badge: 'Dark Couture', accent: '#f59e0b', accent2: '#eab308', softBg: '#fef3c7', softBorder: '#fde68a', isDark: true, desc: 'Evening luxury couture drop in deep obsidian & warm gold.' },
  ],
  watch_store: [
    { key: '1', number: '01', title: 'Geneva Ivory & Gold Vault', badge: 'Light Heritage', accent: '#92400e', accent2: '#b45309', softBg: '#fef3c7', softBorder: '#fde68a', desc: 'Warm champagne horology cards with full caliber spec badges & concierge drawer.' },
    { key: '2', number: '02', title: 'Cobalt Ocean Chronometer', badge: 'Diver Edit', accent: '#1d4ed8', accent2: '#2563eb', softBg: '#dbeafe', softBorder: '#bfdbfe', desc: 'Hero dive edition banner + 4-column spec cards with 300M ratings.' },
    { key: '3', number: '03', title: 'Racing Green Paddock', badge: 'Bento Tachymeter', accent: '#065f46', accent2: '#047857', softBg: '#d1fae5', softBorder: '#a7f3d0', desc: 'Tachymeter flagship visual paired with asymmetric collector pieces.' },
    { key: '4', number: '04', title: 'Titanium Collector Index', badge: 'Spec Matrix', accent: '#334155', accent2: '#0f172a', softBg: '#f1f5f9', softBorder: '#cbd5e1', desc: 'Filterable movement directory with side-by-side case & crystal specs.' },
    { key: '5', number: '05', title: 'Obsidian Tourbillon Vault', badge: 'Dark Atelier', accent: '#d97706', accent2: '#f59e0b', softBg: '#fef3c7', softBorder: '#fde68a', isDark: true, desc: 'Signature dark vault showroom with animated crown loader & VIP inquiry.' },
  ],
  electronics: [
    { key: '1', number: '01', title: 'Crisp Studio White', badge: 'Clean Tech', accent: '#0284c7', accent2: '#0369a1', softBg: '#eff6ff', softBorder: '#bae6fd', desc: 'Minimal tech hardware grid with quick compare cart & GST badges.' },
    { key: '2', number: '02', title: 'Cobalt Flagship Gear', badge: 'Creator Split', accent: '#2563eb', accent2: '#1d4ed8', softBg: '#dbeafe', softBorder: '#bfdbfe', desc: 'Wide workstation banner + large mobile flagship spec cards.' },
    { key: '3', number: '03', title: 'Slate Smart-Home Bento', badge: 'Bundle Mosaic', accent: '#0f172a', accent2: '#334155', softBg: '#e2e8f0', softBorder: '#cbd5e1', desc: 'Bundled ecosystem showcase with instant WhatsApp tech support bar.' },
    { key: '4', number: '04', title: 'Emerald Warranty Hub', badge: 'Filter Specs', accent: '#047857', accent2: '#059669', softBg: '#d1fae5', softBorder: '#a7f3d0', desc: 'Category filter sidebar & clean GST invoice / warranty product rows.' },
    { key: '5', number: '05', title: 'Carbon OLED Cyber', badge: 'Dark Gaming', accent: '#f59e0b', accent2: '#d97706', softBg: '#fef3c7', softBorder: '#fde68a', isDark: true, desc: 'High-contrast carbon black showcase for audio, gaming & wearables.' },
  ],
  salon: [
    { key: '1', number: '01', title: 'Blush Rose Booking Menu', badge: 'Classic Lounge', accent: '#be185d', accent2: '#db2777', softBg: '#fce7f3', softBorder: '#fbcfe8', desc: 'Soft blush service cards with duration tags & 1-tap slot booking.' },
    { key: '2', number: '02', title: 'Sage Ayurveda Sanctuary', badge: 'Split Retreat', accent: '#047857', accent2: '#065f46', softBg: '#dcfce7', softBorder: '#bbf7d0', desc: 'Full-height wellness banner alongside itemized herbal therapy schedule.' },
    { key: '3', number: '03', title: 'Champagne Bridal Lounge', badge: 'Bridal Studio', accent: '#92400e', accent2: '#b45309', softBg: '#fef3c7', softBorder: '#fde68a', desc: 'Warm gold bridal package cards with date availability inquiry buttons.' },
    { key: '4', number: '04', title: 'Hair & Nail Express Bar', badge: 'Studio Feed', accent: '#4338ca', accent2: '#4f46e5', softBg: '#eef2ff', softBorder: '#c7d2fe', desc: 'Walk-in hours strip, salon photo & category tabs on mobile.' },
    { key: '5', number: '05', title: 'Charcoal Men Grooming', badge: 'Dark Barber', accent: '#f59e0b', accent2: '#d97706', softBg: '#fef3c7', softBorder: '#fde68a', isDark: true, desc: 'Sharp dark executive grooming menu for haircuts, shave & styling.' },
  ],
  portfolio: [
    { key: '1', number: '01', title: 'Brutalist Editorial', badge: 'Manifesto', accent: '#0f172a', accent2: '#334155', softBg: '#f1f5f9', softBorder: '#cbd5e1', desc: 'Bold typography manifesto, 16:9 case study cards & client testimonial.' },
    { key: '2', number: '02', title: 'Cobalt Product Systems', badge: 'Skills + Cases', accent: '#2563eb', accent2: '#1d4ed8', softBg: '#dbeafe', softBorder: '#bfdbfe', desc: 'Left capability skill progress bars alongside project impact metrics.' },
    { key: '3', number: '03', title: 'Warm Kraft Art Director', badge: 'Visual Journal', accent: '#9a3412', accent2: '#c2410c', softBg: '#fef3c7', softBorder: '#fed7aa', desc: 'Cream serif studio showcase with 3-column visual deliverables grid.' },
    { key: '4', number: '04', title: 'Emerald Architecture Index', badge: 'Spatial Works', accent: '#047857', accent2: '#065f46', softBg: '#d1fae5', softBorder: '#a7f3d0', desc: 'Crisp full-bleed photography project tiles with minimalist bio header.' },
    { key: '5', number: '05', title: 'Noir Film & Motion', badge: 'Dark Studio', accent: '#f59e0b', accent2: '#d97706', softBg: '#fef3c7', softBorder: '#fde68a', isDark: true, desc: 'Director reel spotlight hero with clean chronological project index.' },
  ],
  tuition: [
    { key: '1', number: '01', title: 'Academic Navy & Toppers', badge: 'Results Hero', accent: '#1e3a8a', accent2: '#2563eb', softBg: '#eff6ff', softBorder: '#bfdbfe', desc: 'Bold score highlights banner + clear monthly/annual batch cards.' },
    { key: '2', number: '02', title: 'Emerald STEM Portal', badge: 'Classroom Split', accent: '#047857', accent2: '#059669', softBg: '#dcfce7', softBorder: '#bbf7d0', desc: 'Classroom overview paired with daily mentorship timetable & demo CTA.' },
    { key: '3', number: '03', title: 'Sandstone Commerce & CA', badge: 'Fee Matrix', accent: '#b45309', accent2: '#d97706', softBg: '#ffedd5', softBorder: '#fed7aa', desc: 'Structured tabular batch & fee comparison table on warm cream.' },
    { key: '4', number: '04', title: 'Sky-Blue Class Directory', badge: 'Class Filter', accent: '#0284c7', accent2: '#0369a1', softBg: '#e0f2fe', softBorder: '#bae6fd', desc: 'Bright student study cards with interactive class filter chips.' },
    { key: '5', number: '05', title: 'CodeForge Tech Cohort', badge: 'Dark Bootcamp', accent: '#f59e0b', accent2: '#d97706', softBg: '#fef3c7', softBorder: '#fde68a', isDark: true, desc: 'Modern dark cohort grid for coding, DSA & weekend skill tracks.' },
  ],
  single_product: [
    { key: '1', number: '01', title: 'Slate Split Gallery', badge: 'Save 38% Funnel', accent: '#2563eb', accent2: '#1d4ed8', softBg: '#eff6ff', softBorder: '#bfdbfe', desc: 'Hero product photo, thumbnail switcher, checklist & Express Buy CTA.' },
    { key: '2', number: '02', title: 'Cream Wellness Launch', badge: '4.9★ Editorial', accent: '#b45309', accent2: '#d97706', softBg: '#fef3c7', softBorder: '#fde68a', desc: 'Centered social-proof hero with clean In-The-Box breakdown.' },
    { key: '3', number: '03', title: 'Botanical Spec Grid', badge: 'Benefit Tiles', accent: '#047857', accent2: '#059669', softBg: '#d1fae5', softBorder: '#a7f3d0', desc: '2x2 highlighted key metric cards beside tall editorial product imagery.' },
    { key: '4', number: '04', title: 'Crimson Flash Deal', badge: 'Urgency Drop', accent: '#e11d48', accent2: '#be123c', softBg: '#ffe4e6', softBorder: '#fecdd3', desc: 'Top stock urgency bar + bold offer pricing box & COD checkout.' },
    { key: '5', number: '05', title: 'Obsidian Reference Drop', badge: 'Dark Flagship', accent: '#f59e0b', accent2: '#d97706', softBg: '#fef3c7', softBorder: '#fde68a', isDark: true, desc: 'Sleek matte dark launch page engineered for premium flagship gear.' },
  ],
};

export function buildCategoryPreviewSite(
  type: SiteType,
  variantKey: string,
  base?: Partial<SiteData>
): SiteData {
  const opt =
    (CATEGORY_TEMPLATE_OPTIONS[type] || []).find((o) => o.key === variantKey) ||
    CATEGORY_TEMPLATE_OPTIONS[type]?.[0];
  const common: SiteData = {
    id: base?.id || `preview-${type}-${variantKey}`,
    name: base?.name || 'Linkal Studio Demo',
    slug: base?.slug || 'demo',
    type,
    status: 'draft',
    whatsappNumber: base?.whatsappNumber || '919876543210',
    logoUrl: base?.logoUrl,
    themeColor: opt?.accent || base?.themeColor || '#2563eb',
    fontFamily: base?.fontFamily || 'Plus Jakarta Sans',
    bannerSlider: base?.bannerSlider || [],
    createdAt: base?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    templateVariant: variantKey,
    announcementBarEnabled: false,
  };

  if (type === 'wedding_card') {
    return {
      ...common,
      name: 'Rohan & Aditi',
      weddingCard: {
        themeId: variantKey,
        defaultLanguage: base?.weddingCard?.defaultLanguage || 'en',
        groomName: base?.weddingCard?.groomName || 'Rohan Mehta',
        brideName: base?.weddingCard?.brideName || 'Aditi Sharma',
        groomParents: base?.weddingCard?.groomParents || 'Mrs. Sunita & Mr. Arvind Mehta',
        brideParents: base?.weddingCard?.brideParents || 'Mrs. Kavita & Mr. Rajesh Sharma',
        weddingDate: base?.weddingCard?.weddingDate || '2027-02-18',
        venueName: base?.weddingCard?.venueName || 'The Royal Orchid Palace',
        venueAddress: base?.weddingCard?.venueAddress || '123 Palace Road, Sadashivanagar, Bengaluru, Karnataka',
        venueMapUrl: base?.weddingCard?.venueMapUrl || 'https://maps.google.com/?q=Bengaluru+Palace',
        rsvpPhone: base?.weddingCard?.rsvpPhone || common.whatsappNumber,
        weddingHashtag: base?.weddingCard?.weddingHashtag || '#RohanWedsAditi',
        events: (base?.weddingCard?.events && base.weddingCard.events.length > 0)
          ? base.weddingCard.events
          : [
              { id: 'ev-1', name: 'Mehendi & Sangeet', date: 'Feb 17, 2027', time: '6:30 PM Onwards', venue: 'Lotus Courtyard' },
              { id: 'ev-2', name: 'Wedding Muhurat Ceremony', date: 'Feb 18, 2027', time: '10:45 AM', venue: 'Royal Pavilion' },
              { id: 'ev-3', name: 'Grand Reception Feast', date: 'Feb 18, 2027', time: '7:30 PM', venue: 'Palace Gardens' },
            ],
      },
    };
  }

  if (type === 'restaurant') {
    return {
      ...common,
      name: base?.name && !/turkish\s*zaika/i.test(base.name) ? base.name : 'Saffron Leaf Veg Kitchen',
      restaurantLoadingAnimation: false,
      restaurantMenu: [
        { id: 'v-1', name: 'Paneer Tikka Angara', category: 'Starters', price: '280', isVeg: true, badge: 'Bestseller', description: 'Smoked cottage cheese cubes marinated in curd, Kashmiri chili & charred over glowing coals.', imageUrl: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&auto=format&fit=crop&q=80' },
        { id: 'v-2', name: 'Royal Subz Dum Biryani', category: 'Rice & Biryani', price: '310', isVeg: true, badge: 'Chef Special', description: 'Aged aromatic basmati rice slow-cooked with saffron, garden vegetables & roasted cashews.', imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&auto=format&fit=crop&q=80' },
        { id: 'v-3', name: 'Dal Bukhara Makhani', category: 'Main Course', price: '260', isVeg: true, description: 'Slow-simmered whole black lentils finished with fresh churned butter and rich cream.', imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80' },
        { id: 'v-4', name: 'Pistachio Saffron Kunafa', category: 'Desserts', price: '220', isVeg: true, badge: 'Must Try', description: 'Crisp golden spun pastry layered with sweet ricotta, orange blossom syrup & pistachios.', imageUrl: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=600&auto=format&fit=crop&q=80' },
      ],
    };
  }

  return common;
}

