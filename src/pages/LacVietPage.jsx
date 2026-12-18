import React, { useEffect, useMemo, useRef, useState } from 'react';
import cmsData from '../generated/cmsData.json';
import { VnFlag } from '../components/VnFlag';
import {
  ACKNOWLEDGEMENTS,
  FAMILY_LABELS,
  HF_DISCUSS_URL,
  HF_URL,
  LACVIET_I18N,
  LACVIET_SAMPLES,
  LACVIET_STATS,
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
  // Always start in 'en' so SSR static HTML matches initial client hydration cleanly.
  const [lang, setLang] = useState('en');
  const hydratedRef = useRef(false);
  const [selectedId, setSelectedId] = useState('thai_yo-vi');
  const [sampleIdx, setSampleIdx] = useState(0);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const moreRef = useRef(null);

  const t = LACVIET_I18N[lang] || LACVIET_I18N.en;

  useEffect(() => {
    hydratedRef.current = true;
    document.documentElement.removeAttribute('data-theme');
    try {
      if (localStorage.getItem('lacviet-lang') === 'vi') {
        setLang('vi');
      }
    } catch (_) {}
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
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

  const families = useMemo(() => {
    const order = ['Austroasiatic', 'Austronesian', 'Kra-Dai', 'Hmong-Mien', 'Sino-Tibetan'];
    const groups = {};
    LACVIET_STATS.subsets.forEach((sub) => {
      (groups[sub.family] = groups[sub.family] || []).push(sub);
    });
    return order.filter((f) => groups[f]).map((f) => [f, groups[f]]);
  }, []);

  const activeSubset =
    LACVIET_STATS.subsets.find((sub) => sub.id === selectedId) || LACVIET_STATS.subsets[0];
  const samples = LACVIET_SAMPLES[activeSubset.id] || [];
  const activeSample = samples.length ? samples[sampleIdx % samples.length] : null;
  const fmt = (n) => n.toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US');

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
              <a className="lv-pill-btn" href={HF_URL} target="_blank" rel="noopener noreferrer">
                {t.ctaHf}
              </a>
              <a className="lv-pill-btn lv-pill-btn--outline" href="#call">
                {t.ctaHelp}
              </a>
            </div>
          </div>
        </section>

        <section className="lv-sec" style={{ paddingTop: 12 }}>
          <div className="lv-container--narrow">
            <h2 className="lv-sec__heading">{t.storyHeading}</h2>
            <div className="lv-prose">
              <p>{t.story1}</p>
              <p>{t.story2}</p>
            </div>
            <figure className="lv-quote">
              <blockquote>Mò xốm pang; nang xốm tão.</blockquote>
              <p className="lv-quote__vi">{t.quoteGloss}</p>
              <figcaption>{t.quoteNote}</figcaption>
            </figure>
            <div className="lv-prose">
              <p>{t.story3}</p>
            </div>
          </div>
        </section>

        <section className="lv-band" id="numbers">
          <h2 className="lv-band__title">{t.numbersHeading}</h2>
        </section>

        <section className="lv-sec">
          <div className="lv-container">
            <div className="lv-stats">
              <div className="lv-stat-box">
                <div className="lv-stat-box__val">{fmt(LACVIET_STATS.pairs)}</div>
                <div className="lv-stat-box__label">{t.sPairs}</div>
                <div className="lv-stat-box__sub">{t.sPairsSub(LACVIET_STATS)}</div>
              </div>
              <div className="lv-stat-box">
                <div className="lv-stat-box__val">{LACVIET_STATS.languages}</div>
                <div className="lv-stat-box__label">{t.sLangs}</div>
                <div className="lv-stat-box__sub">{t.sLangsSub}</div>
              </div>
              <div className="lv-stat-box">
                <div className="lv-stat-box__val">{LACVIET_STATS.families}</div>
                <div className="lv-stat-box__label">{t.sFamilies}</div>
                <div className="lv-stat-box__sub">{t.sFamiliesSub}</div>
              </div>
              <div className="lv-stat-box">
                <div className="lv-stat-box__val">{LACVIET_STATS.scripts}</div>
                <div className="lv-stat-box__label">{t.sScripts}</div>
                <div className="lv-stat-box__sub">{t.sScriptsSub}</div>
              </div>
            </div>

            <p className="lv-toolbar__hint" style={{ textAlign: 'center', margin: '28px 0 12px' }}>
              {t.langsHint}
            </p>
            <div className="lv-families">
              {families.map(([fam, subs]) => (
                <div className="lv-family" key={fam}>
                  <div className="lv-family__name">{(FAMILY_LABELS[fam] || { en: fam, vi: fam })[lang]}</div>
                  <div className="lv-chips">
                    {subs.map((sub) => (
                      <button
                        type="button"
                        key={sub.id}
                        className={`lv-chip${sub.id === activeSubset.id ? ' is-active' : ''}${
                          LACVIET_SAMPLES[sub.id] ? ' has-sample' : ''
                        }`}
                        aria-pressed={sub.id === activeSubset.id}
                        style={{ '--w': Math.max(0.15, Math.log10(sub.total) / Math.log10(LACVIET_STATS.maxSubset)) }}
                        onClick={() => {
                          setSelectedId(sub.id);
                          setSampleIdx(0);
                        }}
                      >
                        <span>{sub.name}</span>
                        <small>{fmt(sub.total)}</small>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="lv-sample" aria-live="polite">
              <div className="lv-sample__top">
                <span>
                  {activeSubset.name} · {fmt(activeSubset.total)} {t.pairsWord}
                  {activeSample ? ` · ${activeSample.note}` : ''}
                </span>
                {samples.length > 1 && (
                  <button
                    type="button"
                    className="lv-sample__next"
                    aria-label={t.nextSample}
                    onClick={() => setSampleIdx((i) => i + 1)}
                  >
                    {t.nextSample}
                  </button>
                )}
              </div>
              {activeSample ? (
                <>
                  <div className={`lv-sample__src ${activeSample.scriptClass || ''}`}>{activeSample.src}</div>
                  <p className="lv-sample__vi">
                    <strong>Tiếng Việt:</strong> “{activeSample.vi}”
                  </p>
                </>
              ) : (
                <p className="lv-sample__vi">{t.sampleEmpty}</p>
              )}
            </div>
          </div>
        </section>

        <section className="lv-sec" style={{ paddingTop: 0 }}>
          <div className="lv-container--narrow">
            <h2 className="lv-sec__heading">{t.claimsHeading}</h2>
            <div className="lv-claims">
              {t.claims.map(([head, body]) => (
                <div className="lv-claim" key={head}>
                  <strong>{head}</strong>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lv-band" id="call">
          <h2 className="lv-band__title">{t.callHeading}</h2>
        </section>

        <section className="lv-sec">
          <div className="lv-container--narrow">
            <div className="lv-call">
              <p>{t.call1}</p>
              <p>{t.call2}</p>
              <a className="lv-pill-btn" href={HF_DISCUSS_URL} target="_blank" rel="noopener noreferrer">
                {t.callBtn}
              </a>
            </div>
          </div>
        </section>

        <section className="lv-band" id="acknowledgements">
          <h2 className="lv-band__title">{t.ackHeading}</h2>
        </section>

        <section className="lv-sec">
          <div className="lv-container--narrow">
            <p className="lv-prose" style={{ marginBottom: 20 }}>
              {t.ackIntro}
            </p>
            <ul className="lv-acks">
              {ACKNOWLEDGEMENTS.map((a) => (
                <li key={a.url}>
                  <a href={a.url} target="_blank" rel="noopener noreferrer">
                    {a.who[lang]}
                  </a>{' '}
                  {a.what[lang]} <span className="lv-acks__lic">{a.license}</span>
                </li>
              ))}
            </ul>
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
