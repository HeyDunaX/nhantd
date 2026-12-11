#!/usr/bin/env node
/**
 * Zero-dependency static site generator for Nhan Tran's research portfolio.
 * Reads CMS-managed JSON files from `content/` and outputs:
 *   - index.html (News, Publications, Open-Source Artifacts, Profile, Awards, Misc)
 *   - proj/<slug>.html (auto-generated project pages for published papers with project_page.enabled)
 *   - proj/static/js/projects-data.js (auto-synced registry for projects-nav.js)
 *
 * Usage:
 *   node scripts/build.mjs --out _site
 *   node scripts/build.mjs --out _site --sync-root
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function parseArgs(argv) {
  let outDir = '_site';
  let syncRoot = false;
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--out' && argv[i + 1]) {
      outDir = argv[i + 1];
      i += 1;
    } else if (argv[i] === '--sync-root') {
      syncRoot = true;
    }
  }
  return { outDir: path.resolve(ROOT, outDir), syncRoot };
}

function readJson(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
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
  // Links [label](https://...) or [label](./...)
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

function formatAuthors(authors, myAuthorNames, mode) {
  const list = Array.isArray(authors) ? authors.filter(Boolean) : [];
  const mySet = new Set(
    (Array.isArray(myAuthorNames) ? myAuthorNames : []).map((name) =>
      String(name).trim().toLowerCase()
    )
  );

  const rendered = list.map((author) => {
    const clean = String(author).trim();
    const baseName = clean.replace(/\*+$/g, '').trim().toLowerCase();
    const escaped = escapeHtml(clean);
    if (mySet.has(baseName)) {
      return mode === 'project'
        ? `<b>${escaped}</b>`
        : `<span class="author-me">${escaped}</span>`;
    }
    return escaped;
  });

  if (rendered.length <= 1) return rendered.join('');
  if (rendered.length === 2) return `${rendered[0]} and ${rendered[1]}`;
  return `${rendered.slice(0, -1).join(', ')} and ${rendered[rendered.length - 1]}`;
}

function formatLanguages(languages) {
  const list = Array.isArray(languages) ? languages.filter(Boolean) : [];
  const rendered = list.map((lang) => `<b>${escapeHtml(lang)}</b>`);
  if (rendered.length <= 1) return rendered.join('');
  if (rendered.length === 2) return `${rendered[0]} and ${rendered[1]}`;
  return `${rendered.slice(0, -1).join(', ')} and ${rendered[rendered.length - 1]}`;
}

function enhanceRichBodyHtml(rawHtml) {
  if (!rawHtml || !String(rawHtml).trim()) return '';
  let html = String(rawHtml).trim();

  // Rewrite root-relative media paths from Pages CMS (/files/...) to project-relative (../files/...)
  html = html.replace(/(src|href)=(["'])\/files\//gi, '$1=$2../files/');

  // Upgrade plain <table> blocks into Bulma responsive hoverable tables
  html = html.replace(/<table(?![^>]*class=)([^>]*)>([\s\S]*?)<\/table>/gi, (_, attrs, inner) => {
    return `<div class="table-container"><table class="table is-fullwidth is-hoverable"${attrs}>${inner}</table></div>`;
  });

  return html;
}

function loadPapers() {
  const papersDir = path.join(ROOT, 'content', 'papers');
  if (!fs.existsSync(papersDir)) return [];

  const files = fs
    .readdirSync(papersDir)
    .filter((f) => f.endsWith('.json'))
    .sort();

  const seenSlugs = new Set();
  const papers = files.map((file) => {
    const fullPath = path.join(papersDir, file);
    const data = readJson(fullPath);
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

  papers.sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    if (b.sort_order !== a.sort_order) return b.sort_order - a.sort_order;
    return String(a.short_title || a.title || '').localeCompare(
      String(b.short_title || b.title || '')
    );
  });

  return papers;
}

function loadCustomNews() {
  const newsPath = path.join(ROOT, 'content', 'news.json');
  if (!fs.existsSync(newsPath)) return [];
  const data = readJson(newsPath);
  const items = Array.isArray(data && data.items) ? data.items : [];
  return items
    .filter((item) => item && item.published !== false && item.content && String(item.content).trim())
    .map((item, idx) => ({
      date: String(item.date || '').trim(),
      sort_order: Number(item.sort_order) || 0,
      tieBreaker: idx,
      html: renderInlineMarkdown(String(item.content).trim()),
    }));
}

function renderIndexHtml(profile, settings, publishedPapers, customNewsItems) {
  const portraitSrc = normalizeAssetPath(profile.portrait || '/files/portrait-studio.png', './');

  const socialLinksHtml = (profile.social_links || [])
    .filter((item) => item && item.label && item.url)
    .map(
      (item) =>
        `                    <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener">${escapeHtml(item.label)}</a>`
    )
    .join('\n');

  const researchInterestsHtml = (profile.research_interests || [])
    .filter((item) => item && item.title)
    .map(
      (item) =>
        `                <li><b>${escapeHtml(item.title)}:</b> ${escapeHtml(item.description)}</li>`
    )
    .join('\n');

  const paperNewsEntries = publishedPapers
    .filter((p) => p.show_in_news)
    .map((p, idx) => {
      const dateTag = escapeHtml(p.news_date || String(p.year || ''));
      const suffix =
        p.news_text && String(p.news_text).trim()
          ? String(p.news_text).trim()
          : `was accepted to ${p.venue}.`;
      return {
        sort_order: p.sort_order || p.year * 100,
        tieBreaker: idx,
        li: `                    <li><b>[${dateTag}]</b> Our paper <strong><i>${escapeHtml(p.title)}</i></strong> ${escapeHtml(suffix)}</li>`,
      };
    });

  const customNewsEntries = (customNewsItems || []).map((item, idx) => {
    const datePrefix = item.date ? `<b>[${escapeHtml(item.date)}]</b> ` : '';
    return {
      sort_order: item.sort_order,
      tieBreaker: 1000 + idx,
      li: `                    <li>${datePrefix}${item.html}</li>`,
    };
  });

  const allNewsEntries = [...paperNewsEntries, ...customNewsEntries].sort((a, b) => {
    if (b.sort_order !== a.sort_order) return b.sort_order - a.sort_order;
    return a.tieBreaker - b.tieBreaker;
  });

  const newsHtml =
    allNewsEntries.length > 0
      ? allNewsEntries.map((entry) => entry.li).join('\n')
      : '                    <li class="empty-state">Updates coming soon.</li>';

  const contactEmailsHtml = (profile.contact_emails || [])
    .filter(Boolean)
    .map(
      (email) =>
        `                <a class="email-tag" href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>`
    )
    .join('<br>\n');

  // Group publications by year descending
  const yearsMap = new Map();
  for (const paper of publishedPapers) {
    const yr = paper.year || 'Other';
    if (!yearsMap.has(yr)) yearsMap.set(yr, []);
    yearsMap.get(yr).push(paper);
  }

  const publicationsHtml =
    publishedPapers.length > 0
      ? Array.from(yearsMap.entries())
          .map(([year, list]) => {
            const cards = list
              .map((p) => {
                const links = [];
                if (p.project_page && p.project_page.enabled) {
                  links.push(`[<a href="./proj/${escapeHtml(p.slug)}.html">website</a>]`);
                }
                if (p.paper_url && String(p.paper_url).trim()) {
                  links.push(
                    `[<a href="${escapeHtml(p.paper_url)}" target="_blank" rel="noopener">paper</a>]`
                  );
                }
                if (p.code_url && String(p.code_url).trim()) {
                  links.push(
                    `[<a href="${escapeHtml(p.code_url)}" target="_blank" rel="noopener">code</a>]`
                  );
                }
                const authorsLine = formatAuthors(p.authors, settings.my_author_names, 'index');
                const linksBlock = links.length > 0 ? `<br>\n                ${links.join(' ')}` : '';
                return `            <div class="pub-card">
                <span class="pub-title">${escapeHtml(p.title)}</span>
                <span class="pub-venue">${escapeHtml(p.venue_details || p.venue)}</span><br>
                ${authorsLine}${linksBlock}
            </div>`;
              })
              .join('\n');
            return `            <span class="year-tag">${escapeHtml(year)}</span>\n${cards}`;
          })
          .join('\n')
      : '            <p class="empty-state">Publications coming soon.</p>';

  const artifactItems = [];
  const featuredInit = profile.featured_initiative;
  if (featuredInit && featuredInit.enabled && featuredInit.artifact_description && String(featuredInit.artifact_description).trim()) {
    const fLinks = [];
    if (featuredInit.page_url) {
      fLinks.push(`[<a href="${escapeHtml(featuredInit.page_url)}">project page</a>]`);
    }
    if (featuredInit.secondary_url) {
      fLinks.push(
        `[<a href="${escapeHtml(featuredInit.secondary_url)}" target="_blank" rel="noopener">${escapeHtml(featuredInit.secondary_label || 'dataset')}</a>]`
      );
    }
    const fLinksLine = fLinks.length > 0 ? `<br>\n                    ${fLinks.join(' ')}` : '';
    artifactItems.push(
      `                <li><b>${escapeHtml(featuredInit.nav_label || 'LacViet')}:</b> ${escapeHtml(featuredInit.artifact_description)}${fLinksLine}</li>`
    );
  }

  const artifactPapers = publishedPapers.filter(
    (p) => p.artifact_description && String(p.artifact_description).trim()
  );
  for (const p of artifactPapers) {
    const links = [];
    if (p.code_url && String(p.code_url).trim()) {
      links.push(
        `[<a href="${escapeHtml(p.code_url)}" target="_blank" rel="noopener">GitHub</a>]`
      );
    }
    if (p.project_page && p.project_page.enabled) {
      links.push(`[<a href="./proj/${escapeHtml(p.slug)}.html">project website</a>]`);
    }
    const linksLine = links.length > 0 ? `<br>\n                    ${links.join(' ')}` : '';
    artifactItems.push(
      `                <li><b>${escapeHtml(p.short_title || p.title)}:</b> ${escapeHtml(p.artifact_description)}${linksLine}</li>`
    );
  }
  const artifactsHtml =
    artifactItems.length > 0
      ? artifactItems.join('\n')
      : '                <li class="empty-state">Open-source artifacts coming soon.</li>';

  const vnFlagSvg =
    '<svg class="vn-flag-inline" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" rx="2.5" fill="#da251d"/><polygon fill="#ffcd00" points="15,4.2 16.38,8.45 20.85,8.45 17.23,11.08 18.62,15.33 15,12.7 11.38,15.33 12.77,11.08 9.15,8.45 13.62,8.45"/></svg>';

  const pinnedNavTabHtml =
    featuredInit && featuredInit.enabled && featuredInit.page_url
      ? `\n            <a class="tab-link-featured" href="${escapeHtml(featuredInit.page_url)}" title="${escapeHtml(featuredInit.title || featuredInit.nav_label || '')}">${featuredInit.nav_icon === 'vn-flag' ? vnFlagSvg : ''}<span>${escapeHtml(featuredInit.nav_label || 'LacViet')}</span><span aria-hidden="true">&#8599;</span></a>`
      : '';

  const featuredSpotlightHtml =
    featuredInit && featuredInit.enabled && featuredInit.title
      ? `            <div class="featured-spotlight">
                <div class="featured-spotlight-body">
                    <div class="featured-spotlight-kicker">${featuredInit.nav_icon === 'vn-flag' ? vnFlagSvg : ''}<span>${escapeHtml(featuredInit.kicker || 'Featured Community Dataset')}</span></div>
                    <div class="featured-spotlight-title">${escapeHtml(featuredInit.title)}</div>
                    <p class="featured-spotlight-desc">${escapeHtml(featuredInit.description || '')}</p>
                </div>
                <div class="featured-spotlight-actions">
                    <a class="featured-spotlight-cta" href="${escapeHtml(featuredInit.page_url || './proj/lacviet.html')}">${escapeHtml(featuredInit.cta_label || 'Explore Story →')}</a>${
                      featuredInit.secondary_url
                        ? `\n                    <a class="featured-spotlight-secondary" href="${escapeHtml(featuredInit.secondary_url)}" target="_blank" rel="noopener">${escapeHtml(featuredInit.secondary_label || 'Hugging Face')}</a>`
                        : ''
                    }
                </div>
            </div>\n\n`
      : '';

  const awardsHtml = (profile.awards || [])
    .filter((item) => item && item.title)
    .map(
      (item) =>
        `                <li><b>${escapeHtml(item.title)}</b>, ${escapeHtml(item.detail)}</li>`
    )
    .join('\n');

  const beyondHtml = (profile.beyond_research || [])
    .filter((item) => item && item.title)
    .map((item) => {
      const linkPart =
        item.link_url && item.link_label
          ? ` <a href="${escapeHtml(item.link_url)}" target="_blank" rel="noopener">${escapeHtml(item.link_label)}</a>.`
          : '';
      return `                <li><b>${escapeHtml(item.title)}:</b> ${escapeHtml(item.description)}${linkPart}</li>`;
    })
    .join('\n');

  const exploringHtml = (profile.exploring_next || [])
    .filter((item) => item && item.title)
    .map(
      (item) =>
        `                <li><b>${escapeHtml(item.title)}:</b> ${escapeHtml(item.description)}</li>`
    )
    .join('\n');

  const roleHtml =
    profile.role_org_url && profile.role_org_name
      ? `${escapeHtml(profile.role_prefix || '')} <a href="${escapeHtml(profile.role_org_url)}" target="_blank" rel="noopener">${escapeHtml(profile.role_org_name)}</a>`
      : escapeHtml(profile.role_prefix || '');

  const firstBioHtml =
    profile.institution_url && profile.institution_name
      ? `${escapeHtml(profile.bio_intro_before_link || '')} <a href="${escapeHtml(profile.institution_url)}" target="_blank" rel="noopener">${escapeHtml(profile.institution_name)}</a>.`
      : escapeHtml(profile.bio_intro_before_link || '');

  const equalNote = settings.equal_contribution_note || '* denotes equal contribution.';

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(profile.site_title || profile.name)}</title>
    <meta name="description" content="${escapeHtml(profile.meta_description || '')}">
    <meta name="keywords" content="${escapeHtml(profile.meta_keywords || '')}">
    <link rel="icon" href="favicon.svg" type="image/svg+xml" sizes="any">
    <link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&family=Source+Sans+3:wght@400;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" type="text/css" href="./stylesheet.css">
</head>
<body>
    <button onclick="topFunction()" id="backToTop" title="Go to top">
        <svg viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"></polyline></svg>
    </button>

    <div id="container">
        <button id="theme-toggle" title="Toggle dark mode" aria-label="Toggle dark mode">
            <svg id="sun-icon" style="display:none" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
            <svg id="moon-icon" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
        </button>
        <header class="profile-section">
            <div class="portrait-wrapper">
                <img src="${escapeHtml(portraitSrc)}" alt="${escapeHtml(profile.short_name || profile.name)}" class="portrait">
            </div>
            <div class="bio-wrapper">
                <h1>${escapeHtml(profile.name)}</h1>
                <div class="role-tag">${roleHtml}</div>
                <p>${firstBioHtml}</p>
                <p>${escapeHtml(profile.bio_second_paragraph || '')}</p>
                <div class="social-links">
${socialLinksHtml}
                </div>
            </div>
        </header>

        <nav class="tabs-nav">
            <button class="tab-btn active" onclick="openTab(event, 'research')">Overview</button>
            <button class="tab-btn" onclick="openTab(event, 'publications')">Publications</button>
            <button class="tab-btn" onclick="openTab(event, 'activities')">Activities</button>
            <button class="tab-btn" onclick="openTab(event, 'miscellaneous')">Miscellaneous</button>${pinnedNavTabHtml}
        </nav>

        <div id="research" class="tab-content active">
${featuredSpotlightHtml}            <section-title>Research Interests</section-title>
            <ul>
${researchInterestsHtml}
            </ul>

            <section-title>News</section-title>
            <div class="news-scroller at-top at-bottom">
                <ul class="news-list">
${newsHtml}
                </ul>
            </div>

            <section-title>Contact</section-title>
            <p>${escapeHtml(profile.contact_institution || '')}<br>
${contactEmailsHtml}
            </p>
        </div>

        <div id="publications" class="tab-content">
            <p style="font-size: 1rem; color: var(--text-light); margin-bottom: 20px;">${escapeHtml(equalNote)}</p>
${publicationsHtml}
        </div>

        <div id="activities" class="tab-content">
            <section-title>Open-Source Artifacts</section-title>
            <ul>
${artifactsHtml}
            </ul>

            <section-title>Honors &amp; Awards</section-title>
            <ul>
${awardsHtml}
            </ul>
        </div>

        <div id="miscellaneous" class="tab-content">
            <section-title>Languages</section-title>
            <ul>
                <li>${formatLanguages(profile.languages)}</li>
            </ul>

            <section-title>Beyond Research</section-title>
            <ul>
${beyondHtml}
            </ul>

            <section-title>Exploring Next</section-title>
            <ul>
${exploringHtml}
            </ul>
        </div>

        <footer>&copy; ${escapeHtml(profile.footer_year || new Date().getFullYear())} ${escapeHtml(profile.name)}.</footer>
    </div>

    <script>
        function activateTab(tabName) {
            const target = document.getElementById(tabName);
            if (!target || !target.classList.contains('tab-content')) return false;
            document.querySelectorAll('.tab-content').forEach(tab => {
                tab.style.display = 'none';
                tab.classList.remove('active');
            });
            document.querySelectorAll('.tab-btn').forEach(button => {
                const isMatch = button.getAttribute('onclick')?.includes(\`'\${tabName}'\`);
                button.classList.toggle('active', Boolean(isMatch));
            });
            target.style.display = 'block';
            target.classList.add('active');
            return true;
        }

        function openTab(evt, tabName) {
            activateTab(tabName);
            if (evt && evt.currentTarget) evt.currentTarget.classList.add('active');
            if (window.innerWidth < 768) {
                window.scrollTo({ top: document.querySelector('.tabs-nav').offsetTop - 10, behavior: 'smooth' });
            }
        }

        function syncTabFromHash() {
            const hashTab = window.location.hash.replace(/^#/, '');
            if (hashTab) activateTab(hashTab);
        }
        syncTabFromHash();
        window.addEventListener('hashchange', syncTabFromHash);

        const backToTop = document.getElementById('backToTop');
        window.onscroll = () => {
            backToTop.style.display = document.documentElement.scrollTop > 0 ? 'block' : 'none';
        };
        function topFunction() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        const newsScroller = document.querySelector('.news-scroller');
        function updateNewsFade() {
            if (!newsScroller) return;
            const isScrollable = newsScroller.scrollHeight > newsScroller.clientHeight + 1;
            newsScroller.classList.toggle('is-scrollable', isScrollable);
            newsScroller.classList.toggle('at-top', newsScroller.scrollTop <= 1);
            newsScroller.classList.toggle('at-bottom', newsScroller.scrollTop + newsScroller.clientHeight >= newsScroller.scrollHeight - 1);
        }
        newsScroller?.addEventListener('scroll', updateNewsFade, { passive: true });
        window.addEventListener('resize', updateNewsFade);
        updateNewsFade();

        const themeToggle = document.getElementById('theme-toggle');
        const sunIcon = document.getElementById('sun-icon');
        const moonIcon = document.getElementById('moon-icon');
        const savedTheme = localStorage.getItem('profile-theme');
        if (savedTheme !== 'light') document.documentElement.setAttribute('data-theme', 'dark');
        function updateThemeIcon() {
            const dark = document.documentElement.getAttribute('data-theme') === 'dark';
            sunIcon.style.display = dark ? 'block' : 'none';
            moonIcon.style.display = dark ? 'none' : 'block';
        }
        updateThemeIcon();
        themeToggle.addEventListener('click', () => {
            const dark = document.documentElement.getAttribute('data-theme') === 'dark';
            if (dark) {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('profile-theme', 'light');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('profile-theme', 'dark');
            }
            updateThemeIcon();
        });
    </script>
</body>
</html>
`;
}

function renderProjectHtml(paper, profile, settings) {
  const proj = paper.project_page || {};
  const shortTitle = paper.short_title || paper.title;
  const shortOwner = profile.short_name || profile.name;
  const metaDesc = proj.tagline ? `${shortTitle}: ${proj.tagline}.` : paper.title;

  const authorsHtml = formatAuthors(paper.authors, settings.my_author_names, 'project');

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

  const stats = Array.isArray(proj.stats)
    ? proj.stats.filter((s) => s && (s.value || s.label))
    : [];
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
        const breakdownHtml = h.breakdown
          ? `\n                        <p class="mt-3">${renderInlineBold(h.breakdown)}</p>`
          : '';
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
    <link href="https://fonts.googleapis.com/css?family=Google+Sans|Noto+Sans|Castoro" rel="stylesheet">
    <link rel="stylesheet" href="./static/css/bulma.min.css">
    <link rel="stylesheet" href="./static/css/index.css">
    <link rel="stylesheet" href="./static/css/project-nav.css">
    <script>
        if (localStorage.getItem('paper-theme') === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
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

function renderProjectsDataJs(profile, settings, publishedPapers) {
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

  const paperEntries = publishedPapers
    .filter((p) => p.project_page && p.project_page.enabled && !pinnedIds.has(p.slug))
    .map((p) => ({
      id: p.slug,
      title: p.short_title || p.title,
      subtitle: (p.project_page && p.project_page.tagline) || p.title,
      venue: p.venue || '',
      year: p.year || 0,
      tier: p.normalizedTier,
      href: `./${p.slug}.html`,
      featured: Boolean(p.project_page && p.project_page.featured),
      hidden: false,
    }));

  const projectEntries = [...pinnedCustomEntries, ...paperEntries];

  const payload = {
    config: {
      profileHref: '../index.html',
      publicationsHref: '../index.html#publications',
      profileName: profile.short_name || profile.name || 'Home',
      maxPinnedDesktop: Number(settings.max_pinned_desktop) || 4,
      maxPinnedTablet: Number(settings.max_pinned_tablet) || 2,
      autoHideLowerTiersWhenAStarExists:
        settings.auto_hide_lower_tiers_when_a_star_exists !== false,
      searchThreshold: Number(settings.search_threshold) || 5,
    },
    projects: projectEntries,
  };

  return `// Auto-generated by scripts/build.mjs from content/papers/*.json & content/settings.json
window.__PROJECT_NAV_DATA__ = ${JSON.stringify(payload, null, 2)};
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
  const { outDir, syncRoot } = parseArgs(process.argv.slice(2));
  const profile = readJson(path.join(ROOT, 'content', 'profile.json'));
  const settings = readJson(path.join(ROOT, 'content', 'settings.json'));
  const allPapers = loadPapers();
  const customNewsItems = loadCustomNews();
  const publishedPapers = allPapers.filter((p) => p.published);
  const projectPapers = publishedPapers.filter((p) => p.project_page && p.project_page.enabled);

  // Clean and prepare output directory
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(path.join(outDir, 'proj', 'static', 'js'), { recursive: true });

  // Copy static assets
  for (const staticFile of ['stylesheet.css', 'favicon.svg']) {
    const src = path.join(ROOT, staticFile);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(outDir, staticFile));
    }
  }
  copyRecursive(path.join(ROOT, 'files'), path.join(outDir, 'files'));
  copyRecursive(path.join(ROOT, 'proj', 'static'), path.join(outDir, 'proj', 'static'));

  // Render generated files
  const indexHtml = renderIndexHtml(profile, settings, publishedPapers, customNewsItems);
  const projectsDataJs = renderProjectsDataJs(profile, settings, publishedPapers);

  fs.writeFileSync(path.join(outDir, 'index.html'), indexHtml, 'utf8');
  fs.writeFileSync(
    path.join(outDir, 'proj', 'static', 'js', 'projects-data.js'),
    projectsDataJs,
    'utf8'
  );
  fs.writeFileSync(path.join(outDir, '.nojekyll'), '', 'utf8');

  for (const paper of projectPapers) {
    const projHtml = renderProjectHtml(paper, profile, settings);
    fs.writeFileSync(path.join(outDir, 'proj', `${paper.slug}.html`), projHtml, 'utf8');
  }

  // Copy bespoke pinned custom project HTML pages (e.g. proj/lacviet.html) into output
  const pinnedCustomPages = Array.isArray(settings.pinned_projects) ? settings.pinned_projects : [];
  for (const customProj of pinnedCustomPages) {
    if (!customProj || customProj.hidden || !customProj.href) continue;
    const relHref = String(customProj.href).replace(/^\.\//, '');
    if (!relHref.endsWith('.html') || relHref.includes('..') || /^https?:\/\//i.test(relHref)) continue;
    const srcCustom = path.join(ROOT, 'proj', relHref);
    if (fs.existsSync(srcCustom)) {
      fs.copyFileSync(srcCustom, path.join(outDir, 'proj', relHref));
    }
  }

  if (syncRoot) {
    fs.writeFileSync(path.join(ROOT, 'index.html'), indexHtml, 'utf8');
    fs.writeFileSync(
      path.join(ROOT, 'proj', 'static', 'js', 'projects-data.js'),
      projectsDataJs,
      'utf8'
    );
    for (const paper of projectPapers) {
      const projHtml = renderProjectHtml(paper, profile, settings);
      fs.writeFileSync(path.join(ROOT, 'proj', `${paper.slug}.html`), projHtml, 'utf8');
    }
  }

  console.log(
    `Built site to ${path.relative(ROOT, outDir) || '.'}: ` +
      `${publishedPapers.length}/${allPapers.length} published papers, ` +
      `${projectPapers.length} project page(s)` +
      (syncRoot ? ' (synced root files)' : '')
  );
}

main();
