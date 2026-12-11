import React from 'react';

/**
 * Hand-drawn 2.4px monoline Vietnamese spot doodles dynamically wired to CSS tokens
 * (--text, --accent, --highlight, --bg-alt) so they auto-re-ink between Light & Dark modes.
 */
export function DoodleIcon({ name, size = 44, className = '' }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    strokeWidth: 2.3,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: `doodle ${className}`.trim(),
    'aria-hidden': true,
  };

  if (name === 'drum') {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="19" className="cream" />
        <circle cx="24" cy="24" r="19" className="ink" />
        <circle cx="24" cy="24" r="13" className="gold" strokeDasharray="3 3" />
        <g className="doodle--spin">
          <path
            d="M24 11 L26.5 18.5 L34 16 L29 22.5 L36.5 24 L29 25.5 L34 32 L26.5 29.5 L24 37 L21.5 29.5 L14 32 L19 25.5 L11.5 24 L19 22.5 L14 16 L21.5 18.5 Z"
            className="red-fill"
          />
        </g>
        <circle cx="24" cy="24" r="3" className="gold-fill" />
      </svg>
    );
  }

  if (name === 'scroll') {
    return (
      <svg {...common}>
        <rect x="11" y="9" width="26" height="30" rx="4" className="cream" />
        <rect x="11" y="9" width="26" height="30" rx="4" className="ink" />
        <path d="M8 9 H40 M8 39 H40" className="red" />
        <path d="M17 17 H31 M17 23 H29 M17 29 H25" className="ink" />
        <circle cx="31" cy="31" r="3" className="gold-fill" />
      </svg>
    );
  }

  if (name === 'shield') {
    return (
      <svg {...common}>
        <path d="M24 6 L39 12 V24 C39 33 32.5 39.5 24 42 C15.5 39.5 9 33 9 24 V12 Z" className="cream" />
        <path d="M24 6 L39 12 V24 C39 33 32.5 39.5 24 42 C15.5 39.5 9 33 9 24 V12 Z" className="ink" />
        <path d="M17 24.5 L22 29.5 L32 18.5" className="red" />
      </svg>
    );
  }

  if (name === 'quill') {
    return (
      <svg {...common}>
        <path d="M37 9 C27 11 19 19 15 31 L20 33 C29 29 36 20 37 9 Z" className="cream" />
        <path d="M37 9 C27 11 19 19 15 31 L20 33 C29 29 36 20 37 9 Z" className="ink" />
        <path d="M15 31 L10 39" className="red" />
        <path d="M19 25 L29 17" className="gold" />
        <path d="M26 39 H38" className="muted" />
      </svg>
    );
  }

  if (name === 'weave') {
    return (
      <svg {...common}>
        <rect x="7" y="12" width="34" height="24" rx="4" className="cream" />
        <rect x="7" y="12" width="34" height="24" rx="4" className="ink" />
        <polygon points="24,15 31,24 24,33 17,24" className="red" />
        <polygon points="24,20 27,24 24,28 21,24" className="gold-fill" />
        <path d="M12 18 L15 24 L12 30 M36 18 L33 24 L36 30" className="gold" />
      </svg>
    );
  }

  // Default: lotus / community spark
  return (
    <svg {...common}>
      <path d="M24 10 C29 17 29 26 24 32 C19 26 19 17 24 10 Z" className="cream" />
      <path d="M24 10 C29 17 29 26 24 32 C19 26 19 17 24 10 Z" className="red" />
      <path d="M24 32 C15 31 10 24 12 16 C17 19 21 25 24 32 Z" className="ink" />
      <path d="M24 32 C33 31 38 24 36 16 C31 19 27 25 24 32 Z" className="ink" />
      <path d="M12 37 Q24 33 36 37" className="gold" />
    </svg>
  );
}
