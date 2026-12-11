import React from 'react';

export function PlaqueButton({ href, onClick, children, external = false, className = '' }) {
  if (href) {
    return (
      <a
        href={href}
        className={`btn-plaque ${className}`.trim()}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={`btn-plaque ${className}`.trim()}>
      {children}
    </button>
  );
}
