import { SiteData } from '@/types/site';
import {
  escapeTemplateHtml as escapeHtml,
  getTemplatePromoBarHtml,
  normalizePhoneDigits as cleanPhone,
  normalizeTemplateVariant,
} from './catalog';

const BOUTIQUE_PALETTES = {
  '1': { bg: '#fffcf9', surf: '#ffffff', soft: '#fdf2f8', border: '#e8ddd6', primary: '#9f1239', text: '#292524', muted: '#78716c', dark: false },
  '2': { bg: '#fff7f9', surf: '#ffffff', soft: '#ffe4e6', border: '#fecdd3', primary: '#be123c', text: '#4c0519', muted: '#881337', dark: false },
  '3': { bg: '#f4faf6', surf: '#ffffff', soft: '#dcfce7', border: '#bbf7d0', primary: '#047857', text: '#064e3b', muted: '#4b5563', dark: false },
  '4': { bg: '#fffdf7', surf: '#ffffff', soft: '#fef3c7', border: '#fde68a', primary: '#b45309', text: '#451a03', muted: '#785134', dark: false },
  '5': { bg: '#09090b', surf: '#141418', soft: '#1c1c22', border: '#27272a', primary: '#f59e0b', text: '#fafafa', muted: '#a1a1aa', dark: true },
} as const;

