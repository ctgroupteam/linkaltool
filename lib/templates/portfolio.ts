import { SiteData } from '@/types/site';
import {
  escapeTemplateHtml as escapeHtml,
  getTemplatePromoBarHtml,
  normalizePhoneDigits as cleanPhone,
  normalizeTemplateVariant,
} from './catalog';

const PORTFOLIO_PALETTES = {
  '1': { bg: '#fafafa', card: '#ffffff', soft: '#f1f5f9', border: '#cbd5e1', accent: '#0f172a', text: '#0f172a', muted: '#475569', dark: false },
  '2': { bg: '#f4f8ff', card: '#ffffff', soft: '#dbeafe', border: '#bfdbfe', accent: '#2563eb', text: '#0f172a', muted: '#475569', dark: false },
  '3': { bg: '#faf7f0', card: '#ffffff', soft: '#fef3c7', border: '#e5dec9', accent: '#9a3412', text: '#431407', muted: '#785134', dark: false },
  '4': { bg: '#f4faf6', card: '#ffffff', soft: '#d1fae5', border: '#a7f3d0', accent: '#047857', text: '#064e3b', muted: '#4b5563', dark: false },
  '5': { bg: '#090d16', card: '#111827', soft: '#1e293b', border: 'rgba(255,255,255,0.1)', accent: '#f59e0b', text: '#f9fafb', muted: '#9ca3af', dark: true },
} as const;

