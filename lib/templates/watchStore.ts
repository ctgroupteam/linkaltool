import { SiteData } from '@/types/site';
import {
  escapeTemplateHtml as escapeHtml,
  getTemplatePromoBarHtml,
  normalizePhoneDigits as cleanPhone,
  normalizeTemplateVariant,
} from './catalog';

const WATCH_PALETTES = {
  '1': { bg: '#faf7f0', surf: '#ffffff', soft: '#fef3c7', border: '#e5dec9', gold: '#92400e', text: '#292014', muted: '#6b5d47', dark: false },
  '2': { bg: '#f4f8ff', surf: '#ffffff', soft: '#dbeafe', border: '#bfdbfe', gold: '#1d4ed8', text: '#0f172a', muted: '#475569', dark: false },
  '3': { bg: '#f3f8f5', surf: '#ffffff', soft: '#d1fae5', border: '#a7f3d0', gold: '#065f46', text: '#022c22', muted: '#374151', dark: false },
  '4': { bg: '#f8fafc', surf: '#ffffff', soft: '#f1f5f9', border: '#cbd5e1', gold: '#334155', text: '#0f172a', muted: '#64748b', dark: false },
  '5': { bg: '#0a0b0e', surf: '#14171f', soft: '#1e222e', border: 'rgba(212,175,55,0.22)', gold: '#d4af37', text: '#f9fafb', muted: '#9ca3af', dark: true },
} as const;

