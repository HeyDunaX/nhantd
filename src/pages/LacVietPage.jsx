import React, { useEffect, useMemo, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import cmsData from '../generated/cmsData.json';
import {
  LACVIET_SUBSETS,
  MULTIWAY_UDHR,
  QUIZ_ROUNDS,
  OPEN_UPSTREAM_SOURCES,
  ECOSYSTEM_REPRO_SOURCES,
  CODE_SNIPPETS,
  BIBTEX,
  LACVIET_I18N,
} from '../data/lacvietData';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { DoodleIcon } from '../components/DoodleIcon';
import { PlaqueButton } from '../components/PlaqueButton';
import { CloudCta } from '../components/CloudCta';
import { VnFlag } from '../components/VnFlag';

gsap.registerPlugin(ScrollTrigger);

export function LacVietPage() {
  const { profile, projectNav } = cmsData;
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('lacviet-lang');
      return saved === 'vi' ? 'vi' : 'en';
    } catch (_) {
      return 'en';
    }
  });
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [familyFilter, setFamilyFilter] = useState('all');
  const [playgroundTab, setPlaygroundTab] = useState('explorer');
  const [explorerSubsetId, setExplorerSubsetId] = useState('cham_akhar-vi');
  const [explorerSampleIdx, setExplorerSampleIdx] = useState(0);
  const [multiwayIdx, setMultiwayIdx] = useState(0);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizChoice, setQuizChoice] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [snippetTab, setSnippetTab] = useState('multilingual');
  const [copiedId, setCopiedId] = useState('');

  const t = LACVIET_I18N[lang] || LACVIET_I18N.en;

  const handleLangChange = (nextLang) => {
    setLang(nextLang);
    document.documentElement.lang = nextLang;
    try {
      localStorage.setItem('lacviet-lang', nextLang);
    } catch (_) {}
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.lv-hero-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    });
    return () => ctx.revert();
  }, []);

  const filteredSubsets = useMemo(() => {
    if (familyFilter === 'all') return LACVIET_SUBSETS;
    if (familyFilter === 'non-latin') return LACVIET_SUBSETS.filter((s) => s.nonLatin);
    return LACVIET_SUBSETS.filter((s) => s.family === familyFilter);
  }, [familyFilter]);

  const featuredSubset = LACVIET_SUBSETS[carouselIdx];
  const explorerSubset = useMemo(
    () => LACVIET_SUBSETS.find((s) => s.id === explorerSubsetId) || LACVIET_SUBSETS[0],
    [explorerSubsetId]
  );
  const activeExplorerSample =
    explorerSubset.samples[explorerSampleIdx % explorerSubset.samples.length];
  const currentMultiway = MULTIWAY_UDHR[multiwayIdx] || MULTIWAY_UDHR[0];
  const currentQuiz = QUIZ_ROUNDS[quizIdx];

  const handleCopy = (id, text) => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(''), 1700);
    });
  };

  const handleQuizPick = (optId) => {
    if (quizChoice !== null) return;
    setQuizChoice(optId);
    if (optId === currentQuiz.answer) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleQuizNext = () => {
    if (quizIdx + 1 < QUIZ_ROUNDS.length) {
      setQuizIdx((i) => i + 1);
      setQuizChoice(null);
    } else {
      setQuizIdx(0);
      setQuizChoice(null);
      setQuizScore(0);
    }
  };

  const navLinks = [
    { key: 'story', label: lang === 'vi' ? 'Về Dự Án' : 'Story', href: '#story' },
    { key: 'dau-an', label: lang === 'vi' ? 'Dấu Ấn' : 'Catalog', href: '#dau-an' },
    { key: 'san-choi', label: lang === 'vi' ? 'Sân Chơi' : 'Playground', href: '#san-choi' },
    { key: 'acknowledgements', label: lang === 'vi' ? 'Tri Ân' : 'Credits', href: '#acknowledgements' },
  ];

  return (
    <>
      <SiteHeader
        mode="project"
        brandName={profile.short_name || profile.name}
        brandSub="← Portfolio"
        brandHref="../index.html"
        sealText={'LẠC\nVIỆT'}
        navLinks={navLinks}
        projectNav={projectNav}
        currentProjectId="lacviet"
        pinnedLacVietHref="./lacviet.html"
        lang={lang}
        onLangChange={handleLangChange}
      />

      <main className="lv-main">
        {/* ================================================================
            HERO BAND (Inspired by /ve-du-an/ .vh)
            ================================================================ */}
        <section className="lv-hero">
          <div className="lv-hero__blob lv-hero__blob--gold" aria-hidden="true" />
          <div className="lv-hero__blob lv-hero__blob--red" aria-hidden="true" />
          <div className="drum-ring lv-hero__drum" aria-hidden="true" />

          <div className="wrap">
            <div className="lv-hero__grid">
              <div className="lv-hero-reveal">
                <div className="eyebrow">
                  <VnFlag />
                  <span>{t.eyebrow}</span>
                </div>

                <h1 className="t-display lv-hero__title">
                  {t.heroLine1}
                  <span className="lv-hero__title-accent">{t.heroLine2}</span>
                </h1>

                <p className="lv-hero__lead">{t.heroLead}</p>

                <figure className="lv-quote">
                  <p>
                    {t.quoteBefore}
                    <em>{t.quoteHighlight}</em>
                    {t.quoteAfter}
                  </p>
                  <figcaption>{t.quoteAuthor}</figcaption>
                </figure>

                <div className="lv-hero__actions">
                  <PlaqueButton
                    href="https://huggingface.co/datasets/HeyDunaX/LacViet-MT"
                    external
                  >
                    {t.ctaHf}
                  </PlaqueButton>
                  <a className="lv-hero__text-link" href="#san-choi">
                    {t.ctaPlay}
                  </a>
                </div>
              </div>

              {/* Fanned 3-Card Hand-Drawn Stack */}
              <div className="lv-fan-stage lv-hero-reveal" aria-label="LacViet hand-drawn heritage artwork stack">
                <span className="lv-sticker lv-sticker--1 doodle--bob">
                  <DoodleIcon name="drum" size={50} />
                </span>
                <span className="lv-sticker lv-sticker--2 doodle--bob">
                  <DoodleIcon name="weave" size={48} />
                </span>
                <span className="lv-sticker lv-sticker--3 doodle--bob">
                  <DoodleIcon name="lotus" size={44} />
                </span>

                <div className="lv-fan-stack">
                  <a href="#story" className="lv-fan-card lv-fan-card--left">
                    <img
                      src="../files/lacviet-story-scroll.png"
                      alt="Hand-drawn Vietnamese highlands and Mekong heritage panorama"
                      width="310"
                      height="250"
                    />
                    <span className="lv-fan-card__meta">
                      <span>01 · Story</span>
                      <span>54 Groups</span>
                    </span>
                  </a>

                  <a href="#dau-an" className="lv-fan-card lv-fan-card--center">
                    <img
                      src="../files/lacviet-heritage-crest.png"
                      alt="Hand-drawn LacViet bronze drum, Chim Lac, and lotus crest"
                      width="310"
                      height="250"
                    />
                    <span className="lv-fan-card__meta">
                      <span>LacViet-MT</span>
                      <span>102,263 Pairs</span>
                    </span>
                  </a>

                  <a href="#san-choi" className="lv-fan-card lv-fan-card--right">
                    <img
                      src="../files/lacviet-playground-art.png"
                      alt="Hand-drawn calligraphy scroll showing Cham, Tai Viet, Khmer, and Latin scripts"
                      width="310"
                      height="250"
                    />
                    <span className="lv-fan-card__meta">
                      <span>03 · Sân Chơi</span>
                      <span>4 Scripts</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Official Hugging Face Banner */}
            <div className="lv-banner-wrap lv-hero-reveal">
              <img
                src="../files/lacviet-mt-banner.png"
                alt="LacViet-MT official Hugging Face heritage banner"
                width="1600"
                height="900"
              />
              <div className="lv-banner-bar">
                <span>{t.bannerCap}</span>
                <a
                  href="https://huggingface.co/datasets/HeyDunaX/LacViet-MT"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  huggingface.co/datasets/HeyDunaX/LacViet-MT ↗
                </a>
              </div>
            </div>

            {/* Architectural Metric Strip */}
            <div className="lv-metrics-strip">
              <div className="lv-metric">
                <div className="lv-metric__num">102,263</div>
                <div className="lv-metric__label">{t.m1Label}</div>
                <div className="lv-metric__sub">{t.m1Sub}</div>
              </div>
              <div className="lv-metric">
                <div className="lv-metric__num">7 · 8</div>
                <div className="lv-metric__label">{t.m2Label}</div>
                <div className="lv-metric__sub">{t.m2Sub}</div>
              </div>
              <div className="lv-metric">
                <div className="lv-metric__num">0</div>
                <div className="lv-metric__label">{t.m3Label}</div>
                <div className="lv-metric__sub">{t.m3Sub}</div>
              </div>
              <div className="lv-metric">
                <div className="lv-metric__num">+181,450</div>
                <div className="lv-metric__label">{t.m4Label}</div>
                <div className="lv-metric__sub">{t.m4Sub}</div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            CHAPTER I: VỀ DỰ ÁN — STORY & RADICAL TRANSPARENCY
            ================================================================ */}
        <section className="sec sec--alt" id="story">
          <div className="wrap">
            <div className="pf-sec-head">
              <div>
                <div className="eyebrow">{t.ch1Eyebrow}</div>
                <h2 className="t-display pf-sec-head__title">
                  {t.ch1Title1}
                  <span>{t.ch1Title2}</span>
                </h2>
              </div>
            </div>

            <div className="lv-story-box">
              <div className="lv-story-box__prose">
                <h3 className="lv-story-box__heading">{t.storyHeading}</h3>
                <p>{t.storyP1}</p>
                <p>{t.storyP2}</p>
                <p>
                  <strong>{t.storyP3}</strong>
                </p>
              </div>

              <ul className="lv-why-list">
                <li className="lv-why-row">
                  <DoodleIcon name="scroll" size={44} />
                  <p>
                    <b>{t.why1Title}</b>
                    {t.why1Text}
                  </p>
                </li>
                <li className="lv-why-row">
                  <DoodleIcon name="quill" size={44} />
                  <p>
                    <b>{t.why2Title}</b>
                    {t.why2Text}
                  </p>
                </li>
                <li className="lv-why-row">
                  <DoodleIcon name="shield" size={44} />
                  <p>
                    <b>{t.why3Title}</b>
                    {t.why3Text}
                  </p>
                </li>
                <li className="lv-why-row">
                  <DoodleIcon name="lotus" size={44} />
                  <p>
                    <b>{t.why4Title}</b>
                    {t.why4Text}
                  </p>
                </li>
              </ul>
            </div>

            {/* 54 Ethnic Groups Horizon + Hand-Drawn Landscape Scroll */}
            <div className="lv-horizon-card">
              <div className="lv-horizon-art">
                <img
                  src="../files/lacviet-story-scroll.png"
                  alt="Hand-drawn Vietnamese cultural regions scroll"
                  width="1200"
                  height="800"
                />
              </div>
              <div>
                <div className="eyebrow">{t.horizonKicker}</div>
                <h3 className="t-display" style={{ fontSize: 'var(--fs-h2)', margin: '10px 0 12px', lineHeight: 1.2 }}>
                  {t.horizonTitle}
                </h3>
                <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>{t.horizonText}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--fs-caption)', fontWeight: 700, color: 'var(--accent)' }}>
                  <span>7 / 54</span>
                  <span>+9 reproducible-only sources</span>
                </div>
                <div className="lv-progress-bar" role="progressbar" aria-valuenow={7} aria-valuemin={0} aria-valuemax={54}>
                  <div className="lv-progress-bar__fill" />
                </div>
              </div>
            </div>

            <div className="lv-families-row">
              <div className="lv-family-pill">
                <span className="lv-family-pill__tag">{t.famActive}</span>
                <h4 className="lv-family-pill__name">Austronesian</h4>
                <p className="lv-family-pill__langs">Chăm (Latin &amp; Akhar Thrah), Ê-đê</p>
                <div className="lv-family-pill__count">70,247 pairs</div>
              </div>
              <div className="lv-family-pill">
                <span className="lv-family-pill__tag">{t.famActive}</span>
                <h4 className="lv-family-pill__name">Kra-Dai</h4>
                <p className="lv-family-pill__langs">Tày (Latin), Thái Đen (Tai Viet)</p>
                <div className="lv-family-pill__count">18,338 pairs</div>
              </div>
              <div className="lv-family-pill">
                <span className="lv-family-pill__tag">{t.famActive}</span>
                <h4 className="lv-family-pill__name">Austroasiatic</h4>
                <p className="lv-family-pill__langs">Hrê (Latin), Khmer (Khmer script)</p>
                <div className="lv-family-pill__count">13,615 pairs</div>
              </div>
              <div className="lv-family-pill">
                <span className="lv-family-pill__tag">{t.famActive}</span>
                <h4 className="lv-family-pill__name">Hmong-Mien</h4>
                <p className="lv-family-pill__langs">H&rsquo;Mông (Chuanqiandian)</p>
                <div className="lv-family-pill__count">63 pairs</div>
              </div>
              <div className="lv-family-pill lv-family-pill--seeking">
                <span className="lv-family-pill__tag">{t.famSeeking}</span>
                <h4 className="lv-family-pill__name">Sino-Tibetan</h4>
                <p className="lv-family-pill__langs">{t.famSino}</p>
                <div className="lv-family-pill__count">0 open pairs yet</div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            CHAPTER II: DẤU ẤN DỮ LIỆU (Inspired by /dau-an/)
            ================================================================ */}
        <section className="sec" id="dau-an">
          <div className="wrap">
            <div className="dx-bar">
              <div className="dx-bar__counts">
                <span>
                  {t.ch2Bar1}
                  <sup>8</sup>
                </span>
                <span>
                  {t.ch2Bar2}
                  <sup>102,263</sup>
                </span>
                <span>
                  {t.ch2Bar3}
                  <sup>4</sup>
                </span>
              </div>
              <span>{t.ch2BarRight}</span>
            </div>

            <h2 className="t-display dx-title">{t.ch2Masthead}</h2>

            {/* Asymmetric 5:7 Featured Language Carousel */}
            <div className="ft-carousel">
              <div className="ft-carousel__left">
                <div>
                  <div className="ft-carousel__meta">
                    ({featuredSubset.index} · {featuredSubset.familyLabel[lang]} ·{' '}
                    {featuredSubset.total.toLocaleString()} PAIRS)
                  </div>
                  <h3 className="t-display ft-carousel__title">{featuredSubset.name}</h3>
                  <p className="ft-carousel__lead">{featuredSubset.summary[lang]}</p>
                  <p className="ft-carousel__note">
                    <b>ISO 639-3:</b> <code>{featuredSubset.iso}</code> · <b>Script:</b>{' '}
                    {featuredSubset.script} · <b>Region:</b> {featuredSubset.region[lang]} ·{' '}
                    <b>License:</b> <code>{featuredSubset.license}</code>
                  </p>
                </div>

                <div className="ft-carousel__disclaimer">
                  <b>{t.carouselDisclaimerLead}</b> {t.carouselDisclaimer}
                </div>
              </div>

              <div>
                <div className="ft-carousel__stage">
                  <div>
                    <div className="eyebrow">
                      {featuredSubset.id} · {featuredSubset.samples[0].note}
                    </div>
                    <div className={`ft-sample-script ${featuredSubset.scriptClass}`}>
                      {featuredSubset.samples[0].src}
                    </div>
                    <p className="ft-sample-vi">
                      <strong>VI:</strong> “{featuredSubset.samples[0].vi}”
                    </p>
                  </div>

                  <div>
                    <div className="sc-split-bar" aria-hidden="true">
                      <div
                        className="sc-split-train"
                        style={{ width: `${(featuredSubset.train / featuredSubset.total) * 100}%` }}
                      />
                      <div
                        className="sc-split-val"
                        style={{ width: `${(featuredSubset.val / featuredSubset.total) * 100}%` }}
                      />
                      <div
                        className="sc-split-test"
                        style={{ width: `${(featuredSubset.test / featuredSubset.total) * 100}%` }}
                      />
                    </div>
                    <div className="sc-split-legend">
                      <span>Train: {featuredSubset.train.toLocaleString()}</span>
                      <span>Val: {featuredSubset.val.toLocaleString()}</span>
                      <span>Test: {featuredSubset.test.toLocaleString()}</span>
                    </div>

                    <div className="ft-carousel__pager">
                      <span className="ft-carousel__counter">
                        <strong>{featuredSubset.index}</strong> — 08
                      </span>
                      <div className="ft-carousel__arrows">
                        <button
                          type="button"
                          className="arrow-btn"
                          aria-label="Previous language subset"
                          onClick={() =>
                            setCarouselIdx(
                              (i) => (i - 1 + LACVIET_SUBSETS.length) % LACVIET_SUBSETS.length
                            )
                          }
                        >
                          ←
                        </button>
                        <button
                          type="button"
                          className="arrow-btn"
                          aria-label="Next language subset"
                          onClick={() => setCarouselIdx((i) => (i + 1) % LACVIET_SUBSETS.length)}
                        >
                          →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3-Column Editorial Frameless Catalog Grid */}
            <div className="pf-sec-head">
              <div>
                <div className="eyebrow eyebrow--dot">{t.allSubsetsEyebrow}</div>
                <h3 className="t-display pf-sec-head__title">{t.allSubsetsTitle}</h3>
              </div>
              <p className="pf-sec-head__note">{t.allSubsetsNote}</p>
            </div>

            <div className="lv-filter-bar" role="group" aria-label="Filter subsets by family or script">
              {[
                { key: 'all', label: lang === 'vi' ? 'Tất cả (8)' : 'All Subsets (8)' },
                { key: 'austronesian', label: lang === 'vi' ? 'Nam Đảo (3)' : 'Austronesian (3)' },
                { key: 'kra-dai', label: lang === 'vi' ? 'Thái–Kađai (2)' : 'Kra-Dai (2)' },
                { key: 'austroasiatic', label: lang === 'vi' ? 'Nam Á (2)' : 'Austroasiatic (2)' },
                { key: 'hmong-mien', label: lang === 'vi' ? "H'Mông–Dao (1)" : 'Hmong-Mien (1)' },
                { key: 'non-latin', label: lang === 'vi' ? 'Chữ phi Latinh (3)' : 'Non-Latin Scripts (3)' },
              ].map((f) => (
                <button
                  key={f.key}
                  type="button"
                  className={`lv-filter-btn${familyFilter === f.key ? ' is-active' : ''}`}
                  data-filter={f.key}
                  onClick={() => setFamilyFilter(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <ul className="sc-grid">
              {filteredSubsets.map((s) => (
                <li key={s.id}>
                  <article className="sc-card" style={{ '--h': s.hueVar }}>
                    <div className="sc-card__plate">
                      <div className={s.scriptClass} style={{ fontWeight: 600, color: 'var(--text)' }}>
                        {s.samples[0].src}
                      </div>
                      <div
                        style={{
                          fontSize: '0.82rem',
                          color: 'var(--text-muted)',
                          borderTop: '1px dashed var(--border)',
                          paddingTop: 8,
                          marginTop: 10,
                        }}
                      >
                        VI: “{s.samples[0].vi}”
                      </div>
                    </div>

                    <div className="sc-card__cap">
                      <span>
                        <span className="sc-card__idx">({s.index} · </span>
                        <span style={{ color: 'var(--text-muted)' }}>{s.familyLabel[lang]})</span>
                      </span>
                      <span className="sc-card__count">
                        <span className="sc-card__sq" aria-hidden="true" />
                        {s.total.toLocaleString()}
                      </span>
                    </div>

                    <h4 className="sc-card__title">{s.name}</h4>
                    <p className="sc-card__summary">{s.summary[lang]}</p>

                    <div className="sc-split-bar" aria-hidden="true">
                      <div
                        className="sc-split-train"
                        style={{ width: `${(s.train / s.total) * 100}%` }}
                      />
                      <div
                        className="sc-split-val"
                        style={{ width: `${(s.val / s.total) * 100}%` }}
                      />
                      <div
                        className="sc-split-test"
                        style={{ width: `${(s.test / s.total) * 100}%` }}
                      />
                    </div>
                    <div className="sc-split-legend">
                      <span>{s.id}</span>
                      <span>{s.license}</span>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================================================================
            CHAPTER III: SÂN CHƠI NGÔN NGỮ (Inspired by /san-choi/)
            ================================================================ */}
        <section className="sec sec--alt scp-sec" id="san-choi">
          <span className="scp-sparkle" style={{ top: '12%', left: '7%', color: 'var(--hue-1)' }} aria-hidden="true">✦</span>
          <span className="scp-sparkle" style={{ top: '20%', right: '9%', color: 'var(--hue-2)', animationDelay: '0.9s' }} aria-hidden="true">✦</span>
          <span className="scp-sparkle" style={{ bottom: '16%', left: '11%', color: 'var(--hue-3)', animationDelay: '1.7s' }} aria-hidden="true">✦</span>
          <span className="scp-sparkle" style={{ bottom: '22%', right: '8%', color: 'var(--hue-4)', animationDelay: '2.3s' }} aria-hidden="true">✦</span>

          <div className="wrap">
            <div className="scp-head">
              <div className="eyebrow eyebrow--center">{t.ch3Eyebrow}</div>
              <h2 className="t-display scp-head__title">{t.ch3Title}</h2>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>{t.ch3Lead}</p>
            </div>

            <div className="scp-mode-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={playgroundTab === 'explorer'}
                className={`scp-mode-btn${playgroundTab === 'explorer' ? ' is-active' : ''}`}
                onClick={() => setPlaygroundTab('explorer')}
              >
                <span>{t.tabExplorer}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={playgroundTab === 'multiway'}
                className={`scp-mode-btn${playgroundTab === 'multiway' ? ' is-active' : ''}`}
                onClick={() => setPlaygroundTab('multiway')}
              >
                <span>{t.tabMultiway}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={playgroundTab === 'quiz'}
                className={`scp-mode-btn${playgroundTab === 'quiz' ? ' is-active' : ''}`}
                onClick={() => setPlaygroundTab('quiz')}
              >
                <span>{t.tabQuiz}</span>
                <span className="badge-new">{t.badgeNew}</span>
              </button>
            </div>

            <div className="scp-stage">
              {playgroundTab === 'explorer' && (
                <div className="scp-explorer-grid">
                  <div>
                    <div className="scp-art-frame" style={{ marginBottom: 16 }}>
                      <img
                        src="../files/lacviet-playground-art.png"
                        alt="Four writing systems of Vietnam calligraphy desk illustration"
                        width="1200"
                        height="800"
                      />
                      <span className="badge-new scp-art-badge">{t.badgeNew}</span>
                    </div>
                    <div className="lv-filter-bar" style={{ marginBottom: 0 }}>
                      {LACVIET_SUBSETS.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          data-explorer-lang={s.id}
                          className={`lv-filter-btn${explorerSubsetId === s.id ? ' is-active' : ''}`}
                          onClick={() => {
                            setExplorerSubsetId(s.id);
                            setExplorerSampleIdx(0);
                          }}
                        >
                          {s.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="scp-pair-card">
                      <div className="scp-pair-card__label">
                        {explorerSubset.name} · {explorerSubset.script} · ISO {explorerSubset.iso}
                      </div>
                      <div className={`ft-sample-script ${explorerSubset.scriptClass}`}>
                        {activeExplorerSample.src}
                      </div>
                      <p className="ft-sample-vi">
                        <strong>Tiếng Việt (vi):</strong> “{activeExplorerSample.vi}”
                      </p>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                      }}
                    >
                      <span style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>
                        {explorerSubset.region[lang]} · <code>{explorerSubset.license}</code>
                      </span>
                      {explorerSubset.samples.length > 1 && (
                        <button
                          type="button"
                          className="btn-ghost"
                          onClick={() => setExplorerSampleIdx((i) => i + 1)}
                        >
                          {lang === 'vi' ? 'Đổi mẫu câu khác ↻' : 'Next Sample Pair ↻'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {playgroundTab === 'multiway' && (
                <div>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      marginBottom: 18,
                    }}
                  >
                    <div>
                      <h3 className="t-display" style={{ margin: '0 0 4px', fontSize: 'var(--fs-h3)' }}>
                        multiway_eval (44 FLORES-style UDHR rows)
                      </h3>
                      <p style={{ margin: 0, fontSize: 'var(--fs-small)', color: 'var(--text-muted)' }}>
                        {lang === 'vi'
                          ? 'Cùng một điều khoản nhân quyền đặt song song trên 4 ngôn ngữ và 3 hệ chữ viết.'
                          : 'The exact same UDHR sentence aligned side-by-side across 4 languages & 3 scripts.'}
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {MULTIWAY_UDHR.map((row, idx) => (
                        <button
                          key={row.label}
                          type="button"
                          className={`lv-filter-btn${multiwayIdx === idx ? ' is-active' : ''}`}
                          onClick={() => setMultiwayIdx(idx)}
                        >
                          {row.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="scp-multiway-grid">
                    <div className="scp-multiway-cell">
                      <div className="scp-pair-card__label">Tiếng Việt (vi · Quốc ngữ)</div>
                      <div>{currentMultiway.vi}</div>
                    </div>
                    <div className="scp-multiway-cell">
                      <div className="scp-pair-card__label">Khmer (khm · Khmer script)</div>
                      <div className="script-khmer">{currentMultiway.khmer}</div>
                    </div>
                    <div className="scp-multiway-cell">
                      <div className="scp-pair-card__label">H&rsquo;Mông (hnj · Latin)</div>
                      <div>{currentMultiway.hmong}</div>
                    </div>
                    <div className="scp-multiway-cell">
                      <div className="scp-pair-card__label">Thái Đen (blt · Tai Viet script)</div>
                      <div className="script-taiviet">{currentMultiway.thai_den}</div>
                    </div>
                  </div>
                </div>
              )}

              {playgroundTab === 'quiz' && (
                <div style={{ maxWidth: 740, margin: '0 auto' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 'var(--fs-caption)',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'var(--text-muted)',
                      marginBottom: 10,
                    }}
                  >
                    <span>
                      Round 0{quizIdx + 1} / 0{QUIZ_ROUNDS.length}
                    </span>
                    <span style={{ color: 'var(--accent)' }}>
                      Score: {quizScore}/{QUIZ_ROUNDS.length}
                    </span>
                  </div>

                  <p style={{ margin: '0 0 12px', fontWeight: 600 }}>{t.quizPromptLabel}</p>

                  <div className="scp-pair-card">
                    <div className={`ft-sample-script ${currentQuiz.scriptClass}`}>
                      {currentQuiz.prompt}
                    </div>
                    {quizChoice !== null && (
                      <p className="ft-sample-vi">
                        <strong>VI:</strong> {currentQuiz.meaning}
                      </p>
                    )}
                  </div>

                  <div className="quiz-options">
                    {currentQuiz.options.map((opt) => {
                      const isCorrect = quizChoice !== null && opt.id === currentQuiz.answer;
                      const isWrong =
                        quizChoice === opt.id && opt.id !== currentQuiz.answer;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={quizChoice !== null}
                          className={`quiz-opt${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                          onClick={() => handleQuizPick(opt.id)}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  {quizChoice !== null && (
                    <div className="quiz-feedback">
                      <p style={{ margin: '0 0 12px' }}>{currentQuiz.fact[lang]}</p>
                      <PlaqueButton onClick={handleQuizNext}>
                        {quizIdx + 1 < QUIZ_ROUNDS.length ? t.quizNext : t.quizRestart}
                      </PlaqueButton>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ================================================================
            CHAPTER IV: ACKNOWLEDGEMENTS, LICENSING & QUICK START
            ================================================================ */}
        <section className="sec" id="acknowledgements">
          <div className="wrap">
            <div className="pf-sec-head">
              <div>
                <div className="eyebrow">{t.ch4Eyebrow}</div>
                <h2 className="t-display pf-sec-head__title">
                  {t.ch4Title1}
                  <span>{t.ch4Title2}</span>
                </h2>
              </div>
              <p className="pf-sec-head__note">{t.ch4Lead}</p>
            </div>

            <div className="ack-tiers">
              <div className="ack-tier">
                <div className="eyebrow">open_commercial</div>
                <div className="ack-tier__num">69,051 pairs</div>
                <p style={{ margin: 0, fontSize: 'var(--fs-small)', color: 'var(--text-muted)' }}>
                  CC-BY-4.0, CC-BY-SA-4.0/3.0, CC-BY-2.0-FR &amp; Unicode UDHR Public.
                </p>
              </div>
              <div className="ack-tier">
                <div className="eyebrow">open_noncommercial</div>
                <div className="ack-tier__num">33,212 pairs</div>
                <p style={{ margin: 0, fontSize: 'var(--fs-small)', color: 'var(--text-muted)' }}>
                  CC-BY-NC-4.0 corpora for Tày (native Tày teachers) and Ê-đê (NIRVLab).
                </p>
              </div>
              <div className="ack-tier">
                <div className="eyebrow">reproducible_only</div>
                <div className="ack-tier__num">+181,450 pairs</div>
                <p style={{ margin: 0, fontSize: 'var(--fs-small)', color: 'var(--text-muted)' }}>
                  9 restricted sources tracked exclusively via SHA-256 verification scripts.
                </p>
              </div>
            </div>

            {/* Open Packaged Attribution Table */}
            <div className="ack-table-wrap">
              <table className="ack-table">
                <thead>
                  <tr>
                    <th>Upstream Creator &amp; Contribution</th>
                    <th>Subset(s)</th>
                    <th>License</th>
                    <th className="ack-table__num">Pairs</th>
                  </tr>
                </thead>
                <tbody>
                  {OPEN_UPSTREAM_SOURCES.map((src) => (
                    <tr key={src.repo}>
                      <td>
                        <a href={src.url} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 700 }}>
                          {src.creator}
                        </a>{' '}
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>({src.repo})</span>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>
                          {src.thanks[lang]}
                        </div>
                      </td>
                      <td>
                        <code>{src.subsets}</code>
                      </td>
                      <td>
                        <code>{src.license}</code>
                      </td>
                      <td className="ack-table__num">{src.pairs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Reproducible-Only & Ecosystem Gratitude */}
            <div style={{ marginBottom: 'var(--sp-6)' }}>
              <h3 className="t-display" style={{ fontSize: 'var(--fs-h3)', margin: '0 0 6px' }}>
                {t.reproHeading}
              </h3>
              <p style={{ margin: '0 0 18px', fontSize: 'var(--fs-small)', color: 'var(--text-muted)', maxWidth: '76ch' }}>
                {t.reproSub}
              </p>
              <div className="ack-repro-grid">
                {ECOSYSTEM_REPRO_SOURCES.map((item) => (
                  <div key={item.name} className="ack-repro-card">
                    <strong>{item.name}</strong>
                    <span style={{ fontFamily: 'var(--font-mono)', marginBottom: 4 }}>{item.repo}</span>
                    <span>{item.detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Start Python & BibTeX */}
            <div className="code-grid">
              <div className="code-card">
                <div className="code-card__head">
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {[
                      { k: 'multilingual', label: 'Multilingual' },
                      { k: 'commercial', label: 'Commercial-Only' },
                      { k: 'bilingual', label: 'Bilingual & Multi-Way' },
                    ].map((tb) => (
                      <button
                        key={tb.k}
                        type="button"
                        className={`code-tab${snippetTab === tb.k ? ' is-active' : ''}`}
                        onClick={() => setSnippetTab(tb.k)}
                      >
                        {tb.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="code-copy"
                    onClick={() => handleCopy('python', CODE_SNIPPETS[snippetTab])}
                  >
                    {copiedId === 'python' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <pre className="code-pre">
                  <code>{CODE_SNIPPETS[snippetTab]}</code>
                </pre>
              </div>

              <div className="code-card">
                <div className="code-card__head">
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#f0ca7a' }}>
                    BibTeX Citation
                  </span>
                  <button
                    type="button"
                    className="code-copy"
                    onClick={() => handleCopy('bibtex', BIBTEX)}
                  >
                    {copiedId === 'bibtex' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <pre className="code-pre">
                  <code>{BIBTEX}</code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            CLOUD-FRAMED COMMUNITY CTA
            ================================================================ */}
        <CloudCta
          eyebrow={t.ctaEyebrow}
          title={t.ctaTitle}
          subtitle={t.ctaSub}
          primaryLabel={t.ctaPrimary}
          primaryHref="https://huggingface.co/datasets/HeyDunaX/LacViet-MT/discussions"
          primaryExternal
          secondaryLabel={t.ctaSecondary}
          secondaryHref="mailto:nhantd.rs@gmail.com?subject=LacViet-MT%20Community%20Contribution"
        />
      </main>

      <SiteFooter
        sealText={'LẠC\nVIỆT'}
        title="LacViet-MT · Lạc Việt"
        tagline="Open community parallel corpus preserving Vietnam’s ethnic minority languages for future generations."
        exploreLinks={[
          { label: 'Story · Về Dự Án', href: '#story' },
          { label: 'Catalog · Dấu Ấn', href: '#dau-an' },
          { label: 'Playground · Sân Chơi', href: '#san-choi' },
          { label: 'Acknowledgements · Tri Ân', href: '#acknowledgements' },
        ]}
        connectLinks={[
          { label: 'Hugging Face Dataset', href: 'https://huggingface.co/datasets/HeyDunaX/LacViet-MT', external: true },
          { label: 'Community Review', href: 'https://huggingface.co/datasets/HeyDunaX/LacViet-MT/discussions', external: true },
          { label: 'Nhan Duy Tran Profile', href: '../index.html' },
          { label: 'All Publications', href: '../index.html#publications' },
        ]}
        socialLinks={profile.social_links || []}
        ctaLabel="Explore on Hugging Face"
        ctaHref="https://huggingface.co/datasets/HeyDunaX/LacViet-MT"
        ctaExternal
        copyright={`© ${profile.footer_year || 2026} ${profile.name} · LacViet-MT.`}
        colophonRight="With gratitude to every native teacher & open dataset creator."
      />
    </>
  );
}
