import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { COUPLE } from '../config/wedding';

interface WaxSealEnvelopeProps {
  onOpened: () => void;
  reducedMotion: boolean;
}

const EASE_GLIDE: [number, number, number, number] = [0.65, 0, 0.35, 1];
const EASE_SILK: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Emerald Arch–inspired opening adapted to espresso brown, ivory, and soft gold:
 * Twin deep espresso woven-silk doors parted cleanly by an ivory Andalusian
 * horseshoe arch medallion (keeping Arabic Bismillah strictly espresso brown)
 * and a hand-poured sculpted gold wax seal.
 *
 * Strictly GPU-composited (transform + opacity only) for 120fps smoothness.
 */
export const WaxSealEnvelope: React.FC<WaxSealEnvelopeProps> = ({
  onOpened,
  reducedMotion,
}) => {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    const delay = reducedMotion ? 180 : 1140;
    window.setTimeout(onOpened, delay);
  };

  return (
    <div
      className={`gate-overlay ${opening ? 'gate-overlay--opening' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={`Wedding invitation for ${COUPLE.displayNames}`}
      onClick={handleOpen}
    >
      {/* Left & right twin deep espresso woven-silk doors */}
      <motion.div
        className="gate-panel gate-panel--left"
        initial={false}
        animate={opening ? { x: '-102%' } : { x: '0%' }}
        transition={{
          duration: reducedMotion ? 0.2 : 0.92,
          delay: opening && !reducedMotion ? 0.24 : 0,
          ease: EASE_GLIDE,
        }}
        aria-hidden="true"
      >
        <div className="gate-silk-weave" />
        <div className="gate-lattice" />
        <div className="gate-edge-gold gate-edge-gold--right" />
      </motion.div>

      <motion.div
        className="gate-panel gate-panel--right"
        initial={false}
        animate={opening ? { x: '102%' } : { x: '0%' }}
        transition={{
          duration: reducedMotion ? 0.2 : 0.92,
          delay: opening && !reducedMotion ? 0.24 : 0,
          ease: EASE_GLIDE,
        }}
        aria-hidden="true"
      >
        <div className="gate-silk-weave" />
        <div className="gate-lattice" />
        <div className="gate-edge-gold gate-edge-gold--left" />
      </motion.div>

      {/* Centered ivory Andalusian horseshoe arch sanctuary */}
      <motion.div
        className="gate-center"
        initial={false}
        animate={
          opening
            ? { opacity: 0, scale: reducedMotion ? 1 : 0.95 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: reducedMotion ? 0.12 : 0.22, ease: EASE_SILK }}
      >
        <svg
          className="gate-arch-frame"
          viewBox="0 0 360 500"
          fill="none"
          aria-hidden="true"
        >
          {/* Outer Andalusian horseshoe arch (curves gently inward at the shoulder/base) */}
          <path
            d="M 48 476 L 48 278 C 12 222 14 146 66 94 C 102 58 144 42 180 20 C 216 42 258 58 294 94 C 346 146 348 222 312 278 L 312 476 Z"
            fill="#fdfbf5"
            stroke="#c9aa73"
            strokeWidth="1.5"
            strokeOpacity="0.92"
          />
          {/* Inner hairline horseshoe arch */}
          <path
            d="M 60 464 L 60 280 C 26 226 28 154 76 105 C 109 71 148 56 180 36 C 212 56 251 71 284 105 C 332 154 334 226 300 280 L 300 464 Z"
            stroke="#b89660"
            strokeWidth="0.85"
            strokeOpacity="0.58"
          />
          {/* Subtle 8-point Islamic star behind the seal */}
          <g transform="translate(180 264)" opacity="0.22">
            <rect x="-46" y="-46" width="92" height="92" stroke="#b89660" strokeWidth="0.85" />
            <rect
              x="-46"
              y="-46"
              width="92"
              height="92"
              transform="rotate(45)"
              stroke="#b89660"
              strokeWidth="0.85"
            />
            <circle cx="0" cy="0" r="56" stroke="#b89660" strokeWidth="0.6" />
          </g>
          {/* Delicate crescent & star finial at apex */}
          <g transform="translate(180 20)">
            <path
              d="M -6 -12 A 9 9 0 1 0 5 -2 A 7.2 7.2 0 1 1 -6 -12 Z"
              fill="#d8b97e"
              fillOpacity="0.95"
            />
            <circle cx="4.5" cy="-12" r="1.4" fill="#d8b97e" />
          </g>
          {/* Small gold diamond node on bottom sill */}
          <path d="M180 472l4 4-4 4-4-4z" fill="#c9aa73" />
        </svg>

        <div className="gate-content">
          {/* Strictly espresso brown Arabic Bismillah on ivory */}
          <p className="arabic-text gate-bismillah" lang="ar" dir="rtl">
            بِسْمِ اللَّهِ
          </p>
          <p className="gate-eyebrow">You are warmly invited</p>

          {/* Sculpted hand-poured gold wax seal */}
          <button
            type="button"
            className="gate-seal-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleOpen();
            }}
            aria-label="Open the wedding invitation"
          >
            <span className="gate-seal-ring" aria-hidden="true" />
            <span className="gate-seal-ring gate-seal-ring--delayed" aria-hidden="true" />
            <svg
              className="gate-seal-svg"
              viewBox="0 0 120 120"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="goldWaxGrad" cx="34%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#dfc082" />
                  <stop offset="48%" stopColor="#b9904c" />
                  <stop offset="86%" stopColor="#85622c" />
                  <stop offset="100%" stopColor="#65471c" />
                </radialGradient>
                <radialGradient id="goldWaxInner" cx="42%" cy="38%" r="65%">
                  <stop offset="0%" stopColor="#d2b06f" />
                  <stop offset="65%" stopColor="#a67e3e" />
                  <stop offset="100%" stopColor="#775624" />
                </radialGradient>
              </defs>
              {/* Organic hand-poured wax outer contour */}
              <path
                d="M60 6c9-1 14 5 22 6s16-1 22 7 0 14 4 21 9 11 7 20-7 11-9 19 1 15-7 21-14 0-21 4-11 10-20 9-12-7-20-9-15 2-21-5-1-14-4-21-10-12-8-21 7-11 8-19 0-16 8-22 14 0 22-4S51 7 60 6z"
                fill="url(#goldWaxGrad)"
              />
              {/* Raised hand-pressed rim highlight */}
              <circle
                cx="60"
                cy="60"
                r="42"
                fill="url(#goldWaxInner)"
                stroke="#efd8a4"
                strokeOpacity="0.62"
                strokeWidth="1.4"
              />
              <circle
                cx="60"
                cy="60"
                r="36"
                fill="none"
                stroke="#5d4017"
                strokeOpacity="0.4"
                strokeWidth="1"
              />
              <text
                x="60"
                y="67"
                textAnchor="middle"
                fontFamily="'Instrument Serif', Georgia, serif"
                fontSize="24"
                fontStyle="italic"
                letterSpacing="1.5"
                fill="#4a3110"
              >
                {COUPLE.monogramCompact}
              </text>
            </svg>
          </button>

          <p className="gate-names">
            {COUPLE.groom}{' '}
            <span className="gate-names-amp" aria-hidden="true">
              &amp;
            </span>{' '}
            {COUPLE.bride}
          </p>
          <p className="gate-date">{COUPLE.dateAnchorShort}</p>

          <button
            type="button"
            className="btn btn-primary gate-open-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleOpen();
            }}
          >
            Open Invitation
            <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
