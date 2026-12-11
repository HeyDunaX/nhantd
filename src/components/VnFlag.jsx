import React from 'react';

export function VnFlag({ className = 'vn-flag' }) {
  return (
    <svg className={className} viewBox="0 0 30 20" aria-hidden="true">
      <rect width="30" height="20" rx="2.5" fill="#da251d" />
      <polygon
        fill="#ffcd00"
        points="15,4.2 16.38,8.45 20.85,8.45 17.23,11.08 18.62,15.33 15,12.7 11.38,15.33 12.77,11.08 9.15,8.45 13.62,8.45"
      />
    </svg>
  );
}
