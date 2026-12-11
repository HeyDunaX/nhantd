import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTheme } from './ThemeProvider';
import { VnFlag } from './VnFlag';

function normalizeTier(raw) {
  const t = String(raw || 'unranked').trim().toLowerCase();
  if (t === 'a*' || t === 'a-star' || t === 'astar') return 'a-star';
  if (t === 'conference') return 'conference';
  if (t === 'workshop') return 'workshop';
  if (t === 'community') return 'community';
  return 'unranked';
}

export function SiteHeader({
  mode = 'portfolio',
  brandName = 'Nhan Duy Tran',
  brandSub = 'Research Portfolio',
  brandHref = './index.html',
  sealText = 'NT',
  navLinks = [],
  activeKey = '',
  projectNav = null,
  currentProjectId = '',
  lang = null,
  onLangChange = null,
  pinnedLacVietHref = './proj/lacviet.html',
  showPinnedLacViet = true,
}) {
  const { theme, toggleTheme } = useTheme();
  const [hidden, setHidden] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [query, setQuery] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 96 && y > lastY + 8) {
        setHidden(true);
        setDropdownOpen(false);
      } else if (y < lastY - 6 || y <= 48) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!dropdownOpen) return undefined;
    const onDocClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onEsc);
    };
  }, [dropdownOpen]);

  // Scalable project nav with A*-graduation & permanent pinnedAlways preservation
  const visibleProjects = useMemo(() => {
    if (!projectNav || !Array.isArray(projectNav.projects)) return [];
    const list = projectNav.projects.filter((p) => p && !p.hidden);
    const hasAStar = list.some((p) => normalizeTier(p.tier) === 'a-star');
    const autoHide = projectNav.config?.autoHideLowerTiersWhenAStarExists !== false;
    const filtered =
      autoHide && hasAStar
        ? list.filter((p) => normalizeTier(p.tier) === 'a-star' || Boolean(p.pinnedAlways))
        : list;
    return filtered.slice().sort((a, b) => {
      const pinDiff = (b.pinnedAlways ? 1 : 0) - (a.pinnedAlways ? 1 : 0);
      if (pinDiff !== 0) return pinDiff;
      const featDiff = (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      if (featDiff !== 0) return featDiff;
      return (b.year || 0) - (a.year || 0);
    });
  }, [projectNav]);

  const otherProjects = useMemo(
    () => visibleProjects.filter((p) => !p.pinnedAlways),
    [visibleProjects]
  );

  const filteredDropdownProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return visibleProjects;
    return visibleProjects.filter((p) =>
      [p.title, p.subtitle, p.venue, String(p.year || '')].join(' ').toLowerCase().includes(q)
    );
  }, [visibleProjects, query]);

  const maxInlineOthers = Math.max(1, (projectNav?.config?.maxPinnedDesktop || 4) - 1);
  const inlineOthers = otherProjects.slice(0, maxInlineOthers);
  const overflowCount = Math.max(0, otherProjects.length - inlineOthers.length);

  return (
    <header className={`site-header${hidden ? ' is-hidden' : ''}`} role="banner">
      <div className="wrap site-header__inner">
        <a className="site-brand" href={brandHref} aria-label={brandName}>
          <span className="chop-seal" aria-hidden="true">
            {sealText}
          </span>
          <span>
            <span className="site-brand__name">{brandName}</span>
            <span className="site-brand__sub">{brandSub}</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          {navLinks.map((item) =>
            item.onClick ? (
              <button
                key={item.key}
                type="button"
                className={`nav-link${activeKey === item.key ? ' is-active' : ''}`}
                onClick={item.onClick}
              >
                {item.label}
              </button>
            ) : (
              <a
                key={item.key}
                href={item.href}
                className={`nav-link${activeKey === item.key ? ' is-active' : ''}`}
              >
                {item.label}
              </a>
            )
          )}

          {mode === 'project' &&
            inlineOthers.map((proj) => (
              <a
                key={proj.id}
                href={proj.href}
                className={`nav-link${currentProjectId === proj.id ? ' is-active' : ''}`}
              >
                {proj.title}
              </a>
            ))}

          {mode === 'project' && overflowCount > 0 && (
            <div className="proj-switcher" ref={dropdownRef}>
              <button
                type="button"
                className="proj-switcher__btn"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((o) => !o)}
              >
                More +{overflowCount}
              </button>
              {dropdownOpen && (
                <div className="proj-switcher__panel" role="menu">
                  {visibleProjects.length > (projectNav?.config?.searchThreshold || 5) && (
                    <input
                      type="search"
                      className="proj-switcher__search"
                      placeholder="Filter projects..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  )}
                  <div className="proj-switcher__list">
                    {filteredDropdownProjects.map((p) => (
                      <a
                        key={p.id}
                        href={p.href}
                        className={`proj-switcher__item${currentProjectId === p.id ? ' is-active' : ''}`}
                      >
                        <span className="proj-switcher__top">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                            {p.icon === 'vn-flag' && <VnFlag />}
                            {p.title}
                          </span>
                          <span className="proj-switcher__venue">{p.venue}</span>
                        </span>
                        {p.subtitle && <span className="proj-switcher__sub">{p.subtitle}</span>}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </nav>

        <div className="header-actions">
          {showPinnedLacViet && (
            <a
              href={pinnedLacVietHref}
              className={`nav-pill-lacviet${currentProjectId === 'lacviet' ? ' is-active' : ''}`}
              aria-current={currentProjectId === 'lacviet' ? 'page' : undefined}
              title="LacViet-MT Open Vietnamese Ethnic Languages Dataset"
            >
              <VnFlag />
              <span>LacViet</span>
              <span className="nav-spark" aria-hidden="true">
                ✦
              </span>
            </a>
          )}

          {lang && onLangChange && (
            <div className="lang-toggle" role="group" aria-label="Switch language">
              <button
                type="button"
                className={`lang-toggle__btn${lang === 'en' ? ' is-active' : ''}`}
                onClick={() => onLangChange('en')}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-toggle__btn${lang === 'vi' ? ' is-active' : ''}`}
                onClick={() => onLangChange('vi')}
                aria-pressed={lang === 'vi'}
              >
                VI
              </button>
            </div>
          )}

          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle light and dark theme"
          >
            {theme === 'dark' ? (
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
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
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