export function generateCreativePortfolioHtml(
  site: SiteData,
  options?: { isPreview?: boolean }
): string {
  const isPreview = Boolean(options?.isPreview);
  const v = normalizeTemplateVariant(site.templateVariant || site.templateId);
  const pal = PORTFOLIO_PALETTES[v];
  const phone = cleanPhone(site.whatsappNumber || '919876543210');
  const fullName = escapeHtml(site.name || site.portfolioRoleTitle || 'Arjun Rao Studio');
  const role = escapeHtml(site.portfolioRoleTitle || 'Digital Product & Brand Designer');
  const about = escapeHtml(site.portfolioAbout || 'Crafting conversion-focused SaaS products, mobile experiences, and clean brand identities.');
  const themeColor = site.themeColor || pal.accent;
  const fontFamily = site.fontFamily || 'Plus Jakarta Sans';

  // Enforce max 5 project showcase items
  const allProjects = (site.portfolioProjects && site.portfolioProjects.length > 0)
    ? site.portfolioProjects.slice(0, 5)
    : [
        { id: 'p-1', title: 'FinEdge Banking OS', description: 'Real-time analytics and investment tracking platform.', imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&auto=format&fit=crop&q=80', tags: ['Product UI/UX', 'Next.js'], link: `https://${site.slug || 'studio'}.linkal.in` },
        { id: 'p-2', title: 'Aura Skincare Identity', description: 'Complete packaging, web storefront, and visual system.', imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&auto=format&fit=crop&q=80', tags: ['Branding', 'Figma'], link: `https://${site.slug || 'studio'}.linkal.in` },
        { id: 'p-3', title: 'Veloce Mobility OS', description: 'Design system serving 40+ EV dashboard views.', imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=700&auto=format&fit=crop&q=80', tags: ['Design System', 'Mobile'], link: `https://${site.slug || 'studio'}.linkal.in` },
      ];

  const skills = (site.portfolioSkills && site.portfolioSkills.length > 0)
    ? site.portfolioSkills
    : [
        { id: 's-1', name: 'UI / UX Design', level: 'Expert' },
        { id: 's-2', name: 'Full-Stack Web', level: 'Advanced' },
        { id: 's-3', name: 'Design Systems', level: 'Expert' },
        { id: 's-4', name: 'Brand Direction', level: 'Advanced' },
      ];

  const promoHtml = getTemplatePromoBarHtml(isPreview, themeColor, 'Create your creative portfolio in 30 seconds', pal.dark);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>${fullName} • Creative Portfolio</title>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: ${themeColor};
      --bg: ${pal.bg};
      --card: ${pal.card};
      --soft: ${pal.soft};
      --border: ${pal.border};
      --text: ${pal.text};
      --muted: ${pal.muted};
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { max-width: 100vw; overflow-x: hidden; }
    body { background: var(--bg); color: var(--text); font-family: '${fontFamily}', 'Plus Jakarta Sans', sans-serif; min-height: 100vh; padding-bottom: 5.5rem; }
    .hero-section { text-align: ${v === '1' ? 'left' : 'center'}; padding: 3rem 1.5rem 2.2rem; border-bottom: 1px solid var(--border); max-width: 1060px; margin: 0 auto; }
    .hero-name { font-family: 'Outfit', sans-serif; font-size: 2.8rem; font-weight: 900; margin-bottom: 6px; }
    .hero-role { font-size: 1.15rem; font-weight: 700; color: var(--primary); margin-bottom: 10px; }
    .hero-about { color: var(--muted); font-size: 0.96rem; max-width: 620px; margin: ${v === '1' ? '0 0 1.4rem' : '0 auto 1.4rem'}; line-height: 1.55; }
    .skills-row { display: flex; flex-wrap: wrap; justify-content: ${v === '1' ? 'flex-start' : 'center'}; gap: 8px; }
    .skill-chip { background: var(--card); border: 1px solid var(--border); color: var(--text); padding: 6px 13px; border-radius: 99px; font-size: 12px; font-weight: 700; }
    .port-container { max-width: 1060px; margin: 2.2rem auto; padding: 0 1.25rem; }
    .projects-grid { display: grid; grid-template-columns: ${v === '2' || v === '5' ? '1fr' : 'repeat(auto-fill, minmax(300px, 1fr))'}; gap: 1.5rem; }
    .project-card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; overflow: hidden; display: flex; flex-direction: ${v === '2' ? 'row' : 'column'}; transition: transform 0.25s, border-color 0.25s; }
    .project-card:hover { transform: translateY(-4px); border-color: var(--primary); }
    .project-img-wrap { ${v === '2' ? 'width:260px;height:185px;flex-shrink:0;' : 'width:100%;height:200px;'} overflow: hidden; background: var(--soft); }
    .project-img { width: 100%; height: 100%; object-fit: cover; }
    .project-body { padding: 1.25rem; flex: 1; display: flex; flex-direction: column; }
    .tags-row { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0 12px; }
    .tag-item { background: var(--soft); color: var(--primary); padding: 3px 9px; border-radius: 6px; font-size: 11px; font-weight: 700; }
    .btn-project-link { margin-top: auto; color: var(--primary); font-size: 12.5px; font-weight: 800; text-decoration: none; }
    .port-bottom-bar { position: fixed; bottom: 0; left: 0; right: 0; background: var(--card); border-top: 1px solid var(--border); padding: 10px 18px; display: flex; justify-content: space-between; align-items: center; z-index: 90; }
    @media (max-width: 640px) {
      .hero-name { font-size: 2rem; }
      .project-card { flex-direction: column; }
      .project-img-wrap { width: 100%; height: 180px; }
    }
  </style>
</head>
<body>
  ${promoHtml}
  <!-- Announcement Bar if enabled -->
  ${site.announcementBarEnabled !== false && site.announcementText ? `<div style="background:var(--primary);color:${pal.dark ? '#111827' : '#ffffff'};padding:7px 14px;text-align:center;font-size:12px;font-weight:700;">${escapeHtml(site.announcementText)}</div>` : ''}
  <header class="hero-section">
    <h1 class="hero-name">${fullName}</h1>
    <div class="hero-role">${role}</div>
    <p class="hero-about">${about}</p>
    <div class="skills-row">
      ${skills.map((s) => `<span class="skill-chip">${escapeHtml(s.name)}</span>`).join('')}
    </div>
  </header>
  <main class="port-container">
    <div class="projects-grid">
      ${allProjects.map((p) => `
        <article class="project-card">
          <div class="project-img-wrap"><img src="${escapeHtml(p.imageUrl)}" alt="${escapeHtml(p.title)}" class="project-img" loading="lazy"></div>
          <div class="project-body">
            <h2 style="font-size:1.15rem;font-weight:800;margin-bottom:5px;">${escapeHtml(p.title)}</h2>
            <p style="font-size:0.86rem;color:var(--muted);line-height:1.45;">${escapeHtml(p.description)}</p>
            <div class="tags-row">${(p.tags || []).map((t) => `<span class="tag-item">${escapeHtml(t)}</span>`).join('')}</div>
            <a href="${escapeHtml(p.link || `https://${site.slug || 'studio'}.linkal.in`)}" target="_blank" rel="noopener noreferrer" class="btn-project-link">View Case Study &rarr;</a>
          </div>
        </article>
      `).join('')}
    </div>
  </main>
  <footer class="port-bottom-bar">
    <span style="font-weight:800;font-size:13px;">${fullName}</span>
    <a href="https://wa.me/${phone}?text=${encodeURIComponent(`Hi ${fullName}, I viewed your creative portfolio and would like to discuss a project.`)}" target="_blank" rel="noopener noreferrer" style="background:#25D366;color:#fff;text-decoration:none;padding:8px 16px;border-radius:99px;font-size:12px;font-weight:800;">Hire on WhatsApp</a>
  </footer>
</body>
</html>`;
}
