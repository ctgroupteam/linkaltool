import { SiteData } from '@/types/site';
import {
  escapeTemplateHtml as escapeHtml,
  getTemplatePromoBarHtml,
  normalizePhoneDigits as cleanPhone,
  normalizeTemplateVariant,
} from './catalog';

export interface SuitePalette {
  bg: string;
  surf: string;
  soft: string;
  border: string;
  accent: string;
  text: string;
  muted: string;
  dark: boolean;
}

const ECOM_PALETTES: Record<'1' | '2' | '3' | '4' | '5', SuitePalette> = {
  '1': { bg: '#f8fafc', surf: '#ffffff', soft: '#eff6ff', border: '#e2e8f0', accent: '#2563eb', text: '#0f172a', muted: '#64748b', dark: false },
  '2': { bg: '#f6fbf8', surf: '#ffffff', soft: '#ecfdf5', border: '#d1fae5', accent: '#047857', text: '#064e3b', muted: '#4b5563', dark: false },
  '3': { bg: '#fffbf7', surf: '#ffffff', soft: '#ffedd5', border: '#fed7aa', accent: '#c2410c', text: '#431407', muted: '#78350f', dark: false },
  '4': { bg: '#f8fafc', surf: '#ffffff', soft: '#eef2ff', border: '#e0e7ff', accent: '#4f46e5', text: '#1e1b4b', muted: '#64748b', dark: false },
  '5': { bg: '#09090b', surf: '#141418', soft: '#1c1c22', border: '#27272a', accent: '#f59e0b', text: '#fafafa', muted: '#a1a1aa', dark: true },
};

const ELEC_PALETTES: Record<'1' | '2' | '3' | '4' | '5', SuitePalette> = {
  '1': { bg: '#ffffff', surf: '#f8fafc', soft: '#eff6ff', border: '#e2e8f0', accent: '#0284c7', text: '#0f172a', muted: '#64748b', dark: false },
  '2': { bg: '#f0f6ff', surf: '#ffffff', soft: '#dbeafe', border: '#bfdbfe', accent: '#2563eb', text: '#0f172a', muted: '#475569', dark: false },
  '3': { bg: '#f8fafc', surf: '#ffffff', soft: '#e2e8f0', border: '#cbd5e1', accent: '#0f172a', text: '#0f172a', muted: '#475569', dark: false },
  '4': { bg: '#f4fbf8', surf: '#ffffff', soft: '#d1fae5', border: '#a7f3d0', accent: '#047857', text: '#064e3b', muted: '#4b5563', dark: false },
  '5': { bg: '#09090b', surf: '#141418', soft: '#1c1c22', border: '#27272a', accent: '#f59e0b', text: '#fafafa', muted: '#a1a1aa', dark: true },
};

const SALON_PALETTES: Record<'1' | '2' | '3' | '4' | '5', SuitePalette> = {
  '1': { bg: '#fff7f9', surf: '#ffffff', soft: '#fce7f3', border: '#fbcfe8', accent: '#be185d', text: '#4c0519', muted: '#831843', dark: false },
  '2': { bg: '#f3faf6', surf: '#ffffff', soft: '#dcfce7', border: '#bbf7d0', accent: '#047857', text: '#064e3b', muted: '#374151', dark: false },
  '3': { bg: '#fcf9f2', surf: '#ffffff', soft: '#fef3c7', border: '#fde68a', accent: '#92400e', text: '#451a03', muted: '#785134', dark: false },
  '4': { bg: '#f8fafc', surf: '#ffffff', soft: '#eef2ff', border: '#e0e7ff', accent: '#4338ca', text: '#1e1b4b', muted: '#64748b', dark: false },
  '5': { bg: '#09090b', surf: '#141418', soft: '#1c1c22', border: '#27272a', accent: '#f59e0b', text: '#fafafa', muted: '#a1a1aa', dark: true },
};

