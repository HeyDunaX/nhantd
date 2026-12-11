import React, { useEffect, useMemo, useRef, useState } from 'react';
import cmsData from '../generated/cmsData.json';
import { useTheme } from '../components/ThemeProvider';
import { VnFlag } from '../components/VnFlag';
import {
  BIBTEX,
  LACVIET_I18N,
  LACVIET_SUBSETS,
  OPEN_UPSTREAM_SOURCES,
  PYTHON_SNIPPET,
  REPRODUCIBLE_SOURCES,
} from '../data/lacvietData';

function resolveVisibleProjects(projectNav) {
  const list = (projectNav?.projects || []).filter((p) => !p.hidden);
  const autoHide = projectNav?.config?.autoHideLowerTiersWhenAStarExists !== false;
  const hasAStar = list.some((p) => p.tier === 'a_star');
  const filtered = autoHide && hasAStar
    ? list.filter((p) => p.pinnedAlways || p.tier === 'a_star' || p.tier === 'community')
    : list;

  return [...filtered].sort((a, b) => {
    const pinDiff = (b.pinnedAlways ? 1 : 0) - (a.pinnedAlways ? 1 : 0);
    if (pinDiff !== 0) return pinDiff;
    return (b.year || 0) - (a.year || 0);
  });
}

export function LacVietPage() {
  const { theme, toggleTheme } = useTheme();
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    return localStorage.getItem('lacviet-lang') === 'vi' ? 'vi' : 'en';
  });
  const [nonLatinOnly, setNonLatinOnly] = useState(false);
  const [selectedId, setSelectedId] = useState('cham_akhar-vi');
  const [sampleIdx, setSampleIdx] = useState(0);
  const [copiedKey, setCopiedKey] = useState('');
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const moreRef = useRef(null);

  const t = LACVIET_I18N[lang] || LACVIET_I18N.en;

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('lacviet-lang', lang);
    } catch (_) {}
  }, [lang]);

  useEffect(() => {
    if (!moreOpen) return undefined;
    const onDocClick = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [moreOpen]);

  const visibleProjects = useMemo(() => resolveVisibleProjects(cmsData.projectNav), []);
  const maxInline = cmsData.projectNav?.config?.maxPinnedDesktop || 4;
  const inlineProjects = visibleProjects.slice(0, maxInline);
  const overflowProjects = visibleProjects.slice(maxInline);

  const filteredDropdown = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return visibleProjects;
    return visibleProjects.filter((p) =>
      `${p.title} ${p.subtitle || ''} ${p.venue || ''}`.toLowerCase().includes(q)
    );
  }, [visibleProjects, searchQuery]);

  const displayedSubsets = useMemo(
    () => (nonLatinOnly ? LACVIET_SUBSETS.filter((s) => s.nonLatin) : LACVIET_SUBSETS),
    [nonLatinOnly]
  );

  const activeSubset = useMemo(
    () => LACVIET_SUBSETS.find((s) => s.id === selectedId) || LACVIET_SUBSETS[0],
    [selectedId]
  );

  const activeSample = activeSubset.samples[sampleIdx % activeSubset.samples.length];

  const handleCopy = (key, text) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(''), 1600);
  };

  return (
    <>
      {/* Clean Project Navbar matching MorpheL */}
      <header className="lv-nav" role="banner">
        <nav className="lv-nav__inner" aria-label="Project navigation">
          <a className="lv-nav__home" href="../index.html">
            &larr; {cmsData.profile.short_name || 'Nhan Tran'}
          </a>

          <div className="lv-nav__projects">
            {inlineProjects.map((proj) => (
              <a
                key={proj.id}
                href={proj.href}
                className={`lv-nav__tab${proj.id === 'lacviet' ? ' is-active' : ''}`}
                aria-current={proj.id === 'lacviet' ? 'page' : undefined}
              >
                {proj.icon === 'vn-flag' && <VnFlag />}
                <span>{proj.title}</span>
              </a>
            ))}

            {overflowProjects.length > 0 && (
              <div className="lv-nav__more" ref={moreRef}>
                <button
                  type="button"
                  className="lv-nav__more-btn"
                  aria-expanded={moreOpen}
                  onClick={() => setMoreOpen((o) => !o)}
                >
                  More +{overflowProjects.length}
                </button>
                {moreOpen && (
                  <div className="lv-nav__dropdown" role="menu">
                    {visibleProjects.length > (cmsData.projectNav?.config?.searchThreshold || 5) && (
                      <input
                        type="search"
                        className="lv-nav__search"
                        placeholder="Filter projects..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    )}
                    {filteredDropdown.map((p) => (
                      <a
                        key={p.id}
                        href={p.href}
                        className={`lv-nav__drop-item${p.id === 'lacviet' ? ' is-active' : ''}`}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          {p.icon === 'vn-flag' && <VnFlag />}
                          {p.title}
                        </span>
                        <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                          {p.venue}
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="lv-nav__controls">
            <div className="lv-lang" role="group" aria-label="Switch language">
              <button
                type="button"
                className={lang === 'en' ? 'is-active' : ''}
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === 'vi' ? 'is-active' : ''}
                onClick={() => setLang('vi')}
                aria-pressed={lang === 'vi'}
              >
                VI
              </button>
            </div>

            <button
              type="button"
              className="lv-theme-btn"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label="Toggle light and dark theme"
            >
              {theme === 'dark' ? (
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </header>

      <main className="lv-wrap">
        {/* HERO */}
        <section className="lv-hero">
          <div className="lv-eyebrow">{t.eyebrow}</div>
          <h1 className="lv-title">{t.title}</h1>
          <p className="lv-lead">{t.lead}</p>

          <div className="lv-actions">
            <a
              className="lv-btn lv-btn--primary"
              href="https://huggingface.co/datasets/HeyDunaX/LacViet-MT"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.ctaHf}
            </a>
            <a className="lv-btn" href="#citation">
              {t.ctaCite}
            </a>
          </div>

          <figure className="lv-banner">
            <img
              src="../files/lacviet-mt-banner.png"
              alt="LacViet-MT official banner"
              width="1600"
              height="900"
            />
          </figure>

          <div className="lv-metrics">
            <div>
              <div className="lv-metric__val">102,263</div>
              <div className="lv-metric__label">{t.m1Label}</div>
              <div className="lv-metric__sub">{t.m1Sub}</div>
            </div>
            <div>
              <div className="lv-metric__val">7 · 8</div>
              <div className="lv-metric__label">{t.m2Label}</div>
              <div className="lv-metric__sub">{t.m2Sub}</div>
            </div>
            <div>
              <div className="lv-metric__val">0</div>
              <div className="lv-metric__label">{t.m3Label}</div>
              <div className="lv-metric__sub">{t.m3Sub}</div>
            </div>
            <div>
              <div className="lv-metric__val">+181,450</div>
              <div className="lv-metric__label">{t.m4Label}</div>
              <div className="lv-metric__sub">{t.m4Sub}</div>
            </div>
          </div>
        </section>

        {/* SECTION 1: MOTIVATION & TRANSPARENCY */}
        <section className="lv-sec" id="motivation">
          <div className="lv-sec__head">
            <h2 className="lv-sec__title">{t.sec1Title}</h2>
          </div>

          <div className="lv-two-col">
            <div className="lv-prose-block">
              <h3>{t.whyHeading}</h3>
              <p>{t.whyBody}</p>
            </div>
            <div className="lv-prose-block lv-prose-block--honest">
              <h3>{t.honestHeading}</h3>
              <p>{t.honestBody}</p>
            </div>
          </div>
        </section>

        {/* SECTION 2: SUBSETS & SAMPLE PREVIEW */}
        <section className="lv-sec" id="subsets">
          <div className="lv-sec__head">
            <h2 className="lv-sec__title">{t.sec2Title}</h2>
            <p className="lv-sec__note">{t.sec2Note}</p>
          </div>

          <div className="lv-filters" role="group" aria-label="Filter subsets">
            <button
              type="button"
              className={`lv-filter${!nonLatinOnly ? ' is-active' : ''}`}
              onClick={() => setNonLatinOnly(false)}
            >
              {t.filterAll}
            </button>
            <button
              type="button"
              className={`lv-filter${nonLatinOnly ? ' is-active' : ''}`}
              onClick={() => {
                setNonLatinOnly(true);
                if (!activeSubset.nonLatin) {
                  setSelectedId('cham_akhar-vi');
                  setSampleIdx(0);
                }
              }}
            >
              {t.filterNonLatin}
            </button>
          </div>

          <div className="lv-table-wrap">
            <table className="lv-table">
              <thead>
                <tr>
                  <th>{t.colSubset}</th>
                  <th>{t.colLang}</th>
                  <th className="is-num">{t.colSplits}</th>
                  <th className="is-num">{t.colTotal}</th>
                  <th>{t.colLicense}</th>
                </tr>
              </thead>
              <tbody>
                {displayedSubsets.map((s) => (
                  <tr
                    key={s.id}
                    className={`is-selectable${selectedId === s.id ? ' is-selected' : ''}`}
                    onClick={() => {
                      setSelectedId(s.id);
                      setSampleIdx(0);
                    }}
                  >
                    <td>
                      <code>{s.id}</code>
                    </td>
                    <td>
                      <strong>{s.name}</strong> · {s.script} ({s.familyLabel[lang]})
                    </td>
                    <td className="is-num">
                      {s.train.toLocaleString()} / {s.val.toLocaleString()} / {s.test.toLocaleString()}
                    </td>
                    <td className="is-num">
                      <strong>{s.total.toLocaleString()}</strong>
                    </td>
                    <td>
                      <code>{s.license}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="lv-sample" aria-live="polite">
            <div className="lv-sample__top">
              <span>
                {t.sampleHeading} · {activeSubset.name} ({activeSubset.script}, ISO {activeSubset.iso}) ·{' '}
                {activeSample.note}
              </span>
              {activeSubset.samples.length > 1 && (
                <button
                  type="button"
                  className="lv-sample__next"
                  onClick={() => setSampleIdx((i) => i + 1)}
                >
                  {t.nextSample}
                </button>
              )}
            </div>
            <div className={`lv-sample__src ${activeSubset.scriptClass}`}>{activeSample.src}</div>
            <p className="lv-sample__vi">
              <strong>Tiếng Việt (vi):</strong> “{activeSample.vi}”
            </p>
          </div>

          <p className="lv-footnote">{t.compositionNote}</p>
        </section>

        {/* SECTION 3: QUICK START & CITATION */}
        <section className="lv-sec" id="citation">
          <div className="lv-sec__head">
            <h2 className="lv-sec__title">{t.sec3Title}</h2>
          </div>

          <div className="lv-code-grid">
            <div className="lv-code-card">
              <div className="lv-code-card__head">
                <span>Python · Hugging Face datasets</span>
                <button
                  type="button"
                  className="lv-copy-btn"
                  onClick={() => handleCopy('py', PYTHON_SNIPPET)}
                >
                  {copiedKey === 'py' ? t.copied : t.copy}
                </button>
              </div>
              <pre className="lv-code-pre">
                <code>{PYTHON_SNIPPET}</code>
              </pre>
            </div>

            <div className="lv-code-card">
              <div className="lv-code-card__head">
                <span>BibTeX</span>
                <button
                  type="button"
                  className="lv-copy-btn"
                  onClick={() => handleCopy('bib', BIBTEX)}
                >
                  {copiedKey === 'bib' ? t.copied : t.copy}
                </button>
              </div>
              <pre className="lv-code-pre">
                <code>{BIBTEX}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* SECTION 4: ACKNOWLEDGEMENTS */}
        <section className="lv-sec" id="acknowledgements">
          <div className="lv-sec__head">
            <h2 className="lv-sec__title">{t.sec4Title}</h2>
          </div>

          <p className="lv-footnote" style={{ marginTop: 0, marginBottom: 16 }}>
            {t.sec4Intro}
          </p>

          <div className="lv-table-wrap">
            <table className="lv-table">
              <thead>
                <tr>
                  <th>{t.colCreator}</th>
                  <th>{t.colSubsets}</th>
                  <th>{t.colLicense}</th>
                  <th className="is-num">{t.colPairs}</th>
                </tr>
              </thead>
              <tbody>
                {OPEN_UPSTREAM_SOURCES.map((src) => (
                  <tr key={src.repo}>
                    <td>
                      <a href={src.url} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>
                        {src.creator}
                      </a>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{src.repo}</div>
                    </td>
                    <td>
                      <code>{src.subsets}</code>
                    </td>
                    <td>
                      <code>{src.license}</code>
                    </td>
                    <td className="is-num">{src.pairs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="lv-repro-note">
            <strong>{t.reproTitle}</strong>
            {REPRODUCIBLE_SOURCES.join(' · ')}.
          </div>
        </section>

        <footer className="lv-footer">
          <span>
            &copy; {cmsData.profile.footer_year || 2026} {cmsData.profile.name} · LacViet-MT
          </span>
          <a href="../index.html">&larr; {t.footerBack}</a>
        </footer>
      </main>
    </>
  );
}
