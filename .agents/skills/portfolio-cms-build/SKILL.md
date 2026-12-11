---
name: portfolio-cms-build
description: >-
  Update, publish, hide, or rebuild Nhan Tran's Pages CMS research portfolio and
  project pages. Use when modifying papers, news, profile content, pinned projects,
  or verifying a build before pushing to GitHub Pages.
---

# Portfolio CMS Build & Verification Runbook

## Steps

1. **Sync remote CMS commits first**
   ```powershell
   git fetch origin; git status -sb; git log HEAD..origin/main --oneline
   ```
   Pull/rebase if Pages CMS has newer commits on `origin/main`.

2. **Edit source content or templates**
   - Papers: `content/papers/<slug>.json` (`published: true/false`, `tier`, `project_page`)
   - Custom News: `content/news.json`
   - Profile & Featured Spotlight: `content/profile.json`
   - Navbar & Pinned Projects: `content/settings.json`
   - Bespoke custom React project pages (e.g., `proj/lacviet.html` -> `src/pages/LacVietPage.jsx`): ensure listed in `settings.json -> pinned_projects` and `vite.config.js -> build.rollupOptions.input`.

3. **Build and sync generated CMS files**
   ```powershell
   npm.cmd run build
   ```
   (Runs `node scripts/build-cms.mjs --prepare && vite build && node scripts/build-cms.mjs --finalize _site`, outputting the deployable site into `_site/`.)

4. **Validate syntax and hidden-paper privacy**
   - Check JS syntax: `node --check proj/static/js/projects-nav.js; node --check proj/static/js/projects-data.js`
   - Validate `.pages.yml` and `content/**/*.json` parse cleanly.
   - Verify no `"published": false` paper titles or slugs appear in `_site/index.html`, `_site/proj/`, or `_site/proj/static/js/projects-data.js`.

5. **Commit cleanly**
   - Stage only intended portfolio/CMS files explicitly (never `git add .` when untracked local files or cloned reference repos exist in the workspace).
   - Push to `origin/main` so `.github/workflows/jekyll-gh-pages.yml` builds `_site/` and deploys to GitHub Pages.