const SINGLE_PALETTES: Record<'1' | '2' | '3' | '4' | '5', SuitePalette> = {
  '1': { bg: '#f8fafc', surf: '#ffffff', soft: '#eff6ff', border: '#e2e8f0', accent: '#2563eb', text: '#0f172a', muted: '#64748b', dark: false },
  '2': { bg: '#fcf9f2', surf: '#ffffff', soft: '#fef3c7', border: '#fde68a', accent: '#b45309', text: '#451a03', muted: '#785134', dark: false },
  '3': { bg: '#f3faf6', surf: '#ffffff', soft: '#d1fae5', border: '#a7f3d0', accent: '#047857', text: '#064e3b', muted: '#374151', dark: false },
  '4': { bg: '#fff7f7', surf: '#ffffff', soft: '#ffe4e6', border: '#fecdd3', accent: '#e11d48', text: '#4c0519', muted: '#881337', dark: false },
  '5': { bg: '#09090b', surf: '#141418', soft: '#1c1c22', border: '#27272a', accent: '#f59e0b', text: '#fafafa', muted: '#a1a1aa', dark: true },
};

function renderVariantLayoutCss(v: '1' | '2' | '3' | '4' | '5', pal: SuitePalette, accent: string, fontFamily: string): string {
  return `
    :root {
      --primary: ${accent};
      --bg: ${pal.bg};
      --surf: ${pal.surf};
      --soft: ${pal.soft};
      --border: ${pal.border};
      --text: ${pal.text};
      --muted: ${pal.muted};
      --btn-fg: ${pal.dark ? '#111827' : '#ffffff'};
      --font: '${fontFamily}', 'Plus Jakarta Sans', sans-serif;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { max-width: 100vw; overflow-x: hidden; }
    body { background: var(--bg); color: var(--text); font-family: var(--font); min-height: 100vh; padding-bottom: 5.5rem; }
    img { max-width: 100%; display: block; }
    .announcement-bar { background: var(--primary); color: var(--btn-fg); text-align: center; padding: 8px 14px; font-size: 12px; font-weight: 700; }
    .container { max-width: 1140px; margin: 0 auto; padding: 0 18px; }
    .brand-bar { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; border-bottom: 1px solid var(--border); gap: 12px; }
    .brand-left { display: flex; align-items: center; gap: 10px; }
    .brand-logo { width: 38px; height: 38px; border-radius: 10px; object-fit: cover; border: 1px solid var(--border); }
    .brand-name { font-family: 'Cinzel', serif; font-size: 19px; font-weight: 800; color: var(--text); }
    .btn-primary { background: var(--primary); color: var(--btn-fg); text-decoration: none; padding: 9px 16px; border-radius: 9px; font-weight: 800; font-size: 12.5px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; border: none; cursor: pointer; }
    .card { background: var(--surf); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; display: flex; flex-direction: column; }
    .card-img { width: 100%; object-fit: cover; }
    .card-body { padding: 13px; display: flex; flex-direction: column; flex: 1; }
    .card-title { font-size: 14.5px; font-weight: 800; color: var(--text); margin-bottom: 4px; }
    .card-desc { font-size: 12px; color: var(--muted); line-height: 1.45; margin-bottom: 10px; flex: 1; }
    .card-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 9px; border-top: 1px solid var(--border); }
    .price-tag { font-size: 15px; font-weight: 900; color: var(--primary); }
    .wa-sticky { position: fixed; bottom: 0; left: 0; right: 0; background: var(--surf); border-top: 1px solid var(--border); padding: 10px 16px; display: flex; justify-content: space-between; align-items: center; z-index: 60; }

    /* Desktop Structural Layouts per Variant v1..v5 */
    .v-shell-1 { display: grid; grid-template-columns: 1fr 270px; gap: 20px; align-items: start; margin-top: 18px; }
    .v-grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
    .v-drawer { background: var(--surf); border: 1px solid var(--border); border-radius: 16px; padding: 16px; position: sticky; top: 16px; }
    .v-hero-split { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; background: var(--soft); border: 1px solid var(--border); border-radius: 18px; padding: 22px; margin: 18px 0; align-items: center; }
    .v-grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
    .v-bento-3 { display: grid; grid-template-columns: 1.3fr 1fr 1fr; gap: 14px; margin: 18px 0; }
    .v-sidebar-shell { display: grid; grid-template-columns: 220px 1fr; gap: 20px; margin-top: 18px; }
    .v-list-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .v-list-card { background: var(--surf); border: 1px solid var(--border); border-radius: 12px; padding: 11px; display: flex; gap: 12px; align-items: center; }
    .v-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 16px; }

    /* Bespoke Distinct Mobile UI per Variant (NEVER the same across v1..v5!) */
    @media (max-width: 768px) {
      .container { padding: 0 12px; }
      ${v === '1' ? `.v-shell-1 { grid-template-columns: 1fr; } .v-drawer { display: none; } .v-grid-2 { grid-template-columns: repeat(2, 1fr); gap: 10px; } .card-img { height: 110px; }` : ''}
      ${v === '2' ? `.v-hero-split { grid-template-columns: 1fr; padding: 14px; gap: 12px; } .v-grid-4 { grid-template-columns: 1fr; gap: 12px; } .card-img { height: 180px; }` : ''}
      ${v === '3' ? `.v-bento-3 { grid-template-columns: 1fr; } .v-bento-sub { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }` : ''}
      ${v === '4' ? `.v-sidebar-shell { grid-template-columns: 1fr; } .v-sidebar-cats { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 4px; } .v-list-grid { grid-template-columns: 1fr; gap: 10px; }` : ''}
      ${v === '5' ? `.v-grid-3 { grid-template-columns: 1fr; gap: 14px; } .card-img { height: 185px; }` : ''}
    }
  `;
}

