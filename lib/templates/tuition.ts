import { SiteData } from '@/types/site';
import {
  escapeTemplateHtml as escapeHtml,
  getTemplatePromoBarHtml,
  normalizePhoneDigits as cleanPhone,
  normalizeTemplateVariant,
} from './catalog';

const TUITION_PALETTES = {
  '1': { bg: '#f8fafc', card: '#ffffff', soft: '#eff6ff', border: '#cbd5e1', accent: '#1e3a8a', text: '#0f172a', muted: '#475569', dark: false },
  '2': { bg: '#f4fbf8', card: '#ffffff', soft: '#dcfce7', border: '#bbf7d0', accent: '#047857', text: '#064e3b', muted: '#4b5563', dark: false },
  '3': { bg: '#fcf9f3', card: '#ffffff', soft: '#ffedd5', border: '#fed7aa', accent: '#b45309', text: '#451a03', muted: '#785134', dark: false },
  '4': { bg: '#f0f9ff', card: '#ffffff', soft: '#e0f2fe', border: '#bae6fd', accent: '#0284c7', text: '#0c4a6e', muted: '#475569', dark: false },
  '5': { bg: '#09090b', card: '#141418', soft: '#1c1c22', border: '#27272a', accent: '#f59e0b', text: '#fafafa', muted: '#a1a1aa', dark: true },
} as const;

