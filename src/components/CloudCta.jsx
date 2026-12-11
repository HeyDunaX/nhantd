import React from 'react';
import { PlaqueButton } from './PlaqueButton';

function CloudSvg({ className }) {
  return (
    <svg className={className} viewBox="0 0 240 120" fill="none" aria-hidden="true">
      <path
        d="M12 88 C36 88 44 64 68 64 C84 64 90 76 106 72 C122 68 126 42 156 42 C182 42 192 58 214 58 C224 58 232 52 236 46"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M28 104 C56 104 68 84 96 86 C122 88 134 66 166 66 C192 66 206 78 228 74"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="6 6"
      />
      <path
        d="M62 48 C72 34 94 34 102 46 C108 55 96 64 88 56"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloudCta({ eyebrow, title, subtitle, primaryLabel, primaryHref, primaryExternal, secondaryLabel, secondaryHref }) {
  return (
    <section className="cloud-cta">
      <CloudSvg className="cloud-cta__ornament cloud-cta__ornament--left" />
      <CloudSvg className="cloud-cta__ornament cloud-cta__ornament--right" />
      <div className="wrap">
        <div className="cloud-cta__inner">
          <div className="eyebrow eyebrow--center">{eyebrow}</div>
          <h2 className="t-display cloud-cta__title">{title}</h2>
          <p className="cloud-cta__sub">{subtitle}</p>
          <div className="cloud-cta__actions">
            <PlaqueButton href={primaryHref} external={primaryExternal}>
              {primaryLabel}
            </PlaqueButton>
            {secondaryLabel && secondaryHref ? (
              <a className="btn-ghost" href={secondaryHref}>
                {secondaryLabel}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
