import { SiteData } from '@/types/site';
import {
  escapeTemplateHtml as escapeHtml,
  getTemplatePromoBarHtml,
  normalizePhoneDigits as cleanPhone,
  normalizeTemplateVariant,
} from './catalog';

const RESTAURANT_PALETTES = {
  '1': { bg: '#faf7f2', surf: '#ffffff', subtle: '#f4ede2', primary: '#0f1d38', accent: '#e11d48', gold: '#fbbf24', text: '#111827', muted: '#6b7280', border: '#e6ded3', dark: false },
  '2': { bg: '#fdf8f3', surf: '#ffffff', subtle: '#faeddd', primary: '#7c2d12', accent: '#ea580c', gold: '#f59e0b', text: '#1c1917', muted: '#57534e', border: '#ebd8c3', dark: false },
  '3': { bg: '#f4faf6', surf: '#ffffff', subtle: '#e2f4ea', primary: '#064e3b', accent: '#059669', gold: '#d97706', text: '#064e3b', muted: '#4b5563', border: '#cde8d8', dark: false },
  '4': { bg: '#fdf6f7', surf: '#ffffff', subtle: '#fae6ea', primary: '#881337', accent: '#be123c', gold: '#d97706', text: '#1f2937', muted: '#6b7280', border: '#efd3d9', dark: false },
  '5': { bg: '#0a0c12', surf: '#151924', subtle: '#1c2130', primary: '#162444', accent: '#fbbf24', gold: '#fbbf24', text: '#f9fafb', muted: '#9ca3af', border: 'rgba(255,255,255,0.1)', dark: true },
} as const;

