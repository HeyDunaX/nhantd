#!/usr/bin/env node
/**
 * Static Site Generation (SSG) pre-renderer for React + Vite pages.
 * Injects full server-rendered HTML into `<div id="root"></div>` for
 * `_site/index.html` and `_site/proj/lacviet.html` so non-JS crawlers
 * (ChatGPT, Claude, Perplexity, Googlebot, curl) read 100% of page content,
 * and emits `_site/llms.txt` + `_site/robots.txt` (strictly excluding any
 * unpublished papers).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function stripHtmlTags(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function injectIntoRoot(filePath, renderedHtml) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing built HTML file: ${filePath}`);
  }
  const src = fs.readFileSync(filePath, 'utf8');
  const target = '<div id="root"></div>';
  if (!src.includes(target)) {
    throw new Error(`Could not find ${target} in ${filePath}`);
  }
  const out = src.replace(target, `<div id="root">${renderedHtml}</div>`);
  fs.writeFileSync(filePath, out, 'utf8');
}

function buildLlmsTxt({ cmsData, lacviet }) {
  const { profile, papers, news } = cmsData;
  const lines = [];

  lines.push(`# ${profile.name} — Research Portfolio`);
  lines.push('');
  lines.push(`> ${profile.meta_description}`);
  lines.push('');
  lines.push(`- Role: ${profile.role_prefix} ${profile.role_org_name} (${profile.role_org_url})`);
  lines.push(`- Institution: ${profile.institution_name} (${profile.institution_url})`);
  if (Array.isArray(profile.contact_emails) && profile.contact_emails.length) {
    lines.push(`- Contact: ${profile.contact_emails.join(', ')}`);
  }
  for (const s of profile.social_links || []) {
    lines.push(`- ${s.label}: ${s.url}`);
  }
  lines.push('');

  lines.push('## Pages');
  lines.push('- [Research Portfolio](./index.html): Bio, research interests, news, publications, open-source artifacts, honors & awards.');
  lines.push('- [LacViet-MT](./proj/lacviet.html): Open parallel translation dataset for Vietnamese ethnic minority languages.');
  for (const p of papers) {
    if (p.project_page?.enabled) {
      lines.push(`- [${p.short_title || p.title}](./proj/${p.slug}.html): ${p.project_page.tagline || p.title}`);
    }
  }
  lines.push('');

  lines.push('## Research Interests');
  for (const item of profile.research_interests || []) {
    lines.push(`- **${item.title}**: ${item.description}`);
  }
  lines.push('');

  lines.push('## Publications');
  for (const p of papers) {
    const authors = (p.authors || []).join(', ');
    const links = [];
    if (p.project_page?.enabled) links.push(`website: ./proj/${p.slug}.html`);
    if (p.paper_url) links.push(`paper: ${p.paper_url}`);
    if (p.code_url) links.push(`code: ${p.code_url}`);
    lines.push(`- **${p.title}** (${p.venue_details || p.venue}, ${p.year}) — ${authors}${links.length ? ` [${links.join(' | ')}]` : ''}`);
  }
  lines.push('');

  lines.push('## LacViet-MT Open Dataset');
  lines.push(`- Hugging Face: ${lacviet.hfUrl}`);
  lines.push(
    `- Scale: ${lacviet.stats.pairs.toLocaleString('en-US')} parallel pairs (${lacviet.stats.sentences.toLocaleString('en-US')} full sentences) across ${lacviet.stats.languages} languages of Vietnam, ${lacviet.stats.families} language families, and ${lacviet.stats.scripts} writing systems.`
  );
  lines.push(`- Mission: ${lacviet.story.subtitle}`);
  lines.push(`- Community note: ${lacviet.story.call1}`);
  const langNames = (lacviet.stats.subsets || []).map((s) => `${s.name} (${s.total.toLocaleString('en-US')})`).join(', ');
  if (langNames) {
    lines.push(`- Languages included: ${langNames}`);
  }
  lines.push('');

  lines.push('## Recent News');
  for (const n of news || []) {
    lines.push(`- [${n.date}] ${stripHtmlTags(n.html)}`);
  }
  lines.push('');

  lines.push('## Honors & Awards');
  for (const a of profile.awards || []) {
    lines.push(`- **${a.title}**, ${a.detail}`);
  }
  lines.push('');

  return lines.join('\n');
}

async function main() {
  const outArg = process.argv[2] || '_site';
  const outDir = path.resolve(ROOT, outArg);

  const vite = await createServer({
    root: ROOT,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  });

  try {
    const mod = await vite.ssrLoadModule('/src/entries/ssr.jsx');
    const portfolioHtml = mod.renderPortfolio();
    const lacvietHtml = mod.renderLacViet();
    const summaryData = mod.getSiteSummaryData();

    injectIntoRoot(path.join(outDir, 'index.html'), portfolioHtml);
    injectIntoRoot(path.join(outDir, 'proj', 'lacviet.html'), lacvietHtml);

    fs.writeFileSync(path.join(outDir, 'llms.txt'), buildLlmsTxt(summaryData), 'utf8');
    fs.writeFileSync(path.join(outDir, 'robots.txt'), 'User-agent: *\nAllow: /\n', 'utf8');

    console.log(
      `[prerender] Injected static HTML into index.html (${portfolioHtml.length} bytes) & proj/lacviet.html (${lacvietHtml.length} bytes), and generated llms.txt + robots.txt`
    );
  } finally {
    await vite.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
