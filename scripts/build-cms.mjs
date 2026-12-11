#!/usr/bin/env node
/**
 * Pages CMS <-> React/Vite static build bridge.
 *
 * Modes:
 *   --prepare             Reads `content/` (stripping unpublished papers/news at build time),
 *                         writes `src/generated/cmsData.json`, and syncs root `proj/<paper>.html`
 *                         + `proj/static/js/projects-data.js`.
 *   --finalize <outDir>   Copies static assets (`files/`, `favicon.svg`, `proj/static/`) and
 *                         generated academic paper pages (`proj/morphel.html`, etc.) into `<outDir>`
 *                         (default: `_site`) and writes `.nojekyll`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function slugify(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function normalizeTier(rawTier) {
  const normalized = String(rawTier || 'unranked').trim().toLowerCase();
  if (normalized === 'a*' || normalized === 'a-star' || normalized === 'astar') return 'a-star';
  if (normalized === 'conference') return 'conference';
  if (normalized === 'workshop') return 'workshop';
  if (normalized === 'community') return 'community';
  return 'unranked';
}

function normalizeAssetPath(assetPath, prefix) {
  const p = String(assetPath || '').trim();
  if (!p) return '';
  if (/^https?:\/\//i.test(p) || p.startsWith('data:')) return p;
  if (p.startsWith('/')) return `${prefix}${p.slice(1)}`;
  if (p.startsWith('./')) return `${prefix}${p.slice(2)}`;
  return `${prefix}${p}`;
}

function renderInlineBold(text) {
  return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
}

function renderInlineMarkdown(text) {
  let html = escapeHtml(text);
  html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\.\/[^\s)]+|\/[^\s)]+)\)/g, (_, label, url) => {
    const normalizedUrl = url.startsWith('/files/') ? `./${url.slice(1)}` : url;
    const isExternal = /^https?:\/\//i.test(normalizedUrl);
    const attrs = isExternal ? ' target="_blank" rel="noopener"' : '';
    return `<a href="${normalizedUrl}"${attrs}>${label}</a>`;
  });
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<i>$1</i>');
  return html;
}

function formatAuthorsHtml(authors, myAuthorNames) {
  const list = Array.isArray(authors) ? authors.filter(Boolean) : [];
  const mySet = new Set(
    (Array.isArray(myAuthorNames) ? myAuthorNames : []).map((name) => String(name).trim().toLowerCase())
  );
  const rendered = list.map((author) => {
    const clean = String(author).trim();
    const baseName = clean.replace(/\*+$/g, '').trim().toLowerCase();
    const escaped = escapeHtml(clean);
    return mySet.has(baseName) ? `<b>${escaped}</b>` : escaped;
  });
  if (rendered.length <= 1) return rendered.join('');
  if (rendered.length === 2) return `${rendered[0]} and ${rendered[1]}`;
  return `${rendered.slice(0, -1).join(', ')} and ${rendered[rendered.length - 1]}`;
}

function enhanceRichBodyHtml(rawHtml) {
  if (!rawHtml || !String(rawHtml).trim()) return '';
  let html = String(rawHtml).trim();
  html = html.replace(/(src|href)=(["'])\/files\//gi, '$1=$2../files/');
  html = html.replace(/<table(?![^>]*class=)([^>]*)>([\s\S]*?)<\/table>/gi, (_, attrs, inner) => {
    return `<div class="table-container"><table class="table is-fullwidth is-hoverable"${attrs}>${inner}</table></div>`;
  });
  return html;
}

function loadCmsState() {
  const profile = readJson(path.join(ROOT, 'content', 'profile.json'));
  const settings = readJson(path.join(ROOT, 'content', 'settings.json'));
  const newsPath = path.join(ROOT, 'content', 'news.json');
  const rawNews = fs.existsSync(newsPath) ? readJson(newsPath) : { items: [] };

  const papersDir = path.join(ROOT, 'content', 'papers');
  const files = fs.existsSync(papersDir)
    ? fs.readdirSync(papersDir).filter((f) => f.endsWith('.json')).sort()
    : [];

  const seenSlugs = new Set();
  const allPapers = files.map((file) => {
    const data = readJson(path.join(papersDir, file));
    const fallbackSlug = path.basename(file, '.json');
    const slug = slugify(data.slug || data.short_title || fallbackSlug) || slugify(fallbackSlug);
    if (seenSlugs.has(slug)) {
      throw new Error(`Duplicate paper slug "${slug}" detected in ${file}`);
    }
    seenSlugs.add(slug);

    return {
      ...data,
      slug,
      year: Number(data.year) || 0,
      sort_order: Number(data.sort_order) || 0,
      published: data.published === true,
      show_in_news: data.show_in_news !== false,
      normalizedTier: normalizeTier(data.tier),
      project_page: data.project_page || {},
    };
  });

  // Strict build-time privacy: unpublished papers NEVER enter generated payloads
  const publishedPapers = allPapers
    .filter((p) => p.published)
    .sort((a, b) => {
      if (b.year !== a.year) return b.year - a.year;
      if (b.sort_order !== a.sort_order) return b.sort_order - a.sort_order;
      return String(a.short_title || a.title || '').localeCompare(String(b.short_title || b.title || ''));
    });

  const paperNews = publishedPapers
    .filter((p) => p.show_in_news)
    .map((p, idx) => ({
      id: `paper-${p.slug}`,
      date: String(p.news_date || p.year || ''),
      sort_order: p.sort_order || p.year * 100,
      tieBreaker: idx,
      kind: 'paper',
      paperTitle: p.title,
      suffix:
        p.news_text && String(p.news_text).trim()
          ? String(p.news_text).trim()
          : `was accepted to ${p.venue}.`,
      html: `Our paper <strong><i>${escapeHtml(p.title)}</i></strong> ${escapeHtml(
        p.news_text && String(p.news_text).trim()
          ? String(p.news_text).trim()
          : `was accepted to ${p.venue}.`
      )}`,
    }));

  const customNews = (Array.isArray(rawNews.items) ? rawNews.items : [])
    .filter((item) => item && item.published !== false && item.content && String(item.content).trim())
    .map((item, idx) => ({
      id: `custom-${idx}`,
      date: String(item.date || '').trim(),
      sort_order: Number(item.sort_order) || 0,
      tieBreaker: 1000 + idx,
      kind: 'custom',
      html: renderInlineMarkdown(String(item.content).trim()),
    }));

  const newsItems = [...paperNews, ...customNews].sort((a, b) => {
    if (b.sort_order !== a.sort_order) return b.sort_order - a.sort_order;
    return a.tieBreaker - b.tieBreaker;
  });

  // Build project navigation payload (pinned custom projects + published CMS project pages)
  const pinnedCustomEntries = (Array.isArray(settings.pinned_projects) ? settings.pinned_projects : [])
    .filter((p) => p && !p.hidden && p.id && p.href)
    .map((p) => ({
      id: String(p.id),
      title: String(p.title || p.id),
      subtitle: String(p.subtitle || ''),
      venue: String(p.venue || ''),
      year: Number(p.year) || 0,
      tier: normalizeTier(p.tier || 'community'),
      href: String(p.href),
      icon: p.icon ? String(p.icon) : '',
      featured: p.featured !== false,
      pinnedAlways: p.pinned_always !== false,
      highlight: p.highlight !== false,
      hidden: false,
    }));

  const pinnedIds = new Set(pinnedCustomEntries.map((p) => p.id));
  const projectPapers = publishedPapers.filter((p) => p.project_page && p.project_page.enabled);
  const paperNavEntries = projectPapers
    .filter((p) => !pinnedIds.has(p.slug))
    .map((p) => ({
      id: p.slug,
      title: p.short_title || p.title,
      subtitle: (p.project_page && p.project_page.tagline) || p.title,
      venue: p.venue || '',
      year: p.year || 0,
      tier: p.normalizedTier,
      href: `./${p.slug}.html`,
      featured: Boolean(p.project_page && p.project_page.featured),
      pinnedAlways: false,
      highlight: false,
      hidden: false,
    }));

  const projectNav = {
    config: {
      profileHref: '../index.html',
      publicationsHref: '../index.html#publications',
      profileName: profile.short_name || profile.name || 'Home',
      maxPinnedDesktop: Number(settings.max_pinned_desktop) || 4,
      maxPinnedTablet: Number(settings.max_pinned_tablet) || 2,
      autoHideLowerTiersWhenAStarExists: settings.auto_hide_lower_tiers_when_a_star_exists !== false,
      searchThreshold: Number(settings.search_threshold) || 5,
    },
    projects: [...pinnedCustomEntries, ...paperNavEntries],
  };

  // Normalize profile portrait path for root portfolio
  const normalizedProfile = {
    ...profile,
    portrait: normalizeAssetPath(profile.portrait || '/files/portrait-studio.png', './'),
  };

  return {
    profile: normalizedProfile,
    settings,
    publishedPapers,
    projectPapers,
    newsItems,
    projectNav,
    counts: {
      totalPapers: allPapers.length,
      publishedPapers: publishedPapers.length,
      projectPages: projectPapers.length,
    },
  };
}

function renderPaperProjectHtml(paper, profile, settings) {
  const proj = paper.project_page || {};
  const shortTitle = paper.short_title || paper.title;
  const shortOwner = profile.short_name || profile.name;
  const metaDesc = proj.tagline ? `${shortTitle}: ${proj.tagline}.` : paper.title;
  const authorsHtml = formatAuthorsHtml(paper.authors, settings.my_author_names);

  const buttons = [];
  if (paper.paper_url && String(paper.paper_url).trim()) {
    buttons.push(
      `<span class="link-block"><a href="${escapeHtml(paper.paper_url)}" class="external-link button is-normal is-rounded is-dark" target="_blank" rel="noopener"><span class="icon" aria-hidden="true"><svg class="inline-icon" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm0 2.5L17.5 8H14V4.5ZM8 12h8v1.8H8V12Zm0 4h8v1.8H8V16Zm0-8h4v1.8H8V8Z"/></svg></span><span>Paper</span></a></span>`
    );
  }
  if (paper.code_url && String(paper.code_url).trim()) {
    buttons.push(
      `<span class="link-block"><a href="${escapeHtml(paper.code_url)}" class="external-link button is-normal is-rounded is-dark" target="_blank" rel="noopener"><span class="icon" aria-hidden="true"><svg class="inline-icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.55 9.55 0 0 1 12 7.99c.85 0 1.71.12 2.51.37 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg></span><span>Code</span></a></span>`
    );
  }

  const sections = [];
  if (proj.why_it_matters && String(proj.why_it_matters).trim()) {
    sections.push(`    <section class="section pt-0">
        <div class="container is-max-desktop">
            <div class="notification is-light has-text-centered">
                <p class="title is-4 mb-2">Why this matters</p>
                <p>${escapeHtml(proj.why_it_matters)}</p>
            </div>
        </div>
    </section>`);
  }

  const stats = Array.isArray(proj.stats) ? proj.stats.filter((s) => s && (s.value || s.label)) : [];
  if (stats.length > 0) {
    const colClass =
      stats.length === 1
        ? 'is-half is-offset-one-quarter'
        : stats.length === 2
          ? 'is-half'
          : stats.length === 4
            ? 'is-one-quarter-desktop is-half-tablet'
            : 'is-one-third';
    const statCards = stats
      .map(
        (s) =>
          `                <div class="column ${colClass}"><div class="box"><p class="title is-2 has-text-primary">${escapeHtml(s.value)}</p><p>${escapeHtml(s.label)}</p></div></div>`
      )
      .join('\n');
    sections.push(`    <section class="section pt-0">
        <div class="container is-max-desktop">
            <h2 class="title is-3 has-text-centered">Research at a glance</h2>
            <div class="columns is-multiline has-text-centered">
${statCards}
            </div>
        </div>
    </section>`);
  }

  const contributions = Array.isArray(proj.contributions)
    ? proj.contributions.filter((c) => c && (c.title || c.detail))
    : [];
  if (contributions.length > 0) {
    const contribItems = contributions
      .map((c) => {
        const lead = c.title ? `<b>${escapeHtml(c.title)}:</b> ` : '';
        return `                            <li>${lead}${escapeHtml(c.detail)}</li>`;
      })
      .join('\n');
    sections.push(`    <section class="section pt-0">
        <div class="container is-max-desktop">
            <div class="columns is-centered">
                <div class="column is-10">
                    <h2 class="title is-3">The contribution</h2>
                    <div class="content">
                        <ul>
${contribItems}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>`);
  }

  const enhancedBody = enhanceRichBodyHtml(proj.body);
  if (enhancedBody) {
    const titleHtml = proj.results_section_title
      ? `\n            <h2 class="title is-3 has-text-centered">${escapeHtml(proj.results_section_title)}</h2>`
      : '';
    const captionHtml = proj.results_caption
      ? `\n            <p class="has-text-centered is-size-6">${escapeHtml(proj.results_caption)}</p>`
      : '';
    sections.push(`    <section class="section pt-0">
        <div class="container is-max-desktop">${titleHtml}
            <div class="proj-rich-body">
                ${enhancedBody}
            </div>${captionHtml}
        </div>
    </section>`);
  }

  const highlights = Array.isArray(proj.highlights)
    ? proj.highlights.filter((h) => h && (h.title || h.metric || h.description))
    : [];
  if (highlights.length > 0) {
    const highlightCards = highlights
      .map((h) => {
        const breakdownHtml = h.breakdown ? `\n                        <p class="mt-3">${renderInlineBold(h.breakdown)}</p>` : '';
        return `                <div class="column">
                    <div class="box has-text-centered">
                        <h3 class="title is-4">${escapeHtml(h.title)}</h3>
                        <p class="title is-2 has-text-primary mb-2">${escapeHtml(h.metric)}</p>
                        <p>${escapeHtml(h.description)}</p>${breakdownHtml}
                    </div>
                </div>`;
      })
      .join('\n');
    sections.push(`    <section class="section pt-0">
        <div class="container is-max-desktop">
            <div class="columns">
${highlightCards}
            </div>
        </div>
    </section>`);
  }

  if (proj.takeaway && String(proj.takeaway).trim()) {
    sections.push(`    <section class="section pt-0">
        <div class="container is-max-desktop">
            <div class="content has-text-centered">
                <p><b>Takeaway:</b> ${escapeHtml(proj.takeaway)}</p>
            </div>
        </div>
    </section>`);
  }

  let bibtexScript = '';
  if (proj.bibtex && String(proj.bibtex).trim()) {
    sections.push(`    <section class="section pt-0" id="BibTeX">
        <div class="container is-max-desktop">
            <div class="columns is-centered">
                <div class="column is-10">
                    <div class="proj-bibtex-header">
                        <h2 class="title is-4 mb-0">BibTeX</h2>
                        <button type="button" class="proj-copy-btn" id="copy-bibtex-btn">Copy BibTeX</button>
                    </div>
                    <pre class="proj-bibtex-pre"><code id="bibtex-code">${escapeHtml(String(proj.bibtex).trim())}</code></pre>
                </div>
            </div>
        </div>
    </section>`);
    bibtexScript = `
    <script>
        (function () {
            const btn = document.getElementById('copy-bibtex-btn');
            const code = document.getElementById('bibtex-code');
            if (!btn || !code) return;
            btn.addEventListener('click', function () {
                navigator.clipboard?.writeText(code.textContent || '').then(function () {
                    const prev = btn.textContent;
                    btn.textContent = 'Copied!';
                    window.setTimeout(function () { btn.textContent = prev; }, 1800);
                });
            });
        })();
    </script>`;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="${escapeHtml(metaDesc)}">
    <title>${escapeHtml(shortTitle)} | ${escapeHtml(shortOwner)}</title>
    <link rel="icon" href="../favicon.svg" type="image/svg+xml" sizes="any">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="./static/css/bulma.min.css">
    <link rel="stylesheet" href="./static/css/index.css">
    <link rel="stylesheet" href="./static/css/project-nav.css">
    <script>
        (function () {
            var t = localStorage.getItem('theme') || localStorage.getItem('paper-theme');
            if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
        })();
    </script>
</head>
<body>
    <div id="project-navbar" data-current-project="${escapeHtml(paper.slug)}">
        <header class="proj-nav" role="banner">
            <nav class="proj-nav-inner" aria-label="Project navigation">
                <div class="proj-nav-brand">
                    <a class="proj-nav-home" href="../index.html" aria-label="Back to profile">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.8 12 3l9 7.8v9.2a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.2Zm2 1v7.2h2.5v-6h9v6H19v-7.2l-7-6.07L5 11.8Z"/></svg>
                        <span class="proj-nav-home-label">${escapeHtml(shortOwner)}</span>
                    </a>
                </div>
                <div class="proj-nav-center">
                    <div class="proj-nav-list">
                        <a class="proj-nav-link is-active" href="./${escapeHtml(paper.slug)}.html" aria-current="page"><span class="proj-nav-link-text">${escapeHtml(shortTitle)}</span></a>
                    </div>
                </div>
                <div class="proj-nav-actions"></div>
            </nav>
        </header>
    </div>
    <script src="./static/js/projects-data.js"></script>
    <script src="./static/js/projects-nav.js"></script>

    <section class="hero">
        <div class="hero-body">
            <div class="container is-max-desktop">
                <div class="columns is-centered">
                    <div class="column has-text-centered">
                        <h1 class="title is-2 publication-title">${escapeHtml(paper.title)}</h1>
                        <div class="is-size-5 publication-authors">
                            <span class="author-block">${authorsHtml}</span>
                        </div>${
                          proj.affiliation
                            ? `\n                        <div class="is-size-5 publication-authors"><span class="author-block"><b>${escapeHtml(proj.affiliation)}</b></span></div>`
                            : ''
                        }
                        <div class="is-size-5 publication-authors"><span class="author-block">${escapeHtml(paper.venue_details || paper.venue)}</span></div>${
                          buttons.length > 0
                            ? `\n                        <div class="column has-text-centered">\n                            <div class="publication-links">\n                                ${buttons.join('\n                                ')}\n                            </div>\n                        </div>`
                            : ''
                        }
                    </div>
                </div>
            </div>
        </div>
    </section>

${sections.join('\n\n')}

    <footer class="footer"><div class="container has-text-centered"><p>${escapeHtml(shortTitle)} · ${escapeHtml(shortOwner)} · <a href="../index.html">Back to profile</a></p></div></footer>${bibtexScript}
</body>
</html>
`;
}

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (entry.startsWith('.')) continue;
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function main() {
  const argv = process.argv.slice(2);
  const state = loadCmsState();
  const projectsDataJs = `// Auto-generated by scripts/build-cms.mjs from content/\nwindow.__PROJECT_NAV_DATA__ = ${JSON.stringify(state.projectNav, null, 2)};\n`;

  if (argv.includes('--prepare')) {
    const genDir = path.join(ROOT, 'src', 'generated');
    fs.mkdirSync(genDir, { recursive: true });
    fs.writeFileSync(
      path.join(genDir, 'cmsData.json'),
      JSON.stringify(
        {
          profile: state.profile,
          settings: state.settings,
          papers: state.publishedPapers,
          news: state.newsItems,
          projectNav: state.projectNav,
        },
        null,
        2
      ),
      'utf8'
    );
    fs.mkdirSync(path.join(ROOT, 'proj', 'static', 'js'), { recursive: true });
    fs.writeFileSync(path.join(ROOT, 'proj', 'static', 'js', 'projects-data.js'), projectsDataJs, 'utf8');
    for (const paper of state.projectPapers) {
      fs.writeFileSync(
        path.join(ROOT, 'proj', `${paper.slug}.html`),
        renderPaperProjectHtml(paper, state.profile, state.settings),
        'utf8'
      );
    }
    console.log(
      `[build-cms --prepare] ${state.counts.publishedPapers}/${state.counts.totalPapers} published papers, ${state.counts.projectPages} generated academic paper page(s)`
    );
  }

  const finalizeIdx = argv.indexOf('--finalize');
  if (finalizeIdx !== -1) {
    const outArg = argv[finalizeIdx + 1] || '_site';
    const outDir = path.resolve(ROOT, outArg);
    fs.mkdirSync(path.join(outDir, 'proj', 'static', 'js'), { recursive: true });

    if (fs.existsSync(path.join(ROOT, 'favicon.svg'))) {
      fs.copyFileSync(path.join(ROOT, 'favicon.svg'), path.join(outDir, 'favicon.svg'));
    }
    copyRecursive(path.join(ROOT, 'files'), path.join(outDir, 'files'));
    copyRecursive(path.join(ROOT, 'proj', 'static'), path.join(outDir, 'proj', 'static'));
    fs.writeFileSync(path.join(outDir, 'proj', 'static', 'js', 'projects-data.js'), projectsDataJs, 'utf8');

    for (const paper of state.projectPapers) {
      fs.writeFileSync(
        path.join(outDir, 'proj', `${paper.slug}.html`),
        renderPaperProjectHtml(paper, state.profile, state.settings),
        'utf8'
      );
    }

    fs.writeFileSync(path.join(outDir, '.nojekyll'), '', 'utf8');
    console.log(`[build-cms --finalize] Finalized static assets & academic pages in ${path.relative(ROOT, outDir)}`);
  }
}

main();
