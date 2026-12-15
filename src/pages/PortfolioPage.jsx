import React, { useEffect, useMemo, useRef, useState } from 'react';
import cmsData from '../generated/cmsData.json';
import { useTheme } from '../components/ThemeProvider';
import { VnFlag } from '../components/VnFlag';

const TABS = [
  { id: 'research', label: 'Overview' },
  { id: 'publications', label: 'Publications' },
  { id: 'activities', label: 'Activities' },
  { id: 'miscellaneous', label: 'Miscellaneous' },
];

function getInitialTab() {
  if (typeof window === 'undefined') return 'research';
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (TABS.some((t) => t.id === hash)) return hash;
  return 'research';
}

function renderAuthors(authors, myNamesSet) {
  if (!Array.isArray(authors) || authors.length === 0) return null;
  return authors.map((name, idx) => {
    const clean = name.replace(/\*+$/, '').trim();
    const isMe = myNamesSet.has(clean.toLowerCase());
    let sep = '';
    if (idx > 0) {
      sep = idx === authors.length - 1 ? ' and ' : ', ';
    }
    return (
      <React.Fragment key={`${name}-${idx}`}>
        {sep}
        {isMe ? <span className="author-me">{name}</span> : name}
      </React.Fragment>
    );
  });
}

export function PortfolioPage() {
  const { theme, toggleTheme } = useTheme();
  const { profile, settings, papers, news } = cmsData;
  const fi = profile.featured_initiative;

  const [activeTab, setActiveTab] = useState(getInitialTab);
  const [showBackTop, setShowBackTop] = useState(false);
  const [scrollFlags, setScrollFlags] = useState({ scrollable: false, atTop: true, atBottom: true });
  const newsRef = useRef(null);

  const myNamesSet = useMemo(
    () => new Set((settings.my_author_names || []).map((n) => n.trim().toLowerCase())),
    [settings.my_author_names]
  );

  const papersByYear = useMemo(() => {
    const map = new Map();
    for (const p of papers) {
      const y = p.year || 2026;
      if (!map.has(y)) map.set(y, []);
      map.get(y).push(p);
    }
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
  }, [papers]);

  const artifactPapers = useMemo(
    () => papers.filter((p) => p.artifact_description || p.code_url || p.project_page?.enabled),
    [papers]
  );

  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (TABS.some((t) => t.id === hash)) setActiveTab(hash);
    };
    const onScroll = () => setShowBackTop(window.scrollY > 300);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const el = newsRef.current;
    if (!el || activeTab !== 'research') return undefined;
    const sync = () => {
      const scrollable = el.scrollHeight > el.clientHeight + 2;
      const atTop = el.scrollTop <= 2;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
      setScrollFlags({ scrollable, atTop, atBottom });
    };
    sync();
    el.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      el.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [activeTab, news.length]);

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', tabId === 'research' ? '#research' : `#${tabId}`);
    }
  };

  return (
    <>
      {showBackTop && (
        <button
          id="backToTop"
          type="button"
          title="Go to top"
          aria-label="Go to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      )}

      <div id="container">
        <button
          id="theme-toggle"
          type="button"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label="Toggle light and dark theme"
        >
          {theme === 'dark' ? (
            <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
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
            <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>

        <header className="profile-section">
          <div className="portrait-wrapper">
            <img
              src={profile.portrait}
              alt={profile.short_name || profile.name}
              className="portrait"
              width="170"
              height="227"
            />
          </div>
          <div className="bio-wrapper">
            <h1>{profile.name}</h1>
            <div className="role-tag">
              {profile.role_prefix}{' '}
              <a href={profile.role_org_url} target="_blank" rel="noopener noreferrer">
                {profile.role_org_name}
              </a>
            </div>
            <p>
              {profile.bio_intro_before_link}{' '}
              <a href={profile.institution_url} target="_blank" rel="noopener noreferrer">
                {profile.institution_name}
              </a>
              .
            </p>
            <p>{profile.bio_second_paragraph}</p>
            <div className="social-links">
              {(profile.social_links || []).map((s) => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </header>

        <nav className="tabs-nav" aria-label="Portfolio sections" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={tab.id}
              className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
              onClick={() => handleSelectTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}

          {fi && fi.enabled && (
            <a
              className="tab-link-featured"
              href={fi.page_url || './proj/lacviet.html'}
              title={fi.title}
            >
              <VnFlag />
              <span>{fi.nav_label || 'LacViet'}</span>
              <span aria-hidden="true">&#8599;</span>
            </a>
          )}
        </nav>

        {/* TAB: OVERVIEW */}
        {activeTab === 'research' && (
          <section id="research" role="tabpanel">
            <h2 className="section-heading">Research Interests</h2>
            <ul>
              {(profile.research_interests || []).map((item) => (
                <li key={item.title}>
                  <b>{item.title}:</b> {item.description}
                </li>
              ))}
            </ul>

            <h2 className="section-heading">News</h2>
            <div
              ref={newsRef}
              className={`news-scroller${scrollFlags.scrollable ? ' is-scrollable' : ''}${scrollFlags.atTop ? ' at-top' : ''}${scrollFlags.atBottom ? ' at-bottom' : ''}`}
            >
              <ul className="news-list">
                {news.map((item) => (
                  <li key={item.id}>
                    <b>[{item.date}]</b>{' '}
                    <span dangerouslySetInnerHTML={{ __html: item.html }} />
                  </li>
                ))}
              </ul>
            </div>

            <h2 className="section-heading">Contact</h2>
            <p>
              {profile.contact_institution}
              {(profile.contact_emails || []).map((email) => (
                <a key={email} className="email-tag" href={`mailto:${email}`}>
                  {email}
                </a>
              ))}
            </p>
          </section>
        )}

        {/* TAB: PUBLICATIONS */}
        {activeTab === 'publications' && (
          <section id="publications" role="tabpanel">
            {settings.equal_contribution_note && (
              <p style={{ fontSize: '0.95rem', color: 'var(--text-light)', marginBottom: 20 }}>
                {settings.equal_contribution_note}
              </p>
            )}
            {papersByYear.map(([year, list]) => (
              <React.Fragment key={year}>
                <span className="year-tag">{year}</span>
                {list.map((paper) => {
                  const links = [];
                  if (paper.project_page?.enabled) {
                    links.push({ label: 'website', href: `./proj/${paper.slug}.html`, external: false });
                  }
                  if (paper.paper_url) {
                    links.push({ label: 'paper', href: paper.paper_url, external: true });
                  }
                  if (paper.code_url) {
                    links.push({ label: 'code', href: paper.code_url, external: true });
                  }
                  return (
                    <div key={paper.slug} className="pub-card">
                      <span className="pub-title">{paper.title}</span>
                      <span className="pub-venue">{paper.venue_details || paper.venue}</span>
                      <br />
                      {renderAuthors(paper.authors, myNamesSet)}
                      {links.length > 0 && (
                        <>
                          <br />
                          {links.map((lk, idx) => (
                            <React.Fragment key={lk.label}>
                              {idx > 0 ? ' ' : ''}[
                              <a
                                href={lk.href}
                                target={lk.external ? '_blank' : undefined}
                                rel={lk.external ? 'noopener noreferrer' : undefined}
                              >
                                {lk.label}
                              </a>
                              ]
                            </React.Fragment>
                          ))}
                        </>
                      )}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </section>
        )}

        {/* TAB: ACTIVITIES */}
        {activeTab === 'activities' && (
          <section id="activities" role="tabpanel">
            <h2 className="section-heading">Open-Source Artifacts</h2>
            <ul>
              {fi && fi.enabled && (
                <li>
                  <b>{fi.nav_label || 'LacViet'}:</b> {fi.artifact_description || fi.description}
                  <br />[
                  <a href={fi.page_url || './proj/lacviet.html'}>project page</a>]
                  {fi.secondary_url && (
                    <>
                      {' '}
                      [
                      <a href={fi.secondary_url} target="_blank" rel="noopener noreferrer">
                        {fi.secondary_label || 'Hugging Face'}
                      </a>
                      ]
                    </>
                  )}
                </li>
              )}
              {artifactPapers.map((p) => (
                <li key={p.slug}>
                  <b>{p.short_title || p.title}:</b> {p.artifact_description}
                  <br />
                  {p.code_url && (
                    <>
                      [
                      <a href={p.code_url} target="_blank" rel="noopener noreferrer">
                        GitHub
                      </a>
                      ]
                    </>
                  )}
                  {p.project_page?.enabled && (
                    <>
                      {p.code_url ? ' ' : ''}[
                      <a href={`./proj/${p.slug}.html`}>project website</a>]
                    </>
                  )}
                </li>
              ))}
            </ul>

            <h2 className="section-heading">Honors &amp; Awards</h2>
            <ul>
              {(profile.awards || []).map((a, idx) => (
                <li key={idx}>
                  <b>{a.title}</b>, {a.detail}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* TAB: MISCELLANEOUS */}
        {activeTab === 'miscellaneous' && (
          <section id="miscellaneous" role="tabpanel">
            <h2 className="section-heading">Languages</h2>
            <ul>
              <li>
                {(profile.languages || []).map((lang, idx) => (
                  <React.Fragment key={lang}>
                    {idx > 0 ? ' and ' : ''}
                    <b>{lang}</b>
                  </React.Fragment>
                ))}
              </li>
            </ul>

            <h2 className="section-heading">Beyond Research</h2>
            <ul>
              {(profile.beyond_research || []).map((item) => (
                <li key={item.title}>
                  <b>{item.title}:</b> {item.description}
                  {item.link_url && (
                    <>
                      {' '}
                      <a href={item.link_url} target="_blank" rel="noopener noreferrer">
                        {item.link_label || item.link_url}
                      </a>
                    </>
                  )}
                </li>
              ))}
            </ul>

            <h2 className="section-heading">Exploring Next</h2>
            <ul>
              {(profile.exploring_next || []).map((item) => (
                <li key={item.title}>
                  <b>{item.title}:</b> {item.description}
                </li>
              ))}
            </ul>
          </section>
        )}

        <footer>
          &copy; {profile.footer_year || 2026} {profile.name}.
        </footer>
      </div>
    </>
  );
}