export function generateRestaurantHtml(
  site: SiteData,
  options?: { isPreview?: boolean }
): string {
  const isPreview = Boolean(options?.isPreview);
  const v = normalizeTemplateVariant(site.templateVariant || site.templateId);
  const pal = RESTAURANT_PALETTES[v];
  const phone = cleanPhone(site.whatsappNumber || '919876543210');
  const siteTitle = escapeHtml(site.name || 'Saffron Leaf Veg Kitchen');
  const themeColor = site.themeColor || pal.accent;
  const fontFamily = site.fontFamily || 'Plus Jakarta Sans';
  const uploadedLogo = site.logoUrl ? escapeHtml(site.logoUrl) : '';
  const showLoader = site.restaurantLoadingAnimation !== false && !isPreview;

  // Pure Vegetarian Default Showcase Items (Zero Meat & Zero Unrelated Restaurant Branding)
  const menuItems = (site.restaurantMenu && site.restaurantMenu.length > 0)
    ? site.restaurantMenu
    : (site.products && site.products.length > 0
      ? site.products.map((p, idx) => ({
          id: p.id,
          name: p.name,
          category: idx % 2 === 0 ? 'Starters' : 'Main Course',
          price: p.price,
          description: p.description,
          imageUrl: p.imageUrl,
          isVeg: true,
          badge: p.badge || (idx === 0 ? 'Chef Special' : undefined),
        }))
      : [
          {
            id: 'veg-1',
            name: 'Paneer Tikka Angara',
            category: 'Starters',
            price: '280',
            description: 'Charcoal-smoked fresh cottage cheese marinated with spiced yogurt, herbs, and roasted peppers.',
            isVeg: true,
            badge: 'Bestseller',
            imageUrl: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&auto=format&fit=crop&q=80',
          },
          {
            id: 'veg-2',
            name: 'Royal Subz Dum Biryani',
            category: 'Rice & Biryani',
            price: '310',
            description: 'Aged fragrant basmati rice slow-cooked on dum with saffron, seasonal vegetables, and roasted cashews.',
            isVeg: true,
            badge: 'Chef Special',
            imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&auto=format&fit=crop&q=80',
          },
          {
            id: 'veg-3',
            name: 'Dal Bukhara Makhani',
            category: 'Main Course',
            price: '260',
            description: 'Whole black lentils simmered overnight with fresh churned butter, aromatic spices, and silky cream.',
            isVeg: true,
            imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80',
          },
          {
            id: 'veg-4',
            name: 'Garlic Butter Naan Basket',
            category: 'Breads & Tandoor',
            price: '95',
            description: 'Fluffy clay-oven tandoor breads brushed with fresh herb garlic butter.',
            isVeg: true,
            imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=80',
          },
          {
            id: 'veg-5',
            name: 'Pistachio Saffron Kunafa',
            category: 'Desserts',
            price: '220',
            description: 'Crisp spun pastry layered with sweet ricotta cheese, rosewater blossom syrup & pistachios.',
            isVeg: true,
            badge: 'House Special',
            imageUrl: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=600&auto=format&fit=crop&q=80',
          },
        ]);

  const categories = Array.from(new Set(menuItems.map((m) => m.category || 'Specialties')));
  const hasNonVeg = menuItems.some((m) => m.isVeg === false);
  const dietBannerLabel = hasNonVeg ? 'VEG &amp; NON-VEG KITCHEN' : '100% PURE VEGETARIAN MENU';
  const promoHtml = getTemplatePromoBarHtml(
    isPreview,
    themeColor,
    'Create your free online menu card in 30 seconds',
    pal.dark
  );

  const initials = (site.name || 'SL')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('') || 'SL';

  const cityLocation = escapeHtml(site.footerAddress || 'Fresh Daily Dine-in &amp; Takeaways');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>${siteTitle} • Digital Menu</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-body: ${pal.bg};
      --bg-card: ${pal.surf};
      --bg-subtle: ${pal.subtle};
      --primary: ${themeColor};
      --navy: ${pal.primary};
      --text: ${pal.text};
      --text-muted: ${pal.muted};
      --border: ${pal.border};
      --green-veg: #10b981;
      --red-nonveg: #ef4444;
      --gold: ${pal.gold};
    }
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
    html, body { max-width: 100vw; width: 100%; overflow-x: hidden; scroll-behavior: smooth; }
    body { background-color: var(--bg-body); color: var(--text); font-family: '${fontFamily}', 'Plus Jakarta Sans', sans-serif; min-height: 100vh; padding-bottom: 5.5rem; }
    img { max-width: 100%; height: auto; }

    /* Signature Entrance Loading Bar */
    #loading-overlay {
      position: fixed; inset: 0; background: var(--bg-body); z-index: 99999;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 24px; transition: opacity 0.55s ease, visibility 0.55s;
    }
    #loading-overlay.hidden { opacity: 0; visibility: hidden; pointer-events: none; }
    .loader-box { text-align: center; max-width: 340px; width: 100%; }
    .loader-logo { width: 88px; height: 88px; border-radius: 50%; object-fit: cover; margin: 0 auto 16px; border: 3px solid var(--primary); box-shadow: 0 8px 24px rgba(15,29,56,0.15); animation: pulseLogo 2s infinite ease-in-out; display: flex; align-items: center; justify-content: center; background: #fff; color: var(--navy); font-family: 'Cinzel', serif; font-size: 1.6rem; font-weight: 800; }
    @keyframes pulseLogo { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
    .loader-title { font-family: 'Cinzel', serif; font-size: 1.35rem; color: var(--text); margin-bottom: 6px; font-weight: 800; }
    .loader-subtitle { font-size: 0.78rem; text-transform: uppercase; letter-spacing: 2px; color: var(--primary); margin-bottom: 18px; font-weight: 700; }
    .progress-track { width: 100%; height: 5px; background: var(--border); border-radius: 99px; overflow: hidden; margin-bottom: 8px; }
    .progress-fill { height: 100%; width: 0%; background: linear-gradient(90deg, var(--gold), var(--primary)); border-radius: 99px; transition: width 0.15s ease-out; }
    .progress-text { font-size: 0.75rem; color: var(--text-muted); font-weight: 600; }

    /* Hero Signboard & Uploaded Logo Centerpiece */
    .rest-top-nav { max-width: 1140px; margin: 0 auto; padding: 12px 16px 2px; display: flex; align-items: center; justify-content: space-between; }
    .nav-pill { font-size: 11px; font-weight: 800; color: ${pal.dark ? pal.gold : pal.primary}; background: var(--bg-subtle); border: 1px solid var(--border); padding: 4px 10px; border-radius: 8px; text-transform: uppercase; letter-spacing: 1px; }
    .header-hero { padding: 12px 16px 20px; text-align: center; }
    .rest-header {
      max-width: 420px;
      margin: 0 auto 14px;
      background: linear-gradient(135deg, ${themeColor} 0%, ${pal.primary} 100%);
      color: #ffffff;
      border-radius: 20px;
      padding: 1.4rem 1.25rem 1.1rem;
      box-shadow: 0 14px 30px rgba(15, 29, 56, 0.16);
      border: 1.5px solid rgba(255, 255, 255, 0.18);
    }
    .logo-frame { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; margin-bottom: 10px; }
    .rest-logo-img { width: 76px; height: 76px; border-radius: 50%; object-fit: cover; border: 2.5px solid #ffffff; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25); background: #fff; }
    .rest-crest { width: 64px; height: 64px; border-radius: 50%; background: #ffffff; color: ${themeColor}; border: 2.5px solid rgba(255, 255, 255, 0.7); display: flex; align-items: center; justify-content: center; font-family: 'Cinzel', serif; font-weight: 900; font-size: 1.35rem; box-shadow: 0 4px 14px rgba(0,0,0,0.2); }
    .rest-title { font-family: 'Cinzel', serif; font-size: 1.75rem; font-weight: 800; letter-spacing: 0.5px; color: #ffffff; line-height: 1.15; }
    .diet-strip {
      background: rgba(0, 0, 0, 0.35);
      border: 1px solid rgba(255, 255, 255, 0.22);
      border-radius: 10px;
      padding: 6px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 1.6px;
      color: #a7f3d0;
    }
    .veg-dot { width: 13px; height: 13px; border: 2px solid var(--green-veg); display: inline-flex; align-items: center; justify-content: center; border-radius: 3px; background: #fff; flex-shrink: 0; }
    .veg-dot::after { content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--green-veg); }
    .nonveg-dot { width: 13px; height: 13px; border: 2px solid var(--red-nonveg); display: inline-flex; align-items: center; justify-content: center; border-radius: 3px; background: #fff; flex-shrink: 0; }
    .nonveg-dot::after { content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--red-nonveg); }

    .location-pill { display: inline-flex; align-items: center; gap: 8px; background: var(--bg-card); border: 1px solid var(--border); padding: 6px 16px; border-radius: 99px; font-size: 12px; color: var(--text-muted); font-weight: 600; margin-bottom: 12px; }
    .hero-actions { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; }
    .btn-action { background: var(--bg-card); border: 1.5px solid var(--border); color: var(--text); padding: 8px 16px; border-radius: 10px; font-size: 12.5px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-family: inherit; }
    .btn-action.primary { background: var(--navy); color: #ffffff; border-color: var(--navy); }

    /* Sticky Search, Diet Filters & Smooth Category Navigation */
    .sticky-controls { position: sticky; top: 0; z-index: 80; background: var(--bg-body); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 10px 16px; }
    .controls-inner { max-width: 1120px; margin: 0 auto; display: flex; flex-direction: column; gap: 8px; }
    .search-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
    .search-box { flex: 1; min-width: 190px; background: var(--bg-card); border: 1.5px solid var(--border); border-radius: 10px; padding: 7px 12px; display: flex; align-items: center; gap: 8px; }
    .search-box input { width: 100%; border: none; outline: none; background: transparent; font-size: 13px; color: var(--text); font-family: inherit; }
    .diet-filter-btn { background: var(--bg-card); border: 1.5px solid var(--border); color: var(--text); padding: 6px 12px; border-radius: 9px; font-size: 11.5px; font-weight: 700; cursor: pointer; font-family: inherit; display: inline-flex; align-items: center; gap: 5px; }
    .diet-filter-btn.active { border-color: var(--primary); color: var(--primary); background: var(--bg-subtle); }

    .cat-pills { display: flex; gap: 7px; overflow-x: auto; padding-bottom: 2px; scrollbar-width: none; }
    .cat-pills::-webkit-scrollbar { display: none; }
    .cat-pill-link { padding: 6px 13px; border-radius: 99px; background: var(--bg-card); border: 1px solid var(--border); color: var(--text-muted); font-size: 12px; font-weight: 700; white-space: nowrap; text-decoration: none; }
    .cat-pill-link.active, .cat-pill-link:hover { background: var(--navy); color: #ffffff; border-color: var(--navy); }

    /* Responsive Dish Grid (3-Col Desktop, 2-Col 9:16 Portrait Mobile!) */
    .menu-container { max-width: 1120px; margin: 1.5rem auto; padding: 0 16px; }
    .cat-heading { font-family: 'Cinzel', serif; font-size: 1.3rem; font-weight: 800; color: var(--text); margin: 1.5rem 0 0.85rem; padding-bottom: 0.5rem; border-bottom: 2px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
    .menu-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(265px, 1fr)); gap: 18px; }
    .menu-card { background: var(--bg-card); border: 1.5px solid var(--border); border-radius: 18px; overflow: hidden; display: flex; flex-direction: column; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; }
    .menu-card:hover { transform: translateY(-4px); box-shadow: 0 12px 28px rgba(0, 0, 0, 0.09); border-color: var(--primary); }
    .menu-card-img-wrap { position: relative; width: 100%; aspect-ratio: 9 / 11; max-height: 290px; background: var(--bg-subtle); overflow: hidden; }
    .menu-card-img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .menu-card-badge { position: absolute; top: 10px; right: 10px; background: var(--primary); color: ${pal.dark ? '#111827' : '#ffffff'}; font-size: 10px; font-weight: 800; padding: 3px 9px; border-radius: 7px; text-transform: uppercase; }
    .menu-card-body { padding: 14px; display: flex; flex-direction: column; flex: 1; }
    .menu-header-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 6px; }
    .menu-dish-name { font-size: 15px; font-weight: 800; color: var(--text); display: flex; align-items: center; gap: 6px; line-height: 1.25; }
    .menu-price { font-family: 'Cinzel', serif; font-size: 16px; font-weight: 900; color: var(--primary); white-space: nowrap; }
    .menu-desc { font-size: 12.5px; color: var(--text-muted); line-height: 1.45; margin-bottom: 12px; flex: 1; }
    .menu-btn-order { margin-top: auto; background: #25D366; color: #ffffff; text-decoration: none; padding: 8px 12px; border-radius: 10px; font-weight: 800; font-size: 12.5px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }

    /* Bottom Bar */
    .rest-bottom-bar { position: fixed; bottom: 0; left: 0; right: 0; background: var(--bg-card); border-top: 1px solid var(--border); padding: 10px 16px; display: flex; align-items: center; justify-content: space-between; z-index: 90; }
    .rest-bottom-brand { font-family: 'Cinzel', serif; font-weight: 800; font-size: 14px; color: var(--text); }
    .rest-bottom-cta { background: #25D366; color: #fff; text-decoration: none; padding: 8px 16px; border-radius: 99px; font-weight: 800; font-size: 12px; }

    /* Modals (Dish Detail + QR) */
    .modal-bg { position: fixed; inset: 0; background: rgba(15, 23, 42, 0.72); backdrop-filter: blur(8px); z-index: 9999; display: none; align-items: center; justify-content: center; padding: 16px; }
    .modal-bg.open { display: flex; }
    .modal-panel { background: var(--bg-card); border: 1px solid var(--border); border-radius: 22px; max-width: 410px; width: 100%; overflow: hidden; color: var(--text); }

    @media (max-width: 640px) {
      .menu-container { padding: 0 10px; }
      .menu-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
      .menu-card-img-wrap { max-height: 170px; }
      .menu-card-body { padding: 9px; }
      .menu-dish-name { font-size: 12px; gap: 4px; }
      .menu-price { font-size: 12.5px; }
      .menu-desc { display: none; }
      .menu-btn-order { padding: 6px 8px; font-size: 10.5px; border-radius: 8px; margin-top: 6px; }
    }
  </style>
</head>
<body>
  ${promoHtml}

  <!-- Entrance Loading Overlay -->
  <div id="loading-overlay" class="${showLoader ? '' : 'hidden'}">
    <div class="loader-box">
      ${uploadedLogo
        ? `<img src="${uploadedLogo}" alt="${siteTitle}" class="loader-logo">`
        : `<div class="loader-logo">${initials}</div>`}
      <div class="loader-title">${siteTitle}</div>
      <div class="loader-subtitle">Preparing Fresh Digital Menu</div>
      <div class="progress-track"><div id="loader-bar" class="progress-fill"></div></div>
      <div id="loader-pct" class="progress-text">Loading 0%</div>
    </div>
  </div>

  <!-- Top Announcement Bar if enabled -->
  ${site.announcementBarEnabled !== false && site.announcementText ? `
    <div style="background:${escapeHtml(site.announcementBgColor || themeColor)};color:${escapeHtml(site.announcementTextColor || '#ffffff')};padding:8px 14px;text-align:center;font-size:12px;font-weight:700;">
      ${escapeHtml(site.announcementText)}
    </div>
  ` : ''}

  <div class="rest-top-nav">
    <span class="nav-pill">Digital Menu</span>
    <span class="nav-pill" style="color:${pal.dark ? '#34d399' : '#059669'};">${hasNonVeg ? 'Veg &amp; Non-Veg' : '100% Pure Veg'}</span>
  </div>

  <header class="header-hero">
    <div class="rest-header">
      <div class="logo-frame">
        ${uploadedLogo
          ? `<img src="${uploadedLogo}" alt="${siteTitle}" class="rest-logo-img">`
          : `<div class="rest-crest">${initials}</div>`}
        <h1 class="rest-title">${siteTitle}</h1>
      </div>
      <div class="diet-strip">
        <span class="veg-dot"></span>
        <span>${dietBannerLabel}</span>
        <span class="${hasNonVeg ? 'nonveg-dot' : 'veg-dot'}"></span>
      </div>
    </div>

    <div class="location-pill">
      <span>${cityLocation}</span>
      <span>&bull;</span>
      <span>Dine-in &amp; Instant WhatsApp Orders</span>
    </div>

    <div class="hero-actions">
      <button type="button" class="btn-action" onclick="shareRestaurantMenu()">Share Menu</button>
      <button type="button" class="btn-action primary" onclick="openQrModal()">Table QR Code</button>
    </div>
  </header>

  <div class="sticky-controls">
    <div class="controls-inner">
      <div class="search-row">
        <div class="search-box">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" id="menu-search-input" placeholder="Search dishes, starters, desserts..." oninput="applyFilters()">
        </div>
        <button type="button" class="diet-filter-btn active" id="diet-all" onclick="setDiet('all')">All</button>
        <button type="button" class="diet-filter-btn" id="diet-veg" onclick="setDiet('veg')"><span class="veg-dot"></span>Veg</button>
        ${hasNonVeg ? `<button type="button" class="diet-filter-btn" id="diet-nonveg" onclick="setDiet('nonveg')"><span class="nonveg-dot"></span>Non-Veg</button>` : ''}
      </div>
      <nav class="cat-pills">
        ${categories.map((cat, idx) => {
          const catId = `cat-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
          return `<a href="#${catId}" class="cat-pill-link ${idx === 0 ? 'active' : ''}" onclick="event.preventDefault(); var el=document.getElementById('${catId}'); if(el) el.scrollIntoView({behavior:'smooth', block:'start'});">${escapeHtml(cat)}</a>`;
        }).join('')}
      </nav>
    </div>
  </div>

  <main class="menu-container">
    ${categories.map((cat) => {
      const items = menuItems.filter((m) => (m.category || 'Specialties') === cat);
      const catId = `cat-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
      return `
        <section id="${catId}">
          <h2 class="cat-heading">
            <span>${escapeHtml(cat)}</span>
            <span style="font-family:'Plus Jakarta Sans',sans-serif;font-size:12px;color:var(--text-muted);font-weight:700;">${items.length} items</span>
          </h2>
          <div class="menu-grid">
            ${items.map((item) => {
              const waMsg = encodeURIComponent(`Hi ${siteTitle}, I would like to order: ${item.name} (₹${item.price}). Please confirm!`);
              const waUrl = `https://wa.me/${phone}?text=${waMsg}`;
              const vegFlag = item.isVeg !== false;
              return `
                <article class="menu-card" data-veg="${vegFlag ? 'veg' : 'nonveg'}" onclick="openDishModal('${escapeHtml(item.name)}','${escapeHtml(item.price)}','${escapeHtml(item.description || '')}','${escapeHtml(item.imageUrl || '')}','${waUrl}')">
                  ${item.imageUrl ? `
                    <div class="menu-card-img-wrap">
                      <img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.name)}" class="menu-card-img" loading="lazy">
                      ${item.badge ? `<span class="menu-card-badge">${escapeHtml(item.badge)}</span>` : ''}
                    </div>
                  ` : ''}
                  <div class="menu-card-body">
                    <div class="menu-header-row">
                      <h3 class="menu-dish-name">
                        <span class="${vegFlag ? 'veg-dot' : 'nonveg-dot'}" title="${vegFlag ? 'Pure Vegetarian' : 'Non-Vegetarian'}"></span>
                        <span>${escapeHtml(item.name)}</span>
                      </h3>
                      <span class="menu-price">₹${escapeHtml(item.price)}</span>
                    </div>
                    ${item.description ? `<p class="menu-desc">${escapeHtml(item.description)}</p>` : ''}
                    <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="menu-btn-order" onclick="event.stopPropagation()">Order on WhatsApp</a>
                  </div>
                </article>`;
            }).join('')}
          </div>
        </section>`;
    }).join('')}
  </main>

  <footer class="rest-bottom-bar">
    <div class="rest-bottom-brand">${siteTitle}</div>
    <a href="https://wa.me/${phone}?text=${encodeURIComponent(`Hi ${siteTitle}, I would like to book a table or place an order.`)}" target="_blank" rel="noopener noreferrer" class="rest-bottom-cta">Chat on WhatsApp</a>
  </footer>

  <!-- Dish Details Modal -->
  <div class="modal-bg" id="dish-modal" onclick="if(event.target===this)this.classList.remove('open')">
    <div class="modal-panel">
      <img id="dm-img" src="" alt="" style="width:100%;height:220px;object-fit:cover;display:block;">
      <div style="padding:18px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong id="dm-name" style="font-size:17px;"></strong>
          <strong id="dm-price" style="font-family:'Cinzel',serif;font-size:18px;color:var(--primary);"></strong>
        </div>
        <p id="dm-desc" style="font-size:13px;color:var(--text-muted);line-height:1.5;margin-bottom:16px;"></p>
        <div style="display:flex;gap:8px;">
          <button type="button" onclick="document.getElementById('dish-modal').classList.remove('open')" style="padding:10px 14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-subtle);color:var(--text);font-weight:700;cursor:pointer;">Close</button>
          <a id="dm-wa" href="#" target="_blank" rel="noopener noreferrer" style="flex:1;background:#25D366;color:#fff;text-decoration:none;border-radius:10px;padding:10px;text-align:center;font-weight:800;font-size:13px;">Order Dish on WhatsApp</a>
        </div>
      </div>
    </div>
  </div>

  <!-- Table QR Modal -->
  <div class="modal-bg" id="qr-modal" onclick="if(event.target===this)this.classList.remove('open')">
    <div class="modal-panel" style="padding:22px;text-align:center;">
      <strong style="font-family:'Cinzel',serif;font-size:18px;display:block;margin-bottom:6px;">${siteTitle}</strong>
      <p style="font-size:12px;color:var(--text-muted);margin-bottom:14px;">Scan or share digital menu link</p>
      <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`https://${site.slug || 'menu'}.linkal.in`)}" alt="Menu QR" style="width:180px;height:180px;margin:0 auto 14px;border-radius:12px;border:1px solid var(--border);display:block;">
      <button type="button" onclick="document.getElementById('qr-modal').classList.remove('open')" style="width:100%;padding:10px;border-radius:10px;background:var(--navy);color:#fff;border:none;font-weight:800;cursor:pointer;">Close QR</button>
    </div>
  </div>

  <script>
    (function() {
      var overlay = document.getElementById('loading-overlay');
      if (!overlay || overlay.classList.contains('hidden')) return;
      var bar = document.getElementById('loader-bar');
      var pct = document.getElementById('loader-pct');
      var progress = 0;
      var interval = setInterval(function() {
        progress += Math.floor(Math.random() * 24) + 14;
        if (progress > 100) progress = 100;
        if (bar) bar.style.width = progress + '%';
        if (pct) pct.textContent = 'Loading ' + progress + '%';
        if (progress === 100) {
          clearInterval(interval);
          setTimeout(function() { overlay.classList.add('hidden'); }, 220);
        }
      }, 65);
    })();

    var currentDiet = 'all';
    function setDiet(d) {
      currentDiet = d;
      ['all', 'veg', 'nonveg'].forEach(function(k) {
        var btn = document.getElementById('diet-' + k);
        if (btn) btn.classList.toggle('active', k === d);
      });
      applyFilters();
    }
    function applyFilters() {
      var q = ((document.getElementById('menu-search-input') || {}).value || '').toLowerCase().trim();
      document.querySelectorAll('.menu-card').forEach(function(card) {
        var txt = (card.textContent || '').toLowerCase();
        var vegOk = currentDiet === 'all' || card.getAttribute('data-veg') === currentDiet;
        card.style.display = (vegOk && (!q || txt.includes(q))) ? 'flex' : 'none';
      });
    }
    function openDishModal(name, price, desc, img, waUrl) {
      document.getElementById('dm-name').textContent = name;
      document.getElementById('dm-price').textContent = '₹' + price;
      document.getElementById('dm-desc').textContent = desc || 'Freshly prepared with house spices.';
      document.getElementById('dm-img').src = img || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80';
      document.getElementById('dm-wa').href = waUrl;
      document.getElementById('dish-modal').classList.add('open');
    }
    function openQrModal() { document.getElementById('qr-modal').classList.add('open'); }
    function shareRestaurantMenu() {
      var url = window.location.href;
      if (navigator.share) navigator.share({ title: '${siteTitle} Digital Menu', url: url }).catch(function(){});
      else if (navigator.clipboard) navigator.clipboard.writeText(url);
    }
  </script>
</body>
</html>`;
}
