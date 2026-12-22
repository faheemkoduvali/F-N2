import React, { useMemo, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { COUPLE, SACRED_TEXT } from '../config/wedding';

interface WaxSealEnvelopeProps {
  onOpened: () => void;
  reducedMotion: boolean;
}

const EASE_SILK: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ShimmerSpark {
  id: number;
  angle: number;
  distance: number;
  size: number;
  delay: number;
  tint: string;
}

/**
 * Tactile 3D ivory cotton-paper envelope with sculpted espresso-bronze wax seal,
 * ambient sunlit sheen, subtle hover parallax, and delicate gold-mote burst on open.
 */
export const WaxSealEnvelope: React.FC<WaxSealEnvelopeProps> = ({
  onOpened,
  reducedMotion,
}) => {
  const [opening, setOpening] = useState(false);

  // Subtle physical pointer tilt on desktop hover
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20 });
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  // Deterministic radial shimmer motes bursting when the wax seal breaks
  const sparks = useMemo<ShimmerSpark[]>(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const angle = (i / 16) * Math.PI * 2 + (i % 2 === 0 ? 0.08 : -0.06);
        const distance = 68 + (i % 4) * 26;
        return {
          id: i,
          angle,
          distance,
          size: i % 3 === 0 ? 5.5 : i % 2 === 0 ? 4 : 3,
          delay: (i % 5) * 0.025,
          tint: i % 2 === 0 ? '#d8b779' : '#fdfbf5',
        };
      }),
    []
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || opening || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleOpen = () => {
    if (opening) return;
    pointerX.set(0);
    pointerY.set(0);
    setOpening(true);
    const delay = reducedMotion ? 220 : 1480;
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
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reducedMotion ? 0.2 : 0.7, ease: EASE_SILK }}
      exit={{
        opacity: 0,
        scale: reducedMotion ? 1 : 1.03,
        transition: { duration: reducedMotion ? 0.25 : 0.78, ease: EASE_SILK },
      }}
    >
      <img
        src="/images/linen-backdrop.jpg"
        alt=""
        className="envelope-backdrop-img"
        aria-hidden="true"
      />
      <div className="envelope-sunbeam" aria-hidden="true" />
      <div className="envelope-backdrop-vignette" aria-hidden="true" />

      <div className="envelope-stage">
        <motion.div
          className="envelope-preface"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{
            opacity: opening ? 0 : 1,
            y: opening ? -14 : 0,
          }}
          transition={{ duration: 0.75, delay: opening ? 0 : 0.12, ease: EASE_SILK }}
        >
          <motion.p
            className="arabic-text envelope-bismillah"
            initial={reducedMotion ? false : { filter: 'blur(5px)', opacity: 0 }}
            animate={
              opening
                ? { opacity: 0, y: -6 }
                : { filter: 'blur(0px)', opacity: 1, y: 0 }
            }
            transition={{ duration: 0.95, delay: opening ? 0 : 0.15, ease: EASE_SILK }}
          >
            {SACRED_TEXT.bismillahArabic}
          </motion.p>
          <motion.p
            className="envelope-preface-caption"
            initial={reducedMotion ? false : { opacity: 0, letterSpacing: '0.42em' }}
            animate={
              opening
                ? { opacity: 0 }
                : { opacity: 1, letterSpacing: '0.3em' }
            }
            transition={{ duration: 1.0, delay: opening ? 0 : 0.36, ease: EASE_SILK }}
          >
            Wedding Invitation
          </motion.p>
        </motion.div>

        {/* Outer entrance + gentle floating motion wrapper */}
        <motion.div
          className="envelope-float-wrap"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 34, scale: 0.93 }}
          animate={
            opening
              ? { opacity: 1, y: 30, scale: 1.03 }
              : reducedMotion
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 1, y: [0, -7, 0], scale: 1 }
          }
          transition={
            opening
              ? { duration: 0.85, ease: EASE_SILK }
              : {
                  opacity: { duration: 0.9, delay: 0.25, ease: EASE_SILK },
                  scale: { duration: 0.95, delay: 0.25, ease: EASE_SILK },
                  y: {
                    duration: 5.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.9,
                  },
                }
          }
        >
          <motion.button
            type="button"
            className="envelope-wrapper"
            onClick={handleOpen}
            aria-label="Break the wax seal to open the wedding invitation"
            style={
              reducedMotion || opening
                ? undefined
                : { rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }
            }
            whileHover={reducedMotion || opening ? undefined : { scale: 1.02 }}
            whileTap={reducedMotion || opening ? undefined : { scale: 0.985 }}
          >
            <motion.span
              className="envelope-shadow"
              aria-hidden="true"
              animate={
                opening
                  ? { scale: 1.08, opacity: 0.55 }
                  : reducedMotion
                    ? undefined
                    : { scale: [1, 0.94, 1], opacity: [0.9, 0.65, 0.9] }
              }
              transition={
                opening
                  ? { duration: 0.8, ease: EASE_SILK }
                  : { duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }
              }
            />

            <span className="envelope-body" aria-hidden="true">
              {/* Back interior liner */}
              <span className="envelope-interior" />

              {/* Ivory letterpress card rising smoothly out */}
              <motion.span
                className="envelope-card"
                initial={{ y: 0, scale: 0.98 }}
                animate={
                  opening
                    ? { y: '-62%', scale: 1.06 }
                    : { y: 0, scale: 0.98 }
                }
                transition={{
                  delay: reducedMotion ? 0 : 0.42,
                  duration: reducedMotion ? 0.15 : 0.92,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <span className="envelope-card-sheen" />
                <span className="envelope-card-names">
                  {COUPLE.groom}{' '}
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontStyle: 'italic',
                      fontSize: '0.56em',
                      verticalAlign: '0.15em',
                      color: 'var(--gold-deep)',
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
                animate={opening ? { rotateX: -178 } : { rotateX: 0 }}
                transition={{
                  duration: reducedMotion ? 0.15 : 0.78,
                  ease: EASE_SILK,
                }}
              >
                <span className="envelope-flap-front" />
                <span className="envelope-flap-back" />
              </motion.span>

              {/* Sculpted bronze-brown wax seal + shimmer burst */}
              <span className="wax-seal-positioner">
                {/* Delicate radial gold & ivory motes on seal break */}
                {opening && !reducedMotion && (
                  <span className="seal-burst-layer" aria-hidden="true">
                    {sparks.map((s) => (
                      <motion.span
                        key={s.id}
                        className="seal-spark"
                        style={{
                          width: s.size,
                          height: s.size,
                          backgroundColor: s.tint,
                        }}
                        initial={{ x: 0, y: 0, scale: 0.4, opacity: 0.95 }}
                        animate={{
                          x: Math.cos(s.angle) * s.distance,
                          y: Math.sin(s.angle) * s.distance - 10,
                          scale: [0.4, 1.15, 0],
                          opacity: [0.95, 0.9, 0],
                        }}
                        transition={{
                          duration: 0.95,
                          delay: s.delay,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      />
                    ))}
                  </span>
                )}

                <motion.span
                  className="wax-seal-anchor"
                  initial={{ opacity: 0, scale: 0.78 }}
                  animate={
                    opening
                      ? { opacity: 0, scale: 1.24, y: -18, rotate: 10 }
                      : { opacity: 1, scale: 1, y: 0, rotate: 0 }
                  }
                  transition={{
                    duration: opening ? (reducedMotion ? 0.1 : 0.48) : 0.72,
                    delay: opening ? 0 : 0.55,
                    ease: EASE_SILK,
                  }}
                >
                  {!opening && (
                    <>
                      <span className="wax-seal-halo" />
                      <span className="wax-seal-halo wax-seal-halo--delayed" />
                    </>
                  )}
                  <span className="wax-seal">
                    <span className="wax-seal-sheen" />
                    <span className="wax-seal-inner-ring">
                      <span className="wax-seal-monogram">{COUPLE.monogramCompact}</span>
                    </span>
                  </span>
                </motion.span>
              </span>
            </span>
          </motion.button>
        </motion.div>

        <motion.div
          className="envelope-hint"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: opening ? 0 : 1, y: opening ? 8 : 0 }}
          transition={{ duration: 0.65, delay: opening ? 0 : 0.78, ease: EASE_SILK }}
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
