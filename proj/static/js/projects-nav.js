(function () {
    'use strict';

    /**
     * Centralized Project Navigation Configuration
     * -------------------------------------------------------------------------
     * How to add a new project page in the future:
     * 1. Create your page under `proj/<slug>.html` with:
     *      <div id="project-navbar" data-current-project="<slug>"></div>
     *      <script src="./static/js/projects-nav.js"></script>
     * 2. Add an entry to PROJECTS below.
     *
     * Automatic A* graduation rule:
     * - While there are NO visible `tier: "a-star"` entries, lower-tier projects
     *   ("conference", "workshop", "unranked") stay visible in the project bar.
     * - As soon as at least one non-hidden `tier: "a-star"` project is added,
     *   all non-A* projects are automatically hidden from the menu (their direct
     *   URLs still work normally).
     *
     * Overflow protection:
     * - The top bar caps pinned links by viewport breakpoint AND measures actual
     *   DOM width on resize so the menu never wraps or overflows, even with 15+
     *   A* projects. Overflow projects move into a scrollable, searchable dropdown.
     */
    const DEFAULT_CONFIG = {
        profileHref: '../index.html',
        publicationsHref: '../index.html#publications',
        profileName: 'Nhan Tran',
        maxPinnedDesktop: 4,
        maxPinnedTablet: 2,
        autoHideLowerTiersWhenAStarExists: true,
        searchThreshold: 5,
    };

    const FALLBACK_PROJECTS = [
        {
            id: 'lacviet',
            title: 'LacViet',
            subtitle: 'Open Multilingual Parallel Corpus for Vietnamese Ethnic Languages',
            venue: 'Open Dataset',
            year: 2026,
            tier: 'community',
            href: './lacviet.html',
            icon: 'vn-flag',
            featured: true,
            pinnedAlways: true,
            highlight: true,
            hidden: false,
        },
        {
            id: 'morphel',
            title: 'MorpheL',
            subtitle: 'Morphology-Aware Tokenizer Adaptation under Constrained Fine-Tuning',
            venue: 'SOICT 2026',
            year: 2026,
            tier: 'unranked',
            href: './morphel.html',
            featured: true,
            hidden: false,
        },
    ];

    const injected = typeof window !== 'undefined' ? window.__PROJECT_NAV_DATA__ : null;
    const PROJECT_NAV_CONFIG = Object.assign(
        {},
        DEFAULT_CONFIG,
        injected && injected.config ? injected.config : {}
    );
    const PROJECTS =
        injected && Array.isArray(injected.projects)
            ? injected.projects.slice()
            : FALLBACK_PROJECTS.slice();

    function normalizeTier(rawTier) {
        const t = String(rawTier || 'unranked').trim().toLowerCase();
        if (t === 'a*' || t === 'a-star' || t === 'astar') return 'a-star';
        if (t === 'conference') return 'conference';
        if (t === 'workshop') return 'workshop';
        return 'unranked';
    }

    const HOME_ICON =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.8 12 3l9 7.8v9.2a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.2Zm2 1v7.2h2.5v-6h9v6H19v-7.2l-7-6.07L5 11.8Z"/></svg>';
    const VN_FLAG_ICON =
        '<svg class="proj-nav-flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" rx="2.5" fill="#da251d"/><polygon fill="#ffcd00" points="15,4.2 16.38,8.45 20.85,8.45 17.23,11.08 18.62,15.33 15,12.7 11.38,15.33 12.77,11.08 9.15,8.45 13.62,8.45"/></svg>';
    const CHEVRON_ICON =
        '<svg class="proj-nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';
    const SUN_ICON =
        '<svg id="sun-icon" style="display:none" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
    const MOON_ICON =
        '<svg id="moon-icon" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function renderProjectIcon(project) {
        if (project && project.icon === 'vn-flag') return VN_FLAG_ICON;
        return '';
    }

    function getVisibleProjects(projectsList, config) {
        const list = (projectsList || PROJECTS).filter(function (p) {
            return p && !p.hidden;
        });
        const cfg = config || PROJECT_NAV_CONFIG;
        const hasAStar = list.some(function (p) {
            return normalizeTier(p.tier) === 'a-star';
        });

        const filtered =
            cfg.autoHideLowerTiersWhenAStarExists && hasAStar
                ? list.filter(function (p) {
                      return normalizeTier(p.tier) === 'a-star' || Boolean(p.pinnedAlways);
                  })
                : list.slice();

        // Keep permanently pinned items first, then featured, then newest year first.
        return filtered
            .map(function (item, idx) {
                return { item: item, idx: idx };
            })
            .sort(function (a, b) {
                const pinDiff = (b.item.pinnedAlways ? 1 : 0) - (a.item.pinnedAlways ? 1 : 0);
                if (pinDiff !== 0) return pinDiff;
                const featDiff = (b.item.featured ? 1 : 0) - (a.item.featured ? 1 : 0);
                if (featDiff !== 0) return featDiff;
                const yearDiff = (b.item.year || 0) - (a.item.year || 0);
                if (yearDiff !== 0) return yearDiff;
                return a.idx - b.idx;
            })
            .map(function (entry) {
                return entry.item;
            });
    }

    function getTargetPinnedCount(visibleProjects, viewportWidth) {
        const totalCount = visibleProjects.length;
        if (totalCount <= 1) return totalCount;
        const alwaysPinnedCount = visibleProjects.filter(function (p) {
            return Boolean(p.pinnedAlways);
        }).length;
        if (viewportWidth <= 640) {
            return Math.min(alwaysPinnedCount, 1); // Keep hero pinned community item visible beside compact More button
        }
        if (viewportWidth <= 1023) {
            return Math.min(Math.max(PROJECT_NAV_CONFIG.maxPinnedTablet, alwaysPinnedCount), totalCount);
        }
        return Math.min(Math.max(PROJECT_NAV_CONFIG.maxPinnedDesktop, alwaysPinnedCount), totalCount);
    }

    function selectPinnedProjects(visibleProjects, pinnedCount, currentId) {
        if (pinnedCount <= 0) return [];
        if (pinnedCount >= visibleProjects.length) return visibleProjects.slice();

        const pinned = visibleProjects.slice(0, pinnedCount);
        const currentIndex = visibleProjects.findIndex(function (p) {
            return p.id === currentId;
        });

        // If the active project is in the overflow set, surface it only in a non-pinnedAlways slot
        // so permanently pinned items (e.g. LacViet) remain locked at the front on desktop & mobile.
        if (currentIndex >= pinnedCount) {
            for (let i = pinned.length - 1; i >= 0; i -= 1) {
                if (!pinned[i].pinnedAlways) {
                    pinned[i] = visibleProjects[currentIndex];
                    break;
                }
            }
        }
        return pinned;
    }

    function initThemeToggle(root) {
        const storedTheme = localStorage.getItem('theme') || localStorage.getItem('paper-theme');
        if (storedTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
        const toggleBtn = root.querySelector('#theme-toggle');
        const sunIcon = root.querySelector('#sun-icon');
        const moonIcon = root.querySelector('#moon-icon');
        if (!toggleBtn || !sunIcon || !moonIcon) return;

        function syncIcon() {
            const dark = document.documentElement.getAttribute('data-theme') === 'dark';
            sunIcon.style.display = dark ? 'block' : 'none';
            moonIcon.style.display = dark ? 'none' : 'block';
        }

        syncIcon();
        toggleBtn.addEventListener('click', function () {
            const dark = document.documentElement.getAttribute('data-theme') === 'dark';
            if (dark) {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                localStorage.setItem('paper-theme', 'light');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                localStorage.setItem('paper-theme', 'dark');
            }
            syncIcon();
        });
    }

    function renderDropdownItems(listEl, projects, currentId, query) {
        const q = (query || '').trim().toLowerCase();
        const matches = q
            ? projects.filter(function (p) {
                  const hay = [p.title, p.subtitle, p.venue, String(p.year || '')]
                      .join(' ')
                      .toLowerCase();
                  return hay.indexOf(q) !== -1;
              })
            : projects;

        if (matches.length === 0) {
            listEl.innerHTML = '<div class="proj-nav-empty">No matching projects.</div>';
            return;
        }

        listEl.innerHTML = matches
            .map(function (p) {
                const isActive = p.id === currentId;
                const venueHtml = p.venue
                    ? '<span class="proj-nav-venue">' + escapeHtml(p.venue) + '</span>'
                    : '';
                const subHtml = p.subtitle
                    ? '<div class="proj-nav-item-sub">' + escapeHtml(p.subtitle) + '</div>'
                    : '';
                return (
                    '<a class="proj-nav-item' +
                    (isActive ? ' is-active' : '') +
                    (p.highlight ? ' is-highlighted' : '') +
                    '" href="' +
                    escapeHtml(p.href) +
                    '"' +
                    (isActive ? ' aria-current="page"' : '') +
                    '>' +
                    '<div class="proj-nav-item-top">' +
                    '<span class="proj-nav-item-title">' +
                    renderProjectIcon(p) +
                    '<span>' +
                    escapeHtml(p.title) +
                    '</span></span>' +
                    venueHtml +
                    '</div>' +
                    subHtml +
                    '</a>'
                );
            })
            .join('');
    }

    function buildCenterMarkup(visibleProjects, pinnedCount, currentId, isAStarOnly) {
        const pinned = selectPinnedProjects(visibleProjects, pinnedCount, currentId);
        const hiddenCount = visibleProjects.length - pinned.length;
        const needsDropdown = hiddenCount > 0;
        const currentProject = visibleProjects.find(function (p) {
            return p.id === currentId;
        });

        const linksHtml = pinned
            .map(function (p) {
                const isActive = p.id === currentId;
                return (
                    '<a class="proj-nav-link' +
                    (isActive ? ' is-active' : '') +
                    (p.highlight ? ' is-highlighted' : '') +
                    '" href="' +
                    escapeHtml(p.href) +
                    '" title="' +
                    escapeHtml(p.title + (p.venue ? ' · ' + p.venue : '')) +
                    '"' +
                    (isActive ? ' aria-current="page"' : '') +
                    '>' +
                    renderProjectIcon(p) +
                    '<span class="proj-nav-link-text">' +
                    escapeHtml(p.title) +
                    '</span></a>'
                );
            })
            .join('');

        let dropdownHtml = '';
        if (needsDropdown) {
            const isCompactMode = pinned.length === 0;
            const triggerLabel = isCompactMode
                ? currentProject
                    ? currentProject.title
                    : isAStarOnly
                      ? 'A* Projects'
                      : 'Projects'
                : 'More';
            const badgeText = isCompactMode ? String(visibleProjects.length) : '+' + hiddenCount;
            const headerLabel = isAStarOnly ? 'A* Research Projects' : 'Research Projects';
            const showSearch = visibleProjects.length > PROJECT_NAV_CONFIG.searchThreshold;

            dropdownHtml =
                '<div class="proj-nav-more-wrap">' +
                '<button type="button" class="proj-nav-more-btn" aria-expanded="false" aria-haspopup="true" aria-controls="proj-nav-dropdown">' +
                '<span class="proj-nav-more-label">' +
                escapeHtml(triggerLabel) +
                '</span>' +
                '<span class="proj-nav-count">' +
                escapeHtml(badgeText) +
                '</span>' +
                CHEVRON_ICON +
                '</button>' +
                '<div id="proj-nav-dropdown" class="proj-nav-dropdown' +
                (isCompactMode ? ' is-centered' : '') +
                '" role="menu">' +
                '<div class="proj-nav-dropdown-header">' +
                '<span>' +
                escapeHtml(headerLabel) +
                '</span>' +
                '<span>' +
                visibleProjects.length +
                '</span>' +
                '</div>' +
                (showSearch
                    ? '<div class="proj-nav-search-wrap"><input type="search" class="proj-nav-search" placeholder="Filter by title, venue, year..." aria-label="Filter projects"></div>'
                    : '') +
                '<div class="proj-nav-dropdown-list"></div>' +
                '<div class="proj-nav-dropdown-footer">' +
                '<a class="proj-nav-all-link" href="' +
                escapeHtml(PROJECT_NAV_CONFIG.publicationsHref) +
                '"><span>All Publications on Profile</span><span aria-hidden="true">&rarr;</span></a>' +
                '</div>' +
                '</div>' +
                '</div>';
        }

        return linksHtml + dropdownHtml;
    }

    function mountProjectNav(container) {
        if (!container) return;
        const currentId = container.getAttribute('data-current-project') || '';

        container.innerHTML =
            '<header class="proj-nav" role="banner">' +
            '<nav class="proj-nav-inner" aria-label="Project navigation">' +
            '<div class="proj-nav-brand">' +
            '<a class="proj-nav-home" href="' +
            escapeHtml(PROJECT_NAV_CONFIG.profileHref) +
            '" aria-label="Back to ' +
            escapeHtml(PROJECT_NAV_CONFIG.profileName) +
            ' profile">' +
            HOME_ICON +
            '<span class="proj-nav-home-label">' +
            escapeHtml(PROJECT_NAV_CONFIG.profileName) +
            '</span>' +
            '</a>' +
            '</div>' +
            '<div class="proj-nav-center">' +
            '<div class="proj-nav-list"></div>' +
            '</div>' +
            '<div class="proj-nav-actions">' +
            '<button id="theme-toggle" type="button" title="Toggle dark mode" aria-label="Toggle dark mode">' +
            SUN_ICON +
            MOON_ICON +
            '</button>' +
            '</div>' +
            '</nav>' +
            '</header>';

        initThemeToggle(container);

        const centerEl = container.querySelector('.proj-nav-center');
        const listWrap = container.querySelector('.proj-nav-list');
        let lastWidth = -1;
        let closeCurrentDropdown = null;

        function bindDropdown(visibleProjects) {
            const btn = listWrap.querySelector('.proj-nav-more-btn');
            const panel = listWrap.querySelector('.proj-nav-dropdown');
            const itemsEl = listWrap.querySelector('.proj-nav-dropdown-list');
            const searchEl = listWrap.querySelector('.proj-nav-search');
            if (!btn || !panel || !itemsEl) {
                closeCurrentDropdown = null;
                return;
            }

            renderDropdownItems(itemsEl, visibleProjects, currentId, '');

            function alignDropdown() {
                panel.style.setProperty('--pnav-shift', '0px');
                const rect = panel.getBoundingClientRect();
                const pad = 12;
                let shift = 0;
                if (rect.left < pad) {
                    shift = Math.ceil(pad - rect.left);
                } else if (rect.right > window.innerWidth - pad) {
                    shift = Math.floor(window.innerWidth - pad - rect.right);
                }
                if (shift !== 0) {
                    panel.style.setProperty('--pnav-shift', shift + 'px');
                }
            }

            function setOpen(open) {
                btn.setAttribute('aria-expanded', open ? 'true' : 'false');
                panel.classList.toggle('is-open', open);
                if (open) {
                    alignDropdown();
                }
                if (open && searchEl) {
                    searchEl.value = '';
                    renderDropdownItems(itemsEl, visibleProjects, currentId, '');
                    if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
                        window.setTimeout(function () {
                            searchEl.focus();
                        }, 30);
                    }
                }
            }

            closeCurrentDropdown = function () {
                setOpen(false);
            };

            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                const isOpen = btn.getAttribute('aria-expanded') === 'true';
                setOpen(!isOpen);
            });

            panel.addEventListener('click', function (e) {
                e.stopPropagation();
            });

            if (searchEl) {
                searchEl.addEventListener('input', function () {
                    renderDropdownItems(itemsEl, visibleProjects, currentId, searchEl.value);
                });
            }
        }

        function renderMenu(force) {
            const width = window.innerWidth;
            if (!force && Math.abs(width - lastWidth) <= 1) return;

            // Avoid tearing down the menu while the user is actively typing in the search input.
            const activeEl = document.activeElement;
            if (!force && activeEl && listWrap.contains(activeEl) && activeEl.classList.contains('proj-nav-search')) {
                return;
            }
            lastWidth = width;

            const nonHidden = PROJECTS.filter(function (p) {
                return p && !p.hidden;
            });
            const isAStarOnly =
                PROJECT_NAV_CONFIG.autoHideLowerTiersWhenAStarExists &&
                nonHidden.some(function (p) {
                    return normalizeTier(p.tier) === 'a-star';
                });
            const visibleProjects = getVisibleProjects(PROJECTS, PROJECT_NAV_CONFIG);

            if (visibleProjects.length === 0) {
                listWrap.innerHTML = '';
                closeCurrentDropdown = null;
                return;
            }

            let pinnedCount = getTargetPinnedCount(visibleProjects, width);
            listWrap.innerHTML = buildCenterMarkup(visibleProjects, pinnedCount, currentId, isAStarOnly);

            // Runtime overflow guard: if pinned items still exceed available center space,
            // progressively fold items into the dropdown until everything fits cleanly on 1 line.
            if (visibleProjects.length > 1 && centerEl.clientWidth > 0) {
                while (pinnedCount > 0 && listWrap.scrollWidth > centerEl.clientWidth + 1) {
                    pinnedCount -= 1;
                    listWrap.innerHTML = buildCenterMarkup(visibleProjects, pinnedCount, currentId, isAStarOnly);
                }
            }

            bindDropdown(visibleProjects);
        }

        document.addEventListener('click', function () {
            if (closeCurrentDropdown) closeCurrentDropdown();
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && closeCurrentDropdown) {
                closeCurrentDropdown();
                const btn = listWrap.querySelector('.proj-nav-more-btn');
                if (btn) btn.focus();
            }
        });

        renderMenu(true);

        if (typeof ResizeObserver !== 'undefined') {
            const ro = new ResizeObserver(function () {
                renderMenu(false);
            });
            ro.observe(container);
        } else {
            window.addEventListener('resize', function () {
                renderMenu(false);
            });
        }

        window.ProjectNav = {
            config: PROJECT_NAV_CONFIG,
            projects: PROJECTS,
            getVisibleProjects: function () {
                return getVisibleProjects(PROJECTS, PROJECT_NAV_CONFIG);
            },
            render: function () {
                renderMenu(true);
            },
        };
    }

    const mountTarget = document.getElementById('project-navbar');
    if (mountTarget) {
        mountProjectNav(mountTarget);
    } else {
        document.addEventListener('DOMContentLoaded', function () {
            mountProjectNav(document.getElementById('project-navbar'));
        });
    }
})();
