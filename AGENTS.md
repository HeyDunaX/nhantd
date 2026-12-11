---
description: Workspace guardrails for Nhan Tran's Pages CMS research portfolio, LacViet-MT heritage design, hidden-paper privacy, and clean Git hygiene.
---

# Portfolio Workspace Rules (`nhantd`)

## 1. Pages CMS Single Source of Truth
- All portfolio data lives in `content/` (`content/papers/*.json`, `content/news.json`, `content/profile.json`, `content/settings.json`) and is configured via `.pages.yml`.
- Always check `git fetch origin` before editing in case Pages CMS pushed commits directly to `origin/main`.
- Never make manual edits solely to generated `src/generated/cmsData.json`, `proj/morphel.html`, or `proj/static/js/projects-data.js` without updating `content/`, `src/`, or `scripts/build-cms.mjs` and running `npm run build` (`npm.cmd run build` on Windows PowerShell).
- Keep the Pages CMS bridge (`scripts/build-cms.mjs`) zero-dependency and compatible with React + Vite (`vite.config.js`) and `.github/workflows/jekyll-gh-pages.yml`.

## 2. Unpublished / Hidden Paper Privacy
- Papers marked `"published": false` (e.g., pending acceptance or archival release) must never appear in `_site/index.html`, `_site/proj/`, or `_site/proj/static/js/projects-data.js`.
- Always strip unpublished entries at build time rather than leaving HTML comments or client-side JSON fields exposed.

## 3. Scalable Project Navbar & Pinned LacViet Rule
- Keep the shared navbar (`proj/static/js/projects-nav.js` + `proj/static/css/project-nav.css`) zero-overflow across desktop, tablet, and mobile via responsive pinning, searchable dropdown, and `ResizeObserver`.
- Maintain `auto_hide_lower_tiers_when_a_star_exists: true`: once any published `A*` project exists, `unranked` and `workshop` items auto-hide from the menu.
- Permanently pin community flagship projects (`pinned_always: true`, e.g., **LacViet**) at slot #1 across desktop and mobile even after `A*` papers exist.
- Always render the Vietnam flag as an inline SVG (never raw Unicode flag emoji `🇻🇳`, which renders as `VN` text on Windows).

## 4. Vietnamese Heritage Design & Dataset Ethics
- Preserve authentic Vietnamese cultural identity (warm *Giấy Dó*, *Sơn Mài* lacquer, *Đông Sơn* / *Chim Lạc* / *Thổ Cẩm* motifs, hand-drawn editorial warmth) using original artwork and code—never copy or plagiarize reference sites.
- For **LacViet-MT** and open datasets, always state automation limits honestly, invite native-speaker review, and prominently acknowledge all upstream data creators and license tiers (`open_commercial`, `open_noncommercial`, `reproducible_only`).
- Include proper Unicode webfonts (`Noto Sans Cham`, `Noto Sans Tai Viet`, `Noto Sans Khmer`) whenever rendering Vietnamese ethnic scripts.

## 5. Git & Asset Hygiene
- Never commit untracked local files (`profile.png`), build output (`_site/`), leftover third-party template assets, or cloned reference repositories (`open-lovable/`, `awwwards-collection/`, `GSAP/`, `lenis/`, `playwright-mcp/`).
- Rewrite Pages CMS `/files/...` media URLs to relative paths (`./files/...` at root, `../files/...` in `proj/`) so assets work on GitHub Pages subpaths.
