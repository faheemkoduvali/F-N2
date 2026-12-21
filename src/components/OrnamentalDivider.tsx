import React from 'react';

interface OrnamentalDividerProps {
  className?: string;
  width?: number;
}

/**
 * Signature tapered brown/gold hairline divider with a tiny heart at center,
 * echoing the quiet emblem on the Faheem & Nihala Canva cards.
 */
export const OrnamentalDivider: React.FC<OrnamentalDividerProps> = ({
  className = '',
  width = 180,
}) => (
  <svg
    className={className}
    width={width}
    height="16"
    viewBox="0 0 180 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M4 8.2C32 7.5 60 7.1 77 7.6L79 8.2L77 8.8C60 9.1 32 8.7 4 8.2Z"
      fill="#b89660"
      fillOpacity="0.65"
    />
    <path
      d="M176 8.2C148 7.5 120 7.1 103 7.6L101 8.2L103 8.8C120 9.1 148 8.7 176 8.2Z"
      fill="#b89660"
      fillOpacity="0.65"
    />
    <path
      d="M90 12.6C88.3 11.2 84.4 8.3 84.4 5.7C84.4 4.1 85.7 2.9 87.2 2.9C88.3 2.9 89.4 3.5 90 4.5C90.6 3.5 91.7 2.9 92.8 2.9C94.3 2.9 95.6 4.1 95.6 5.7C95.6 8.3 91.7 11.2 90 12.6Z"
      fill="#6b5040"
      fillOpacity="0.82"
    />
  </svg>
);

export const CornerFiligree: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 28 28"
    fill="none"
    aria-hidden="true"
  >
    <path d="M1 27V9C1 4.58 4.58 1 9 1H27" stroke="currentColor" strokeWidth="1" />
    <path d="M5 23V10C5 7.24 7.24 5 10 5H23" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />
    <circle cx="9.5" cy="9.5" r="1.4" fill="currentColor" opacity="0.8" />
  </svg>
);
