import React, { useEffect, useMemo, useRef, useState } from 'react';
import cmsData from '../generated/cmsData.json';
import { VnFlag } from '../components/VnFlag';
import {
  LACVIET_I18N,
  LACVIET_SUBSETS,
  OPEN_UPSTREAM_SOURCES,
  REPRODUCIBLE_SOURCES,
} from '../data/lacvietData';

function resolveVisibleProjects(projectNav) {
  const list = (projectNav?.projects || []).filter((p) => !p.hidden);
  const autoHide = projectNav?.config?.autoHideLowerTiersWhenAStarExists !== false;
  const hasAStar = list.some((p) => p.tier === 'a_star' || p.tier === 'a-star');
  const filtered =
    autoHide && hasAStar
      ? list.filter((p) => p.pinnedAlways || p.tier === 'a_star' || p.tier === 'a-star' || p.tier === 'community')
      : list;

  return [...filtered].sort((a, b) => {
    const pinDiff = (b.pinnedAlways ? 1 : 0) - (a.pinnedAlways ? 1 : 0);
    if (pinDiff !== 0) return pinDiff;
    return (b.year || 0) - (a.year || 0);
  });
}

export function LacVietPage() {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    return localStorage.getItem('lacviet-lang') === 'vi' ? 'vi' : 'en';
  });
  const [nonLatinOnly, setNonLatinOnly] = useState(false);
  const [selectedId, setSelectedId] = useState('cham_akhar-vi');
  const [sampleIdx, setSampleIdx] = useState(0);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const moreRef = useRef(null);

  const t = LACVIET_I18N[lang] || LACVIET_I18N.en;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.removeAttribute('data-theme');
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

  return (
    <>
      {/* Clean White Sticky Navbar (matching MC2 & MorpheL) */}
      <header className="lv-nav" role="banner">
        <nav className="lv-nav__inner" aria-label="Project navigation">
          <a className="lv-nav__home" href="../index.html" aria-label="Back to profile">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 10.8 12 3l9 7.8v9.2a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.2Zm2 1v7.2h2.5v-6h9v6H19v-7.2l-7-6.07L5 11.8Z" />
            </svg>
            <span>{cmsData.profile.short_name || 'Nhan Tran'}</span>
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
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {p.venue}
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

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
        </nav>
      </header>

      <main>
        {/* CENTERED HERO (MC2 Style) */}
        <section className="lv-hero">
          <div className="lv-container">
            <h1 className="lv-title">
              <VnFlag />
              <span>{t.title}</span>
            </h1>
            <h2 className="lv-subtitle">{t.subtitle}</h2>
            <div className="lv-authors">
              <a href="../index.html">{cmsData.profile.name}</a>
            </div>
            <div className="lv-affiliation">{cmsData.profile.contact_institution}</div>
            <div className="lv-actions">
              <a
                className="lv-pill-btn"
                href="https://huggingface.co/datasets/HeyDunaX/LacViet-MT"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.ctaHf}
              </a>
              <a className="lv-pill-btn lv-pill-btn--outline" href="#subsets">
                {t.ctaBrowse}
              </a>
            </div>
          </div>
        </section>

        {/* INTRODUCTION (MC2 Centered Justified Prose + Crisp Bullets) */}
        <section className="lv-sec" style={{ paddingTop: 12 }}>
          <div className="lv-container--narrow">
            <h2 className="lv-sec__heading">{t.introHeading}</h2>
            <div className="lv-prose">
              <p>{t.lead}</p>
              <ul>
                <li>
                  <b>{t.b1Title}:</b> {t.b1Body}
                </li>
                <li>
                  <b>{t.b2Title}:</b> {t.b2Body}
                </li>
                <li>
                  <b>{t.b3Title}:</b> {t.b3Body}
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* FULL-WIDTH LIGHT GRAY DIVIDER BAND: CORPUS OVERVIEW */}
        <section className="lv-band" id="subsets">
          <h2 className="lv-band__title">{t.bandOverview}</h2>
        </section>

        <section className="lv-sec">
          <div className="lv-container">
            <div className="lv-stats">
              <div className="lv-stat-box">
                <div className="lv-stat-box__val">102,263</div>
                <div className="lv-stat-box__label">{t.m1Label}</div>
                <div className="lv-stat-box__sub">{t.m1Sub}</div>
              </div>
              <div className="lv-stat-box">
                <div className="lv-stat-box__val">7 · 8</div>
                <div className="lv-stat-box__label">{t.m2Label}</div>
                <div className="lv-stat-box__sub">{t.m2Sub}</div>
              </div>
              <div className="lv-stat-box">
                <div className="lv-stat-box__val">0</div>
                <div className="lv-stat-box__label">{t.m3Label}</div>
                <div className="lv-stat-box__sub">{t.m3Sub}</div>
              </div>
              <div className="lv-stat-box">
                <div className="lv-stat-box__val">4</div>
                <div className="lv-stat-box__label">{t.m4Label}</div>
                <div className="lv-stat-box__sub">{t.m4Sub}</div>
              </div>
            </div>

            <div className="lv-toolbar">
              <p className="lv-toolbar__hint">{t.sec2Note}</p>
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
            </div>

            <div className="lv-box">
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
          </div>
        </section>

        {/* FULL-WIDTH LIGHT GRAY DIVIDER BAND: ACKNOWLEDGEMENTS */}
        <section className="lv-band" id="acknowledgements">
          <h2 className="lv-band__title">{t.bandAck}</h2>
        </section>

        <section className="lv-sec">
          <div className="lv-container">
            <p className="lv-prose" style={{ marginBottom: 20 }}>
              {t.sec4Intro}
            </p>

            <div className="lv-box">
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
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{src.repo}</div>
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

            <div className="lv-repro-box">
              <strong>{t.reproTitle}</strong>
              {REPRODUCIBLE_SOURCES.join(' · ')}.
            </div>
          </div>
        </section>
      </main>

      <footer className="lv-footer">
        <div className="lv-footer__inner">
          <span>
            &copy; {cmsData.profile.footer_year || 2026} {cmsData.profile.name} · LacViet-MT
          </span>
          <a href="../index.html">&larr; {t.footerBack}</a>
        </div>
      </footer>
    </>
  );
}
