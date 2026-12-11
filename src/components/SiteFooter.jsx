import React from 'react';
import { PlaqueButton } from './PlaqueButton';

export function SiteFooter({
  sealText = 'LẠC\nVIỆT',
  title = 'Nhan Duy Tran',
  tagline = 'Researching neural machine translation for morphologically rich and Vietnamese ethnic minority languages.',
  exploreLinks = [],
  connectLinks = [],
  socialLinks = [],
  ctaLabel = 'Explore LacViet-MT',
  ctaHref = './proj/lacviet.html',
  ctaExternal = false,
  copyright = '© 2026 Nhan Duy Tran.',
  colophonRight = 'Built with Vietnamese heritage craft & open science.',
}) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__grid">
          <div>
            <div className="site-footer__brand">
              <span className="chop-seal" aria-hidden="true">
                {sealText}
              </span>
              <span className="t-display" style={{ fontSize: '1.15rem' }}>
                {title}
              </span>
            </div>
            <p className="site-footer__tagline">{tagline}</p>
          </div>

          <div>
            <h3 className="site-footer__heading">Explore</h3>
            <ul className="site-footer__links">
              {exploreLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.external ? '_blank' : undefined}
                    rel={l.external ? 'noopener noreferrer' : undefined}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="site-footer__heading">Connect</h3>
            <ul className="site-footer__links">
              {connectLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.external ? '_blank' : undefined}
                    rel={l.external ? 'noopener noreferrer' : undefined}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="site-footer__heading">Profiles</h3>
            <div className="site-footer__socials">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  className="social-circle"
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                </a>
              ))}
            </div>
            <PlaqueButton href={ctaHref} external={ctaExternal}>
              {ctaLabel}
            </PlaqueButton>
          </div>
        </div>

        <div className="site-footer__colophon">
          <span>{copyright}</span>
          <span>{colophonRight}</span>
        </div>
      </div>

      <svg className="site-footer__flourish" viewBox="0 0 160 44" fill="none" aria-hidden="true">
        <path d="M4 22 H156" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" />
        <polygon points="80,8 94,22 80,36 66,22" stroke="currentColor" strokeWidth="1.8" />
        <polygon points="80,15 87,22 80,29 73,22" fill="currentColor" />
      </svg>
    </footer>
  );
}