export function generateBoutiqueHtml(
  site: SiteData,
  options?: { isPreview?: boolean }
): string {
  const isPreview = Boolean(options?.isPreview);
  const v = normalizeTemplateVariant(site.templateVariant || site.templateId);
  const pal = BOUTIQUE_PALETTES[v];
  const phone = cleanPhone(site.whatsappNumber || '919876543210');
  const siteTitle = escapeHtml(site.name || 'Aura Couture & Designer Boutique');
  const themeColor = site.themeColor || pal.primary;
  const fontFamily = site.fontFamily || 'Plus Jakarta Sans';

  const items = (site.boutiqueLookbook && site.boutiqueLookbook.length > 0)
    ? site.boutiqueLookbook
    : (site.products && site.products.length > 0)
    ? site.products
    : [
        { id: 'bt-1', name: 'Banarasi Pure Katan Silk Saree', price: '4,899', description: 'Handcrafted zari weaving with rich pallu and unstitched blouse piece (Sizes S-XXL).', imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&auto=format&fit=crop&q=80', badge: 'Handloom Pure' },
        { id: 'bt-2', name: 'Royal Velvet Embroidered Lehenga', price: '12,499', description: 'Intricate zardozi and sequin embroidery with matching net dupatta.', imageUrl: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=700&auto=format&fit=crop&q=80', badge: 'Bridal Edit' },
        { id: 'bt-3', name: 'Chanderi Silk Anarkali Set', price: '3,499', description: 'Floor-length flared silhouette with gotta patti detailing (S, M, L, XL, XXL).', imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=700&auto=format&fit=crop&q=80', badge: 'Bestseller' },
        { id: 'bt-4', name: 'Organza Floral Pastel Saree', price: '2,899', description: 'Airy lightweight organza with hand-painted florals and scalloped borders.', imageUrl: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=700&auto=format&fit=crop&q=80' },
      ];

  const promoHtml = getTemplatePromoBarHtml(isPreview, themeColor, 'Launch your boutique lookbook in 30 seconds', pal.dark);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>${siteTitle} • Designer Boutique</title>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: ${themeColor};
      --bg: ${pal.bg};
      --card: ${pal.surf};
      --soft: ${pal.soft};
      --border: ${pal.border};
      --text: ${pal.text};
      --muted: ${pal.muted};
      --gold: #d97706;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { max-width: 100vw; width: 100%; overflow-x: hidden; }
    body { background: var(--bg); color: var(--text); font-family: '${fontFamily}', 'Plus Jakarta Sans', sans-serif; min-height: 100vh; padding-bottom: 6rem; }
    img { max-width: 100%; height: auto; }
    .bt-hero { text-align: ${v === '2' ? 'left' : 'center'}; padding: 2.5rem 1.5rem; background: var(--soft); border-bottom: 1px solid var(--border); display: ${v === '2' ? 'grid' : 'block'}; ${v === '2' ? 'grid-template-columns:1fr 1fr;gap:24px;align-items:center;' : ''} }
    .bt-badge { display: inline-block; background: var(--bg); color: var(--primary); border: 1px solid var(--border); padding: 0.3rem 0.9rem; border-radius: 99px; font-size: 0.72rem; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 0.75rem; }
    .bt-title { font-family: 'Cormorant Garamond', serif; font-size: 2.75rem; font-weight: 700; color: var(--text); margin-bottom: 0.4rem; }
    .bt-tagline { color: var(--muted); font-size: 0.95rem; max-width: 540px; margin: ${v === '2' ? '0' : '0 auto'}; line-height: 1.55; }
    .bt-container { max-width: 1080px; margin: 2rem auto; padding: 0 1.25rem; }
    .bt-grid { display: grid; grid-template-columns: ${v === '4' ? '1fr 1fr' : 'repeat(auto-fill, minmax(260px, 1fr))'}; gap: 1.5rem; }
    .bt-card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; overflow: hidden; display: flex; flex-direction: ${v === '4' ? 'row' : 'column'}; transition: transform 0.25s; }
    .bt-card:hover { transform: translateY(-4px); border-color: var(--primary); }
    .bt-img-box { position: relative; ${v === '4' ? 'width:155px;height:190px;flex-shrink:0;' : 'width:100%;height:300px;'} overflow: hidden; background: var(--soft); }
    .bt-img { width: 100%; height: 100%; object-fit: cover; }
    .bt-tag { position: absolute; top: 10px; left: 10px; background: var(--primary); color: ${pal.dark ? '#111827' : '#ffffff'}; padding: 0.25rem 0.65rem; border-radius: 6px; font-size: 0.7rem; font-weight: 800; text-transform: uppercase; }
    .bt-body { padding: 1.2rem; display: flex; flex-direction: column; flex: 1; }
    .bt-item-name { font-family: 'Cormorant Garamond', serif; font-size: 1.3rem; font-weight: 700; color: var(--text); margin-bottom: 0.35rem; }
    .bt-item-desc { font-size: 0.84rem; color: var(--muted); line-height: 1.45; margin-bottom: 1rem; flex: 1; }
    .bt-card-footer { margin-top: auto; padding-top: 0.85rem; border-top: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; }
    .bt-price { font-size: 1.2rem; font-weight: 800; color: var(--primary); }
    .btn-wa-order { background: #25D366; color: #fff; text-decoration: none; padding: 0.55rem 1rem; border-radius: 10px; font-weight: 800; font-size: 0.8rem; }
    .bt-bottom-bar { position: fixed; bottom: 0; left: 0; right: 0; background: var(--card); border-top: 1px solid var(--border); padding: 0.75rem 1.25rem; display: flex; align-items: center; justify-content: space-between; z-index: 90; }
    .bt-bottom-title { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; font-weight: 700; color: var(--text); }
    .bt-bottom-cta { background: #25D366; color: #fff; text-decoration: none; padding: 0.55rem 1.2rem; border-radius: 99px; font-weight: 800; font-size: 0.82rem; }
    @media (max-width: 640px) {
      .bt-title { font-size: 2rem; }
      .bt-hero { grid-template-columns: 1fr; text-align: center; }
      .bt-grid { grid-template-columns: 1fr; }
      ${v === '1' ? '.bt-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; } .bt-img-box { height: 170px; }' : ''}
      ${v === '4' ? '.bt-card { flex-direction: row; } .bt-img-box { width: 115px; height: 145px; }' : ''}
    }
  </style>
</head>
<body>
  ${promoHtml}
  <!-- Announcement Bar if enabled -->
  ${site.announcementBarEnabled !== false && site.announcementText ? `<div style="background:var(--primary);color:#fff;padding:7px 12px;text-align:center;font-size:12px;font-weight:700;">${escapeHtml(site.announcementText)}</div>` : ''}
  <header class="bt-hero">
    <div>
      ${site.logoUrl ? `<img src="${escapeHtml(site.logoUrl)}" alt="${siteTitle}" style="width:58px;height:58px;border-radius:50%;object-fit:cover;margin:0 auto 10px;border:1.5px solid var(--primary);">` : ''}
      <span class="bt-badge">Handcrafted Atelier &bull; Sizes S-XXL</span>
      <h1 class="bt-title">${siteTitle}</h1>
      <p class="bt-tagline">Exclusive bridal sarees, custom designer lehengas &amp; artisanal ethnic couture crafted with care.</p>
    </div>
    ${v === '2' ? `<img src="${escapeHtml(items[0].imageUrl)}" alt="${siteTitle}" style="width:100%;height:220px;object-fit:cover;border-radius:16px;"/>` : ''}
  </header>
  <main class="bt-container">
    <div class="bt-grid">
      ${items.map((item) => {
        const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(`Hi ${siteTitle}, I would like to order/inquire about: ${item.name} (₹${item.price}).`)}`;
        return `
          <article class="bt-card">
            <div class="bt-img-box">
              <img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.name)}" class="bt-img" loading="lazy">
              ${item.badge ? `<span class="bt-tag">${escapeHtml(item.badge)}</span>` : ''}
            </div>
            <div class="bt-body">
              <h2 class="bt-item-name">${escapeHtml(item.name)}</h2>
              <p class="bt-item-desc">${escapeHtml(item.description || '')}</p>
              <div class="bt-card-footer">
                <span class="bt-price">₹${escapeHtml(item.price)}</span>
                <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-wa-order">Inquire Now</a>
              </div>
            </div>
          </article>`;
      }).join('')}
    </div>
  </main>
  <footer class="bt-bottom-bar">
    <span class="bt-bottom-title">${siteTitle}</span>
    <a href="https://wa.me/${phone}?text=${encodeURIComponent(`Hi ${siteTitle}, I need styling assistance.`)}" target="_blank" rel="noopener noreferrer" class="bt-bottom-cta">Stylist WhatsApp</a>
  </footer>
</body>
</html>`;
}
