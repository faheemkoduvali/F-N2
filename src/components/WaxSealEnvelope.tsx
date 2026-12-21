import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { COUPLE, SACRED_TEXT } from '../config/wedding';

interface WaxSealEnvelopeProps {
  onOpened: () => void;
  reducedMotion: boolean;
}

/**
 * Tactile 3D ivory cotton-paper envelope with sculpted espresso-bronze wax seal
 * resting on the sunlit oatmeal linen & white orchid flat-lay.
 */
export const WaxSealEnvelope: React.FC<WaxSealEnvelopeProps> = ({
  onOpened,
  reducedMotion,
}) => {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    const delay = reducedMotion ? 220 : 1280;
    window.setTimeout(onOpened, delay);
  };

  const handleSkip = (event: React.MouseEvent) => {
    event.stopPropagation();
    onOpened();
  };

  return (
    <motion.div
      className="envelope-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Wedding invitation envelope for ${COUPLE.displayNames}`}
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: reducedMotion ? 0.25 : 0.72, ease: [0.22, 1, 0.36, 1] },
      }}
    >
      <img
        src="/images/linen-backdrop.jpg"
        alt=""
        className="envelope-backdrop-img"
        aria-hidden="true"
      />
      <div className="envelope-backdrop-vignette" aria-hidden="true" />

      <div className="envelope-stage">
        <motion.div
          className="envelope-preface"
          initial={{ opacity: 0, y: 12 }}
          animate={{
            opacity: opening ? 0 : 1,
            y: opening ? -10 : 0,
          }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="arabic-text envelope-bismillah">{SACRED_TEXT.bismillahArabic}</p>
          <p className="envelope-preface-caption">Wedding Invitation</p>
        </motion.div>

        <motion.button
          type="button"
          className="envelope-wrapper"
          onClick={handleOpen}
          aria-label="Break the wax seal to open the wedding invitation"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={
            opening
              ? { opacity: 1, y: 24, scale: 1.02 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: reducedMotion ? 0.2 : 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="envelope-shadow" aria-hidden="true" />

          <span className="envelope-body" aria-hidden="true">
            {/* Back interior liner */}
            <span className="envelope-interior" />

            {/* Ivory letterpress card rising smoothly out */}
            <motion.span
              className="envelope-card"
              initial={{ y: 0, scale: 0.98 }}
              animate={
                opening
                  ? { y: '-58%', scale: 1.05 }
                  : { y: 0, scale: 0.98 }
              }
              transition={{
                delay: reducedMotion ? 0 : 0.36,
                duration: reducedMotion ? 0.15 : 0.85,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <span className="envelope-card-names">
                {COUPLE.groom}{' '}
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontSize: '0.56em',
                    verticalAlign: '0.16em',
                  }}
                >
                  &amp;
                </span>{' '}
                {COUPLE.bride}
              </span>
              <span className="envelope-card-date">{COUPLE.dateAnchorShort}</span>
            </motion.span>

            {/* Front folded pocket */}
            <span className="envelope-pocket-left" />
            <span className="envelope-pocket-right" />
            <span className="envelope-pocket-bottom" />

            {/* Animated top triangular flap */}
            <motion.span
              className="envelope-flap"
              style={{ zIndex: opening ? 1 : 4 }}
              initial={{ rotateX: 0 }}
              animate={opening ? { rotateX: -176 } : { rotateX: 0 }}
              transition={{
                duration: reducedMotion ? 0.15 : 0.72,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="envelope-flap-front" />
              <span className="envelope-flap-back" />
            </motion.span>

            {/* Sculpted bronze-brown wax seal */}
            <span className="wax-seal-positioner">
              <motion.span
                className="wax-seal-anchor"
                initial={{ opacity: 1, scale: 1 }}
                animate={
                  opening
                    ? { opacity: 0, scale: 1.18, y: -16 }
                    : { opacity: 1, scale: 1, y: 0 }
                }
                transition={{
                  duration: reducedMotion ? 0.1 : 0.42,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {!opening && <span className="wax-seal-halo" />}
                <span className="wax-seal">
                  <span className="wax-seal-inner-ring">
                    <span className="wax-seal-monogram">{COUPLE.monogramCompact}</span>
                  </span>
                </span>
              </motion.span>
            </span>
          </span>
        </motion.button>

        <motion.div
          className="envelope-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: opening ? 0 : 1 }}
          transition={{ duration: 0.5, delay: opening ? 0 : 0.45 }}
        >
          <p className="envelope-hint-text">Tap the seal to open</p>
          <button type="button" className="envelope-skip" onClick={handleSkip}>
            Skip intro
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};