export function generateTuitionHtml(
  site: SiteData,
  options?: { isPreview?: boolean }
): string {
  const isPreview = Boolean(options?.isPreview);
  const v = normalizeTemplateVariant(site.templateVariant || site.templateId);
  const pal = TUITION_PALETTES[v];
  const phone = cleanPhone(site.whatsappNumber || '919876543210');
  const siteTitle = escapeHtml(site.name || 'Apex Coaching Academy');
  const themeColor = site.themeColor || pal.accent;
  const fontFamily = site.fontFamily || 'Plus Jakarta Sans';

  const tuition = site.tuition || {
    academyName: siteTitle,
    tagline: 'Empowering Students for Board & Competitive Exam Excellence',
    standardsCovered: 'Class 8th to 12th • CBSE / State Board • NEET & JEE',
    resultsHighlight: '98.6% Top Board Average &bull; 45+ NEET / JEE Selections in 2026',
    admissionHelpline: phone,
    batches: [
      { id: 'b-1', className: 'Class 12 PCM & JEE Main', subjects: 'Physics, Chemistry & Mathematics', timing: 'Mon - Sat • 4:00 PM - 6:30 PM', monthlyFee: '₹2,500/mo', annualFee: '₹26,000/yr' },
      { id: 'b-2', className: 'NEET Biology & Chemistry', subjects: 'NCERT Mastery + Daily Test Series', timing: 'Daily • 5:30 PM - 7:30 PM', monthlyFee: '₹2,800/mo', annualFee: '₹29,000/yr' },
      { id: 'b-3', className: 'Class 10 Board Foundation', subjects: 'Maths, Science & English', timing: 'Tue - Sun • 3:30 PM - 5:15 PM', monthlyFee: '₹1,800/mo', annualFee: '₹19,000/yr' },
    ],
  };

  const promoHtml = getTemplatePromoBarHtml(isPreview, themeColor, 'Create your coaching academy website in 30s', pal.dark);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>${siteTitle} • Admissions &amp; Batches</title>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: ${themeColor};
      --bg: ${pal.bg};
      --card: ${pal.card};
      --soft: ${pal.soft};
      --border: ${pal.border};
      --text: ${pal.text};
      --muted: ${pal.muted};
      --green: #10b981;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { max-width: 100vw; overflow-x: hidden; }
    body { background: var(--bg); color: var(--text); font-family: '${fontFamily}', 'Plus Jakarta Sans', sans-serif; min-height: 100vh; padding-bottom: 5.5rem; }
    .tui-header { background: linear-gradient(135deg, ${themeColor} 0%, #0f172a 100%); color: #ffffff; padding: 2.8rem 1.5rem 2.2rem; text-align: center; }
    .tui-header img.logo { width: 58px; height: 58px; border-radius: 14px; object-fit: cover; margin: 0 auto 10px; border: 2px solid rgba(255,255,255,0.4); }
    .tui-title { font-family: 'Outfit', sans-serif; font-size: 2.25rem; font-weight: 800; margin-bottom: 6px; }
    .tui-tagline { color: #e2e8f0; font-size: 0.96rem; max-width: 560px; margin: 0 auto; }
    .highlight-strip { background: var(--soft); border-bottom: 1px solid var(--border); color: var(--primary); text-align: center; padding: 0.8rem 1rem; font-size: 0.86rem; font-weight: 800; }
    .tui-container { max-width: 1020px; margin: 2rem auto; padding: 0 1.25rem; }
    .batches-grid { display: grid; grid-template-columns: ${v === '3' ? '1fr' : 'repeat(auto-fill, minmax(290px, 1fr))'}; gap: 1.35rem; }
    .batch-card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 1.4rem; display: flex; flex-direction: column; }
    .batch-class { font-family: 'Outfit', sans-serif; font-size: 1.2rem; font-weight: 800; margin-bottom: 4px; }
    .batch-subjects { font-size: 0.85rem; color: var(--primary); font-weight: 700; margin-bottom: 12px; }
    .timing-box { background: var(--soft); padding: 0.7rem 0.95rem; border-radius: 10px; margin-bottom: 12px; }
    .timing-label { font-size: 0.7rem; text-transform: uppercase; color: var(--muted); font-weight: 700; }
    .timing-val { font-size: 0.86rem; font-weight: 800; color: var(--text); }
    .fee-row { display: flex; align-items: baseline; justify-content: space-between; margin-top: auto; padding-top: 10px; border-top: 1px solid var(--border); }
    .fee-monthly { font-size: 1.25rem; font-weight: 900; color: var(--green); }
    .fee-annual { font-size: 0.8rem; color: var(--muted); }
    .btn-enquire-batch { background: #25D366; color: #fff; text-decoration: none; padding: 0.65rem 1rem; border-radius: 10px; font-weight: 800; font-size: 0.84rem; text-align: center; margin-top: 12px; }
    .tui-bottom-bar { position: fixed; bottom: 0; left: 0; right: 0; background: var(--card); border-top: 1px solid var(--border); padding: 10px 18px; display: flex; justify-content: space-between; align-items: center; z-index: 90; }
    .tui-bottom-cta { background: #25D366; color: #fff; text-decoration: none; padding: 8px 16px; border-radius: 99px; font-size: 12px; font-weight: 800; }
    @media (max-width: 640px) {
      .tui-title { font-size: 1.75rem; }
      .batches-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  ${promoHtml}
  <!-- Announcement Bar if enabled -->
  ${site.announcementBarEnabled !== false && site.announcementText ? `<div style="background:var(--primary);color:#fff;padding:7px 14px;text-align:center;font-size:12px;font-weight:700;">${escapeHtml(site.announcementText)}</div>` : ''}
  <header class="tui-header">
    ${site.logoUrl ? `<img src="${escapeHtml(site.logoUrl)}" alt="${siteTitle}" class="logo">` : ''}
    <div style="font-size:11px;font-weight:800;letter-spacing:1.5px;color:#fcd34d;margin-bottom:6px;">${escapeHtml(tuition.standardsCovered || 'Admissions Open 2026–27')}</div>
    <h1 class="tui-title">${escapeHtml(tuition.academyName || siteTitle)}</h1>
    <p class="tui-tagline">${escapeHtml(tuition.tagline || '')}</p>
  </header>
  ${tuition.resultsHighlight ? `<div class="highlight-strip">${escapeHtml(tuition.resultsHighlight)}</div>` : ''}
  <main class="tui-container">
    <div class="batches-grid">
      ${(tuition.batches || []).map((b) => {
        const waUrl = `https://wa.me/${cleanPhone(tuition.admissionHelpline || phone)}?text=${encodeURIComponent(`Hi ${siteTitle}, I would like to book a Free Demo Class for ${b.className}.`)}`;
        return `
          <article class="batch-card">
            <h2 class="batch-class">${escapeHtml(b.className)}</h2>
            <div class="batch-subjects">${escapeHtml(b.subjects)}</div>
            <div class="timing-box">
              <div class="timing-label">Batch Timing</div>
              <div class="timing-val">${escapeHtml(b.timing)}</div>
            </div>
            <div class="fee-row">
              <span class="fee-monthly">${escapeHtml(b.monthlyFee)}</span>
              ${b.annualFee ? `<span class="fee-annual">Annual: ${escapeHtml(b.annualFee)}</span>` : ''}
            </div>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-enquire-batch">Book Free Demo Class</a>
          </article>`;
      }).join('')}
    </div>
  </main>
  <footer class="tui-bottom-bar">
    <span style="font-weight:800;font-size:13px;">${siteTitle}</span>
    <a href="https://wa.me/${phone}?text=${encodeURIComponent(`Hi ${siteTitle}, please share batch timings and fee details.`)}" target="_blank" rel="noopener noreferrer" class="tui-bottom-cta">Admission Helpline</a>
  </footer>
</body>
</html>`;
}