export function generateWatchStoreHtml(
  site: SiteData,
  options?: { isPreview?: boolean }
): string {
  const isPreview = Boolean(options?.isPreview);
  const v = normalizeTemplateVariant(site.templateVariant || site.templateId);
  const pal = WATCH_PALETTES[v];
  const phone = cleanPhone(site.whatsappNumber || '919876543210');
  const siteTitle = escapeHtml(site.name || 'Chronos Luxury Timepieces');
  const themeColor = site.themeColor || pal.gold;
  const fontFamily = site.fontFamily || 'Plus Jakarta Sans';

  const watches = (site.watchItems && site.watchItems.length > 0)
    ? site.watchItems
    : (site.products && site.products.length > 0
      ? site.products.map((p, idx) => ({
          id: p.id,
          brand: 'Signature Collection',
          model: p.name,
          price: p.price,
          mrp: String(Math.round((parseFloat(p.price.replace(/[^0-9.]/g, '')) || 10000) * 1.25)),
          dialColor: idx % 2 === 0 ? 'Midnight Sunray' : 'Champagne Silver',
          caseDiameter: idx % 2 === 0 ? '40mm' : '42mm',
          movement: idx % 3 === 0 ? 'Automatic 24-Jewel' : 'Swiss Quartz',
          waterResistance: '100M (10 ATM)',
          strapMaterial: idx % 2 === 0 ? 'Oystersteel Links' : 'Italian Calfskin Leather',
          imageUrl: p.imageUrl,
          badge: p.badge || (idx === 0 ? 'Limited Edition' : undefined),
        }))
      : [
          { id: 'w-1', brand: 'Rolex Heritage', model: 'Submariner Date 41mm', price: '18,499', mrp: '24,999', dialColor: 'Cerachrom Black', caseDiameter: '41mm', movement: 'Calibre 3235 Auto', waterResistance: '300M (30 ATM)', strapMaterial: 'Oystersteel', badge: 'Exclusive', imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&auto=format&fit=crop&q=80' },
          { id: 'w-2', brand: 'Omega Masters', model: 'Seamaster Aqua Terra 150M', price: '14,299', mrp: '18,999', dialColor: 'Ice Blue', caseDiameter: '41mm', movement: 'Co-Axial Auto', waterResistance: '150M (15 ATM)', strapMaterial: 'Steel Bracelet', badge: 'Bestseller', imageUrl: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700&auto=format&fit=crop&q=80' },
          { id: 'w-3', brand: 'Patek Chrono', model: 'Nautilus Rose Gold', price: '22,999', mrp: '29,999', dialColor: 'Slate Dial', caseDiameter: '40.5mm', movement: 'Mechanical', waterResistance: '120M (12 ATM)', strapMaterial: '18K Link', badge: 'Iconic', imageUrl: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=700&auto=format&fit=crop&q=80' },
          { id: 'w-4', brand: 'Tag Heuer Pro', model: 'Monaco Chronograph', price: '12,499', mrp: '16,500', dialColor: 'Sunray Blue', caseDiameter: '39mm', movement: 'Calibre Heuer 02', waterResistance: '100M', strapMaterial: 'Leather Strap', imageUrl: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=700&auto=format&fit=crop&q=80' },
        ]);

  const promoHtml = getTemplatePromoBarHtml(isPreview, themeColor, 'Launch your luxury watch showroom in 30s', pal.dark);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>${siteTitle} • Swiss Horology Showroom</title>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-dark: #0a0b0e;
      --bg: ${pal.bg};
      --card: ${pal.surf};
      --soft: ${pal.soft};
      --border: ${pal.border};
      --gold: ${themeColor};
      --text: ${pal.text};
      --muted: ${pal.muted};
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { max-width: 100vw; overflow-x: hidden; }
    body { background: var(--bg); color: var(--text); font-family: '${fontFamily}', 'Plus Jakarta Sans', sans-serif; min-height: 100vh; padding-bottom: 6rem; }
    .loader-crown { display: ${isPreview ? 'none' : 'flex'}; position: fixed; inset: 0; background: var(--bg-dark); z-index: 99999; align-items: center; justify-content: center; flex-direction: column; color: #d4af37; transition: opacity 0.5s; }
    .loader-crown.hidden { opacity: 0; pointer-events: none; visibility: hidden; }
    .crown-ring { width: 64px; height: 64px; border: 2px solid #d4af37; border-radius: 50%; display: flex; align-items: center; justify-content: center; animation: crownPulse 1.6s infinite ease-in-out; font-family: 'Cinzel', serif; font-size: 24px; font-weight: 800; }
    @keyframes crownPulse { 0%, 100% { transform: scale(1); opacity: 0.85; } 50% { transform: scale(1.08); opacity: 1; } }

    .watch-hero { text-align: center; padding: 2.5rem 1.25rem; border-bottom: 1px solid var(--border); background: ${v === '2' ? 'linear-gradient(135deg,#1d4ed8,#0f172a);color:#fff;' : 'var(--bg)'}; }
    .watch-hero img.brand-logo { width: 58px; height: 58px; border-radius: 50%; object-fit: cover; margin: 0 auto 10px; border: 2px solid var(--gold); }
    .watch-title { font-family: 'Cinzel', serif; font-size: 2.4rem; font-weight: 800; margin-bottom: 6px; }
    .container { max-width: 1120px; margin: 2rem auto; padding: 0 1.25rem; }
    .watch-grid { display: grid; grid-template-columns: ${v === '4' ? '1fr 1fr' : 'repeat(auto-fill, minmax(290px, 1fr))'}; gap: 1.5rem; }
    .watch-card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; overflow: hidden; display: flex; flex-direction: ${v === '4' ? 'row' : 'column'}; transition: border-color 0.25s, transform 0.25s; }
    .watch-card:hover { border-color: var(--gold); transform: translateY(-4px); }
    .watch-img-wrap { position: relative; ${v === '4' ? 'width:155px;flex-shrink:0;' : 'width:100%;height:240px;'} background: var(--soft); }
    .watch-img { width: 100%; height: 100%; object-fit: cover; }
    .watch-badge { position: absolute; top: 10px; left: 10px; background: var(--gold); color: ${pal.dark ? '#111827' : '#ffffff'}; font-size: 10px; font-weight: 800; padding: 3px 9px; border-radius: 6px; }
    .watch-body { padding: 1.15rem; display: flex; flex-direction: column; flex: 1; }
    .watch-brand { font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; color: var(--gold); }
    .watch-model { font-family: 'Cinzel', serif; font-size: 1.15rem; font-weight: 700; margin: 3px 0 8px; }
    .specs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; background: var(--soft); border-radius: 10px; padding: 8px 10px; margin-bottom: 12px; font-size: 10.5px; }
    .spec-item strong { display: block; color: var(--text); font-size: 11px; }
    .spec-item span { color: var(--muted); font-size: 9.5px; }
    .price-row { display: flex; align-items: baseline; justify-content: space-between; margin-top: auto; padding-top: 10px; border-top: 1px solid var(--border); }
    .price-now { font-size: 1.25rem; font-weight: 900; color: var(--gold); }
    .price-mrp { font-size: 0.82rem; color: var(--muted); text-decoration: line-through; margin-left: 6px; }
    .btn-buy-wa { background: var(--gold); color: ${pal.dark ? '#111827' : '#ffffff'}; text-decoration: none; padding: 0.55rem 1rem; border-radius: 9px; font-size: 0.8rem; font-weight: 800; }
    .watch-bottom-strip { position: fixed; bottom: 0; left: 0; right: 0; background: var(--card); border-top: 1px solid var(--border); padding: 10px 18px; display: flex; justify-content: space-between; align-items: center; z-index: 90; }
    .bottom-cta { background: #25D366; color: #fff; text-decoration: none; padding: 8px 16px; border-radius: 99px; font-size: 12px; font-weight: 800; }
    @media (max-width: 640px) {
      .watch-grid { grid-template-columns: 1fr; }
      ${v === '1' ? '.watch-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; } .watch-img-wrap { height: 140px; } .specs-grid { display: none; }' : ''}
      ${v === '4' ? '.watch-card { flex-direction: row; } .watch-img-wrap { width: 110px; height: auto; }' : ''}
    }
  </style>
</head>
<body>
  ${promoHtml}
  <!-- Crown Loading Entrance -->
  <div class="loader-crown" id="watch-loader">
    <div class="crown-ring">${escapeHtml((site.name || 'C')[0].toUpperCase())}</div>
    <p style="margin-top:12px;font-family:'Cinzel',serif;font-size:13px;letter-spacing:2px;">CHRONO VAULT</p>
  </div>
  <!-- Announcement Bar if enabled -->
  ${site.announcementBarEnabled !== false && site.announcementText ? `<div style="background:var(--gold);color:${pal.dark ? '#111827' : '#ffffff'};padding:7px 14px;text-align:center;font-size:12px;font-weight:700;">${escapeHtml(site.announcementText)}</div>` : ''}
  <header class="watch-hero">
    ${site.logoUrl ? `<img src="${escapeHtml(site.logoUrl)}" alt="${siteTitle}" class="brand-logo">` : ''}
    <h1 class="watch-title">${siteTitle}</h1>
    <p style="font-size:13.5px;opacity:0.85;">Authenticated Swiss Movements &bull; Insured Pan-India Concierge</p>
  </header>
  <main class="container">
    <div class="watch-grid">
      ${watches.map((w) => {
        const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(`Hi ${siteTitle}, I am interested in purchasing ${w.brand} ${w.model} (₹${w.price}).`)}`;
        return `
          <article class="watch-card">
            <div class="watch-img-wrap">
              <img src="${escapeHtml(w.imageUrl)}" alt="${escapeHtml(w.model)}" class="watch-img" loading="lazy">
              ${w.badge ? `<span class="watch-badge">${escapeHtml(w.badge)}</span>` : ''}
            </div>
            <div class="watch-body">
              <span class="watch-brand">${escapeHtml(w.brand)}</span>
              <h2 class="watch-model">${escapeHtml(w.model)}</h2>
              <div class="specs-grid">
                <div class="spec-item"><span>Case</span><strong>${escapeHtml(w.caseDiameter || '40mm')}</strong></div>
                <div class="spec-item"><span>Water Res.</span><strong>${escapeHtml(w.waterResistance || '100M')}</strong></div>
                <div class="spec-item"><span>Movement</span><strong>${escapeHtml(w.movement || 'Automatic')}</strong></div>
                <div class="spec-item"><span>Strap</span><strong>${escapeHtml(w.strapMaterial || 'Steel')}</strong></div>
              </div>
              <div class="price-row">
                <div><span class="price-now">₹${escapeHtml(w.price)}</span>${w.mrp ? `<span class="price-mrp">₹${escapeHtml(w.mrp)}</span>` : ''}</div>
                <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-buy-wa">Reserve</a>
              </div>
            </div>
          </article>`;
      }).join('')}
    </div>
  </main>
  <footer class="watch-bottom-strip">
    <span style="font-family:'Cinzel',serif;font-weight:800;font-size:13px;">${siteTitle}</span>
    <a href="https://wa.me/${phone}?text=${encodeURIComponent(`Hi ${siteTitle}, I want to schedule a private watch preview.`)}" target="_blank" rel="noopener noreferrer" class="bottom-cta">Concierge Chat</a>
  </footer>
  <script>setTimeout(function(){ var l=document.getElementById('watch-loader'); if(l) l.classList.add('hidden'); }, 500);</script>
</body>
</html>`;
}