function buildWaUrl(phone: string, text: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function generateEcommerceOrElectronicsHtml(
  site: SiteData,
  options?: { isPreview?: boolean }
): string {
  const isPreview = Boolean(options?.isPreview);
  const v = normalizeTemplateVariant(site.templateVariant || site.templateId);
  const isElec = site.type === 'electronics';
  const pal = (isElec ? ELEC_PALETTES : ECOM_PALETTES)[v];
  const themeColor = site.themeColor || pal.accent;
  const fontFamily = site.fontFamily || 'Plus Jakarta Sans';
  const phone = cleanPhone(site.whatsappNumber || '919876543210');
  const siteTitle = escapeHtml(site.name || (isElec ? 'NovaTech Electronics' : 'Atelier D2C Store'));

  const defaultProducts = isElec
    ? [
        { id: 'el-1', name: 'Pulse ANC Studio Pods', price: '2,999', description: '48dB Hybrid ANC • 40h Playback • USB-C Fast Charge', badge: '1-Yr Warranty', imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80' },
        { id: 'el-2', name: 'Ultra OLED Smart Watch', price: '4,499', description: 'AMOLED Always-On • Bluetooth Calling • IP68 Waterproof', badge: 'Bestseller', imageUrl: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&auto=format&fit=crop&q=80' },
        { id: 'el-3', name: 'ProBook Air M-Series', price: '64,990', description: '16GB RAM • 512GB NVMe • GST Billing Available', badge: 'Flagship', imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80' },
        { id: 'el-4', name: 'BassPulse Soundbar 60W', price: '3,799', description: '60W Stereo • BT 5.3 • HDMI ARC + Optical Input', badge: 'Save 25%', imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format&fit=crop&q=80' },
      ]
    : [
        { id: 'ec-1', name: 'Wireless Studio ANC Headphones', price: '2,499', description: 'Studio acoustics with 45h battery & rapid USB-C.', badge: 'Bestseller', imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80' },
        { id: 'ec-2', name: 'Everyday Full-Grain Tote Bag', price: '3,199', description: 'Hand-stitched minimal carryall with laptop sleeve.', badge: 'New Arrival', imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop&q=80' },
        { id: 'ec-3', name: 'Aero Knit Everyday Runners', price: '1,899', description: 'Breathable knit mesh upper with cloud foam sole.', badge: 'Trending', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80' },
        { id: 'ec-4', name: 'Insulated Matte Steel Flask', price: '999', description: 'Double-wall 750ml keeps drinks ice cold for 24 hrs.', badge: 'Eco Choice', imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80' },
      ];

  const items = (site.products && site.products.length > 0) ? site.products : defaultProducts;
  const heroImg = site.bannerSlider?.[0]?.imageUrl || items[0].imageUrl;
  const promoHtml = getTemplatePromoBarHtml(isPreview, themeColor, 'Create your online store in 30 seconds', pal.dark);

  const cardGrid = (cls: string, h = 165) => `
    <div class="${cls}">
      ${items.map((p) => {
        const wa = buildWaUrl(phone, `Hi ${siteTitle}, I would like to order: ${p.name} (₹${p.price}).`);
        return `
        <article class="card">
          <img src="${escapeHtml(p.imageUrl)}" alt="${escapeHtml(p.name)}" class="card-img" style="height:${h}px;" loading="lazy"/>
          <div class="card-body">
            ${p.badge ? `<span style="font-size:10px;font-weight:800;color:var(--primary);margin-bottom:4px;">${escapeHtml(p.badge)}</span>` : ''}
            <h3 class="card-title">${escapeHtml(p.name)}</h3>
            <p class="card-desc">${escapeHtml(p.description || '')}</p>
            <div class="card-footer">
              <strong class="price-tag">₹${escapeHtml(p.price)}</strong>
              <a href="${wa}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="padding:6px 11px;font-size:11.5px;">Order</a>
            </div>
          </div>
        </article>`;
      }).join('')}
    </div>`;

  let bodyInner = '';
  if (v === '1') {
    bodyInner = `
      <div class="v-shell-1">
        ${cardGrid('v-grid-2', 165)}
        <aside class="v-drawer">
          <strong style="font-size:14px;display:block;margin-bottom:10px;">Quick Selection (${Math.min(2, items.length)})</strong>
          ${items.slice(0, 2).map((p) => `<div style="display:flex;justify-content:space-between;font-size:12px;padding:7px 0;border-bottom:1px solid var(--border);"><span>${escapeHtml(p.name)}</span><strong>₹${escapeHtml(p.price)}</strong></div>`).join('')}
          <a href="${buildWaUrl(phone, `Hi ${siteTitle}, I want to checkout on WhatsApp!`)}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="width:100%;margin-top:14px;background:#25D366;color:#fff;">Checkout on WhatsApp</a>
        </aside>
      </div>`;
  } else if (v === '2') {
    bodyInner = `
      <section class="v-hero-split">
        <div>
          <span style="font-size:10.5px;font-weight:800;color:var(--primary);letter-spacing:1.2px;">${isElec ? 'PRO HARDWARE' : 'CURATED D2C'}</span>
          <h2 style="font-family:'Cinzel',serif;font-size:28px;font-weight:800;margin:6px 0 12px;">${escapeHtml(site.bannerSlider?.[0]?.title || site.name)}</h2>
          <a href="#catalog" class="btn-primary">Explore Collection &rarr;</a>
        </div>
        <img src="${escapeHtml(heroImg)}" alt="${siteTitle}" style="width:100%;height:190px;object-fit:cover;border-radius:12px;"/>
      </section>
      <div id="catalog">${cardGrid('v-grid-4', 155)}</div>`;
  } else if (v === '3') {
    bodyInner = `
      <div class="v-bento-3">
        <div style="position:relative;border-radius:16px;overflow:hidden;min-height:280px;">
          <img src="${escapeHtml(heroImg)}" alt="${siteTitle}" style="width:100%;height:100%;object-fit:cover;"/>
          <div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(0,0,0,0.78));padding:18px;display:flex;flex-direction:column;justify-content:flex-end;color:#fff;">
            <strong style="font-size:19px;">${siteTitle}</strong>
            <span style="font-size:11.5px;opacity:0.9;">Direct Pan-India Express Delivery</span>
          </div>
        </div>
        <div class="v-bento-sub" style="display:flex;flex-direction:column;gap:12px;">${items.slice(0, 2).map((p) => `<article class="card"><img src="${escapeHtml(p.imageUrl)}" class="card-img" style="height:105px;"/><div class="card-body" style="padding:10px;"><strong style="font-size:12.5px;">${escapeHtml(p.name)}</strong><div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;"><strong class="price-tag" style="font-size:13px;">₹${escapeHtml(p.price)}</strong><a href="${buildWaUrl(phone, `Order ${p.name}`)}" target="_blank" class="btn-primary" style="padding:4px 9px;font-size:10.5px;">Buy</a></div></div></article>`).join('')}</div>
        <div class="v-bento-sub" style="display:flex;flex-direction:column;gap:12px;">${items.slice(2, 4).map((p) => `<article class="card"><img src="${escapeHtml(p.imageUrl)}" class="card-img" style="height:105px;"/><div class="card-body" style="padding:10px;"><strong style="font-size:12.5px;">${escapeHtml(p.name)}</strong><div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;"><strong class="price-tag" style="font-size:13px;">₹${escapeHtml(p.price)}</strong><a href="${buildWaUrl(phone, `Order ${p.name}`)}" target="_blank" class="btn-primary" style="padding:4px 9px;font-size:10.5px;">Buy</a></div></div></article>`).join('')}</div>
      </div>`;
  } else if (v === '4') {
    bodyInner = `
      <div class="v-sidebar-shell">
        <aside class="v-sidebar-cats">
          ${['All Items', 'Featured', 'New Arrivals', 'Top Rated'].map((c, idx) => `<span style="display:block;padding:8px 12px;border-radius:9px;margin-bottom:5px;font-size:12px;font-weight:800;white-space:nowrap;background:${idx === 0 ? 'var(--primary)' : 'var(--surf)'};color:${idx === 0 ? 'var(--btn-fg)' : 'var(--muted)'};border:1px solid var(--border);">${c}</span>`).join('')}
        </aside>
        <div class="v-list-grid">
          ${items.map((p) => `<div class="v-list-card"><img src="${escapeHtml(p.imageUrl)}" alt="${escapeHtml(p.name)}" style="width:82px;height:82px;border-radius:10px;object-fit:cover;flex-shrink:0;"/><div style="flex:1;min-width:0;"><div style="font-size:13.5px;font-weight:800;color:var(--text);">${escapeHtml(p.name)}</div><div style="font-size:11px;color:var(--muted);margin:3px 0 6px;">${escapeHtml(p.description || '')}</div><div style="display:flex;justify-content:space-between;align-items:center;"><strong class="price-tag" style="font-size:14px;">₹${escapeHtml(p.price)}</strong><a href="${buildWaUrl(phone, `Hi, ordering ${p.name}`)}" target="_blank" class="btn-primary" style="padding:5px 10px;font-size:11px;">+ Add</a></div></div></div>`).join('')}
        </div>
      </div>`;
  } else {
    bodyInner = `
      <section style="background:var(--surf);border:1px solid var(--border);border-radius:16px;padding:18px 22px;margin-top:16px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">
        <div><span style="font-size:10px;font-weight:800;color:var(--primary);letter-spacing:1.4px;">EXCLUSIVE SERIES</span><h2 style="font-family:'Cinzel',serif;font-size:24px;margin-top:4px;">${siteTitle}</h2></div>
        <a href="${buildWaUrl(phone, `Hi ${siteTitle}, interested in flagship drop`)}" target="_blank" class="btn-primary">Shop VIP Drop &rarr;</a>
      </section>
      ${cardGrid('v-grid-3', 185)}`;
  }

  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0,maximum-scale=1.0,user-scalable=no"><title>${siteTitle}</title><link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;800&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet"><style>${renderVariantLayoutCss(v, pal, themeColor, fontFamily)}</style></head><body>${promoHtml}${site.announcementBarEnabled !== false && site.announcementText ? `<div class="announcement-bar">${escapeHtml(site.announcementText)}</div>` : ''}<div class="container"><header class="brand-bar"><div class="brand-left">${site.logoUrl ? `<img src="${escapeHtml(site.logoUrl)}" alt="${siteTitle}" class="brand-logo">` : ''}<span class="brand-name">${siteTitle}</span></div><a href="${buildWaUrl(phone, `Hi ${siteTitle}, I would like to inquire about an order.`)}" target="_blank" rel="noopener noreferrer" class="btn-primary">WhatsApp Store</a></header>${bodyInner}</div><footer class="wa-sticky"><span style="font-weight:800;font-size:13px;">${siteTitle}</span><a href="${buildWaUrl(phone, `Hi ${siteTitle}, please help me order.`)}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="background:#25D366;color:#fff;border-radius:99px;">Chat on WhatsApp</a></footer></body></html>`;
}

export function generateSalonHtml(
  site: SiteData,
  options?: { isPreview?: boolean }
): string {
  const isPreview = Boolean(options?.isPreview);
  const v = normalizeTemplateVariant(site.templateVariant || site.templateId);
  const pal = SALON_PALETTES[v];
  const themeColor = site.themeColor || pal.accent;
  const fontFamily = site.fontFamily || 'Plus Jakarta Sans';
  const phone = cleanPhone(site.whatsappNumber || '919876543210');
  const siteTitle = escapeHtml(site.name || 'Velvet Salon & Spa Studio');
  const services = (site.products && site.products.length > 0)
    ? site.products
    : [
        { id: 'sal-1', name: 'Keratin Hair Ritual', price: '1,499', description: '60 min • Deep Wash + Blowdry', badge: 'Popular', imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=700&auto=format&fit=crop&q=80' },
        { id: 'sal-2', name: 'Organic HydraGlow Facial', price: '1,299', description: '45 min • Gentle Exfoliation & Glow', badge: 'Skincare', imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&auto=format&fit=crop&q=80' },
        { id: 'sal-3', name: 'Aroma Deep Relaxation Spa', price: '1,899', description: '60 min • Hot Stone & Essential Oils', badge: 'Relaxing', imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=700&auto=format&fit=crop&q=80' },
        { id: 'sal-4', name: 'Bridal HD Glam Package', price: '8,999', description: '120 min • Trial + Full Hair & Draping', badge: 'Bridal', imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&auto=format&fit=crop&q=80' },
      ];
  const promoHtml = getTemplatePromoBarHtml(isPreview, themeColor, 'Create your salon booking website in 30s', pal.dark);

  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0,maximum-scale=1.0,user-scalable=no"><title>${siteTitle} • Book Appointment</title><link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;800&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet"><style>${renderVariantLayoutCss(v, pal, themeColor, fontFamily)}</style></head><body>${promoHtml}${site.announcementBarEnabled !== false && site.announcementText ? `<div class="announcement-bar">${escapeHtml(site.announcementText)}</div>` : ''}<div class="container"><header class="brand-bar"><div class="brand-left">${site.logoUrl ? `<img src="${escapeHtml(site.logoUrl)}" alt="${siteTitle}" class="brand-logo">` : ''}<span class="brand-name">${siteTitle}</span></div><a href="${buildWaUrl(phone, `Hi ${siteTitle}, I would like to book an appointment slot.`)}" target="_blank" class="btn-primary">Book Slot</a></header><section class="v-hero-split"><div><span style="font-size:10.5px;font-weight:800;color:var(--primary);letter-spacing:1.2px;">OPEN TODAY • 10 AM – 9 PM</span><h1 style="font-family:'Cinzel',serif;font-size:28px;margin:6px 0 8px;">Relax, Refresh &amp; Glow</h1><p style="font-size:12.5px;color:var(--muted);margin-bottom:12px;">Instant 1-tap appointment booking via WhatsApp with senior stylists.</p><a href="${buildWaUrl(phone, `Hi ${siteTitle}, please confirm next available slot!`)}" target="_blank" class="btn-primary">Book Appointment on WhatsApp</a></div><img src="${escapeHtml(services[0].imageUrl)}" alt="${siteTitle}" style="width:100%;height:185px;object-fit:cover;border-radius:14px;"/></section><div class="${v === '4' || v === '1' ? 'v-list-grid' : 'v-grid-2'}" style="margin-top:16px;">${services.map((s) => `<div class="v-list-card"><img src="${escapeHtml(s.imageUrl)}" alt="${escapeHtml(s.name)}" style="width:84px;height:84px;border-radius:10px;object-fit:cover;flex-shrink:0;"/><div style="flex:1;"><strong style="font-size:14px;display:block;">${escapeHtml(s.name)}</strong><span style="font-size:11.5px;color:var(--muted);display:block;margin:3px 0 6px;">${escapeHtml(s.description || '')}</span><div style="display:flex;justify-content:space-between;align-items:center;"><strong class="price-tag">₹${escapeHtml(s.price)}</strong><a href="${buildWaUrl(phone, `Hi ${siteTitle}, I want to book: ${s.name} (₹${s.price}).`)}" target="_blank" class="btn-primary" style="padding:5px 11px;font-size:11px;">Book Slot</a></div></div></div>`).join('')}</div></div><footer class="wa-sticky"><span style="font-weight:800;font-size:13px;">${siteTitle}</span><a href="${buildWaUrl(phone, `Hi ${siteTitle}, I want to book an appointment.`)}" target="_blank" class="btn-primary" style="background:#25D366;color:#fff;border-radius:99px;">WhatsApp Booking</a></footer></body></html>`;
}

export function generateSingleProductHtml(
  site: SiteData,
  options?: { isPreview?: boolean }
): string {
  const isPreview = Boolean(options?.isPreview);
  const v = normalizeTemplateVariant(site.templateVariant || site.templateId);
  const pal = SINGLE_PALETTES[v];
  const themeColor = site.themeColor || pal.accent;
  const fontFamily = site.fontFamily || 'Plus Jakarta Sans';
  const phone = cleanPhone(site.whatsappNumber || '919876543210');
  const sp = site.singleProduct || {
    productName: site.name || 'SonicX Pro Flagship Edition',
    tagline: 'Engineered for All-Day Studio Comfort & Performance',
    regularPrice: '3,999',
    salePrice: '2,499',
    currency: '₹',
    description: 'Precision hardware with 48dB active noise cancellation, 50-hour fast USB-C battery, and 1-year free doorstep replacement.',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&auto=format&fit=crop&q=80',
    ],
    features: [
      '48dB Hybrid Active Cancellation & Clear Calls',
      '50-Hour Continuous Battery + 10m Quick Charge',
      'Free Express Pan-India COD & 1-Year Warranty',
    ],
    specifications: [
      { label: 'Drivers', value: '40mm Titanium' },
      { label: 'Battery', value: '50 Hours' },
      { label: 'Bluetooth', value: 'v5.3 Ultra-Low Latency' },
      { label: 'Warranty', value: '12 Months Doorstep' },
    ],
  };

  const heroImg = sp.images?.[0] || site.products?.[0]?.imageUrl || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80';
  const waUrl = buildWaUrl(phone, `Hi! I want to Express Buy "${sp.productName}" at ${sp.currency}${sp.salePrice}. Please confirm!`);
  const promoHtml = getTemplatePromoBarHtml(isPreview, themeColor, 'Launch your high-converting product page in 30s', pal.dark);

  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0,maximum-scale=1.0,user-scalable=no"><title>${escapeHtml(sp.productName)}</title><link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;800&family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet"><style>${renderVariantLayoutCss(v, pal, themeColor, fontFamily)}</style></head><body>${promoHtml}${site.announcementBarEnabled !== false && site.announcementText ? `<div class="announcement-bar">${escapeHtml(site.announcementText)}</div>` : ''}<div class="container"><header class="brand-bar"><div class="brand-left">${site.logoUrl ? `<img src="${escapeHtml(site.logoUrl)}" alt="${escapeHtml(site.name)}" class="brand-logo">` : ''}<span class="brand-name">${escapeHtml(site.name || sp.productName)}</span></div><a href="${waUrl}" target="_blank" class="btn-primary">Express Buy ${escapeHtml(sp.currency)}${escapeHtml(sp.salePrice)}</a></header><div class="v-hero-split" style="${v === '3' || v === '4' ? 'direction:rtl;' : ''}"><div style="direction:ltr;"><img id="main-sp-img" src="${escapeHtml(heroImg)}" alt="${escapeHtml(sp.productName)}" style="width:100%;height:290px;object-fit:cover;border-radius:14px;"/><div style="display:flex;gap:8px;margin-top:10px;">${(sp.images || [heroImg]).slice(0, 3).map((im) => `<img src="${escapeHtml(im)}" onclick="document.getElementById('main-sp-img').src='${escapeHtml(im)}'" style="width:68px;height:50px;object-fit:cover;border-radius:8px;border:1.5px solid var(--primary);cursor:pointer;"/>`).join('')}</div></div><div style="direction:ltr;"><span style="background:var(--soft);color:var(--primary);padding:4px 11px;border-radius:99px;font-size:11px;font-weight:800;">LIMITED LAUNCH OFFER</span><h1 style="font-size:28px;font-weight:900;margin:8px 0 6px;">${escapeHtml(sp.productName)}</h1><p style="font-size:13px;color:var(--muted);line-height:1.5;margin-bottom:10px;">${escapeHtml(sp.description)}</p><div style="font-size:24px;font-weight:900;color:var(--primary);margin-bottom:12px;">${escapeHtml(sp.currency)}${escapeHtml(sp.salePrice)} <span style="font-size:14px;text-decoration:line-through;color:var(--muted);">${escapeHtml(sp.currency)}${escapeHtml(sp.regularPrice)}</span></div>${(sp.features || []).map((f) => `<div style="font-size:12.5px;margin-bottom:6px;">&#10003; ${escapeHtml(f)}</div>`).join('')}<a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="width:100%;margin-top:14px;padding:12px;font-size:14px;">Express Buy on WhatsApp &rarr;</a></div></div><div class="v-grid-4" style="margin-top:16px;">${(sp.specifications || []).map((s) => `<div class="card" style="padding:14px;text-align:center;"><strong style="font-size:15px;color:var(--primary);">${escapeHtml(s.value)}</strong><span style="font-size:11.5px;color:var(--muted);margin-top:3px;">${escapeHtml(s.label)}</span></div>`).join('')}</div></div><footer class="wa-sticky"><span style="font-weight:800;font-size:13px;">${escapeHtml(sp.productName)} &bull; ${escapeHtml(sp.currency)}${escapeHtml(sp.salePrice)}</span><a href="${waUrl}" target="_blank" class="btn-primary" style="background:#25D366;color:#fff;border-radius:99px;">Order COD Now</a></footer></body></html>`;
}

