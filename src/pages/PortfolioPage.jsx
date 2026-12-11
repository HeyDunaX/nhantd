import React, { useEffect, useMemo, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import cmsData from '../generated/cmsData.json';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { DoodleIcon } from '../components/DoodleIcon';
import { PlaqueButton } from '../components/PlaqueButton';
import { CloudCta } from '../components/CloudCta';
import { VnFlag } from '../components/VnFlag';

gsap.registerPlugin(ScrollTrigger);

function renderAuthors(authors, myNames) {
  const list = Array.isArray(authors) ? authors.filter(Boolean) : [];
  const mySet = new Set((myNames || []).map((n) => String(n).trim().toLowerCase()));
  return list.map((author, idx) => {
    const clean = String(author).trim();
    const base = clean.replace(/\*+$/g, '').trim().toLowerCase();
    const isMe = mySet.has(base);
    const sep =
      idx === 0 ? '' : idx === list.length - 1 ? ' and ' : ', ';
    return (
      <React.Fragment key={`${clean}-${idx}`}>
        {sep}
        {isMe ? <span className="pf-author-me">{clean}</span> : clean}
      </React.Fragment>
    );
  });
}

function formatLanguages(languages) {
  const list = Array.isArray(languages) ? languages.filter(Boolean) : [];
  return list.map((lang, idx) => {
    const sep = idx === 0 ? '' : idx === list.length - 1 ? ' and ' : ', ';
    return (
      <React.Fragment key={lang}>
        {sep}
        <b>{lang}</b>
      </React.Fragment>
    );
  });
}

const INTEREST_DOODLES = ['weave', 'quill', 'drum'];
const INTEREST_HUES = ['var(--hue-1)', 'var(--hue-2)', 'var(--hue-3)'];

export function PortfolioPage() {
  const { profile, settings, papers, news } = cmsData;
  const [activeSection, setActiveSection] = useState('overview');

  // Group publications by year descending (preserving exact CMS ordering)
  const papersByYear = useMemo(() => {
    const map = new Map();
    for (const p of papers || []) {
      const yr = p.year || 'Other';
      if (!map.has(yr)) map.set(yr, []);
      map.get(yr).push(p);
    }
    return Array.from(map.entries());
  }, [papers]);

  // Open-source artifacts (featured initiative + published papers with artifact_description)
  const artifacts = useMemo(() => {
    const list = [];
    const fi = profile.featured_initiative;
    if (fi && fi.enabled && fi.artifact_description) {
      list.push({
        key: 'featured-init',
        title: fi.nav_label || 'LacViet',
        description: fi.artifact_description,
        links: [
          fi.page_url ? { label: 'project page', href: fi.page_url, external: false } : null,
          fi.secondary_url
            ? { label: fi.secondary_label || 'dataset', href: fi.secondary_url, external: true }
            : null,
        ].filter(Boolean),
      });
    }
    for (const p of papers || []) {
      if (p.artifact_description && String(p.artifact_description).trim()) {
        list.push({
          key: p.slug,
          title: p.short_title || p.title,
          description: p.artifact_description,
          links: [
            p.code_url ? { label: 'GitHub', href: p.code_url, external: true } : null,
            p.project_page?.enabled
              ? { label: 'project website', href: `./proj/${p.slug}.html`, external: false }
              : null,
          ].filter(Boolean),
        });
      }
    }
    return list;
  }, [profile, papers]);

  useEffect(() => {
    // Support hash navigation (#publications, #activities, #miscellaneous)
    const scrollToHash = () => {
      const id = window.location.hash.replace(/^#/, '');
      if (id) {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);

    // Track active section smoothly while scrolling
    const sectionIds = ['overview', 'publications', 'activities', 'miscellaneous'];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    // Subtle GSAP entrance (respects reduced motion)
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ctx;
    if (!reduced) {
      ctx = gsap.context(() => {
        gsap.from('.pf-hero-reveal', {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });
    }

    return () => {
      window.removeEventListener('hashchange', scrollToHash);
      io.disconnect();
      if (ctx) ctx.revert();
    };
  }, []);

  const navLinks = [
    { key: 'overview', label: 'Overview', href: '#overview' },
    { key: 'publications', label: 'Publications', href: '#publications' },
    { key: 'activities', label: 'Activities', href: '#activities' },
    { key: 'miscellaneous', label: 'Misc', href: '#miscellaneous' },
  ];

  const fi = profile.featured_initiative;

  return (
    <>
      <SiteHeader
        mode="portfolio"
        brandName={profile.name}
        brandSub="Research Portfolio"
        brandHref="./index.html"
        sealText="NT"
        navLinks={navLinks}
        activeKey={activeSection}
        pinnedLacVietHref={fi?.page_url || './proj/lacviet.html'}
        showPinnedLacViet={Boolean(!fi || fi.enabled)}
      />

      <main className="pf-main">
        {/* ================================================================
            HERO BAND
            ================================================================ */}
        <section className="pf-hero" id="overview">
          <div className="pf-hero__blob pf-hero__blob--a" aria-hidden="true" />
          <div className="pf-hero__blob pf-hero__blob--b" aria-hidden="true" />
          <div className="drum-ring pf-hero__drum" aria-hidden="true" />

          <div className="wrap">
            <div className="pf-hero__grid">
              <div className="pf-portrait-card pf-hero-reveal">
                <img
                  src={profile.portrait}
                  alt={profile.short_name || profile.name}
                  width="210"
                  height="262"
                />
                <div className="pf-portrait-card__cap">
                  <span>PTIT · VN</span>
                  <VnFlag />
                </div>
              </div>

              <div className="pf-hero-reveal">
                <div className="eyebrow">NLP · Low-Resource &amp; Ethnic Languages</div>
                <h1 className="t-display pf-hero__name">{profile.name}</h1>
                <p className="pf-hero__role">
                  {profile.role_prefix}{' '}
                  <a href={profile.role_org_url} target="_blank" rel="noopener noreferrer">
                    {profile.role_org_name}
                  </a>
                </p>

                <div className="pf-hero__bio">
                  <p>
                    {profile.bio_intro_before_link}{' '}
                    <a href={profile.institution_url} target="_blank" rel="noopener noreferrer">
                      {profile.institution_name}
                    </a>
                    .
                  </p>
                  <p>{profile.bio_second_paragraph}</p>
                </div>

                <div className="pf-hero__links">
                  {(profile.social_links || []).map((s) => (
                    <a
                      key={s.label}
                      className="pf-social-pill"
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            FEATURED LACVIET SPOTLIGHT + RESEARCH INTERESTS
            ================================================================ */}
        <section className="sec">
          <div className="wrap">
            {fi && fi.enabled && (
              <div className="pf-spotlight" style={{ marginBottom: 'var(--sp-7)' }}>
                <div className="pf-spotlight__crest">
                  <img
                    src="./files/lacviet-heritage-crest.png"
                    alt="LacViet Vietnamese heritage seal crest"
                    width="120"
                    height="120"
                  />
                </div>
                <div>
                  <div className="pf-spotlight__kicker">
                    <VnFlag />
                    <span>{fi.kicker}</span>
                  </div>
                  <h2 className="pf-spotlight__title">{fi.title}</h2>
                  <p className="pf-spotlight__desc">{fi.description}</p>
                </div>
                <div className="pf-spotlight__actions">
                  <PlaqueButton href={fi.page_url || './proj/lacviet.html'}>
                    {fi.cta_label || 'Explore Story →'}
                  </PlaqueButton>
                  {fi.secondary_url && (
                    <a
                      className="btn-ghost"
                      href={fi.secondary_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {fi.secondary_label || 'Hugging Face'}
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="pf-sec-head">
              <div>
                <div className="eyebrow">Focus Areas</div>
                <h2 className="t-display pf-sec-head__title">
                  Research <span>Interests</span>
                </h2>
              </div>
              <p className="pf-sec-head__note">
                Bridging linguistic structure and inclusive NLP for under-resourced communities.
              </p>
            </div>

            <div className="pf-interests-grid">
              {(profile.research_interests || []).map((item, idx) => (
                <article key={item.title} className="pf-interest-item">
                  <div
                    className="pf-interest-item__idx"
                    style={{ color: INTEREST_HUES[idx % INTEREST_HUES.length] }}
                  >
                    <DoodleIcon name={INTEREST_DOODLES[idx % INTEREST_DOODLES.length]} size={38} />
                    <span>(0{idx + 1} · RESEARCH)</span>
                  </div>
                  <h3 className="pf-interest-item__title">{item.title}</h3>
                  <p className="pf-interest-item__desc">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            NEWS LEDGER & CONTACT (--bg-alt BAND)
            ================================================================ */}
        <section className="sec sec--alt" id="news">
          <div className="wrap">
            <div className="pf-news-split">
              <div>
                <div className="pf-sec-head">
                  <div>
                    <div className="eyebrow">Timeline</div>
                    <h2 className="t-display pf-sec-head__title">
                      Recent <span>News</span>
                    </h2>
                  </div>
                </div>
                <ul className="pf-ledger">
                  {(news || []).map((item) => (
                    <li key={item.id} className="pf-ledger__row">
                      <span className="pf-ledger__date">[{item.date}]</span>
                      <span
                        className="pf-ledger__text"
                        dangerouslySetInnerHTML={{ __html: item.html }}
                      />
                    </li>
                  ))}
                </ul>
              </div>

              <aside>
                <div className="pf-sec-head">
                  <div>
                    <div className="eyebrow">Reach Out</div>
                    <h2 className="t-display pf-sec-head__title">Contact</h2>
                  </div>
                </div>
                <div className="pf-contact-box">
                  <p className="pf-contact-box__inst">{profile.contact_institution}</p>
                  <div className="pf-email-list">
                    {(profile.contact_emails || []).map((email) => (
                      <a key={email} className="pf-email-chip" href={`mailto:${email}`}>
                        {email}
                      </a>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ================================================================
            PUBLICATIONS LEDGER
            ================================================================ */}
        <section className="sec" id="publications">
          <div className="wrap">
            <div className="pf-sec-head">
              <div>
                <div className="eyebrow eyebrow--dot">Selected Works</div>
                <h2 className="t-display pf-sec-head__title">
                  Research <span>Publications</span>
                </h2>
              </div>
              <p className="pf-sec-head__note">
                {settings.equal_contribution_note || '* denotes equal contribution.'}
              </p>
            </div>

            {papersByYear.map(([year, list]) => (
              <div key={year} className="pf-pub-year-group">
                {list.map((p, idx) => (
                  <article key={p.slug} className="pf-pub-row">
                    <div className="pf-pub-year">{idx === 0 ? year : ''}</div>
                    <div>
                      <h3 className="pf-pub-title">{p.title}</h3>
                      <div className="pf-pub-venue">{p.venue_details || p.venue}</div>
                      <p className="pf-pub-authors">
                        {renderAuthors(p.authors, settings.my_author_names)}
                      </p>
                      <div className="pf-pub-links">
                        {p.project_page?.enabled && (
                          <a className="pf-link-tag" href={`./proj/${p.slug}.html`}>
                            website
                          </a>
                        )}
                        {p.paper_url && (
                          <a
                            className="pf-link-tag"
                            href={p.paper_url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            paper
                          </a>
                        )}
                        {p.code_url && (
                          <a
                            className="pf-link-tag"
                            href={p.code_url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            code
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
            ACTIVITIES: OPEN-SOURCE ARTIFACTS & HONORS/AWARDS (--bg-alt)
            ================================================================ */}
        <section className="sec sec--alt" id="activities">
          <div className="wrap">
            <div className="pf-two-col">
              <div>
                <div className="pf-sec-head">
                  <div>
                    <div className="eyebrow">Open Science</div>
                    <h2 className="t-display pf-sec-head__title">
                      Open-Source <span>Artifacts</span>
                    </h2>
                  </div>
                </div>
                <ul className="pf-clean-list">
                  {artifacts.map((art) => (
                    <li key={art.key}>
                      <b>{art.title}:</b> {art.description}
                      {art.links.length > 0 && (
                        <div className="pf-pub-links" style={{ marginTop: 8 }}>
                          {art.links.map((lk) => (
                            <a
                              key={lk.label}
                              className="pf-link-tag"
                              href={lk.href}
                              target={lk.external ? '_blank' : undefined}
                              rel={lk.external ? 'noopener noreferrer' : undefined}
                            >
                              {lk.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="pf-sec-head">
                  <div>
                    <div className="eyebrow">Recognition</div>
                    <h2 className="t-display pf-sec-head__title">
                      Honors &amp; <span>Awards</span>
                    </h2>
                  </div>
                </div>
                <ul className="pf-clean-list">
                  {(profile.awards || []).map((aw) => (
                    <li key={`${aw.title}-${aw.detail}`}>
                      <b>{aw.title}</b>, {aw.detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            MISCELLANEOUS
            ================================================================ */}
        <section className="sec" id="miscellaneous">
          <div className="wrap">
            <div className="pf-sec-head">
              <div>
                <div className="eyebrow">Beyond the Lab</div>
                <h2 className="t-display pf-sec-head__title">Miscellaneous</h2>
              </div>
            </div>

            <div className="pf-misc-grid">
              <div className="pf-misc-card">
                <h3>Languages</h3>
                <p style={{ margin: 0 }}>{formatLanguages(profile.languages)}</p>
              </div>

              <div className="pf-misc-card">
                <h3>Beyond Research</h3>
                <ul className="pf-clean-list">
                  {(profile.beyond_research || []).map((item) => (
                    <li key={item.title}>
                      <b>{item.title}:</b> {item.description}{' '}
                      {item.link_url && item.link_label && (
                        <a href={item.link_url} target="_blank" rel="noopener noreferrer">
                          {item.link_label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pf-misc-card">
                <h3>Exploring Next</h3>
                <ul className="pf-clean-list">
                  {(profile.exploring_next || []).map((item) => (
                    <li key={item.title}>
                      <b>{item.title}:</b> {item.description}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            CLOUD-FRAMED COMMUNITY CTA
            ================================================================ */}
        <CloudCta
          eyebrow="Open Language Heritage"
          title="Discover LacViet-MT & Vietnam’s Living Ethnic Scripts"
          subtitle="Explore 102,263 open parallel pairs across 7 Vietnamese ethnic languages, try the interactive Sân Chơi script explorer, or help review translations as a native speaker."
          primaryLabel="Explore LacViet-MT →"
          primaryHref="./proj/lacviet.html"
          secondaryLabel="View on Hugging Face"
          secondaryHref="https://huggingface.co/datasets/HeyDunaX/LacViet-MT"
        />
      </main>

      <SiteFooter
        sealText="NT"
        title={profile.name}
        tagline={profile.bio_second_paragraph}
        exploreLinks={[
          { label: 'Overview', href: '#overview' },
          { label: 'Publications', href: '#publications' },
          { label: 'Activities', href: '#activities' },
          { label: 'LacViet-MT Showcase', href: './proj/lacviet.html' },
          { label: 'MorpheL Project', href: './proj/morphel.html' },
        ]}
        connectLinks={(profile.contact_emails || []).map((e) => ({
          label: e,
          href: `mailto:${e}`,
        }))}
        socialLinks={profile.social_links || []}
        ctaLabel="Explore LacViet-MT"
        ctaHref="./proj/lacviet.html"
        copyright={`© ${profile.footer_year || 2026} ${profile.name}.`}
        colophonRight="Crafted with warm Vietnamese heritage & open research."
      />
    </>
  );
}
