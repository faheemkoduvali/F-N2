import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { COUPLE, EVENTS, SACRED_TEXT } from '../config/wedding';
import { OrnamentalDivider } from './OrnamentalDivider';

interface ArchHeroProps {
  familyMode: boolean;
  revealed: boolean;
  reducedMotion: boolean;
}

const EASE_SILK: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ArchHero: React.FC<ArchHeroProps> = ({
  familyMode,
  revealed,
  reducedMotion,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const topFloralY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 54]);
  const bottomFloralY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -42]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 28]);

  const animateState = revealed ? 'visible' : 'hidden';

  return (
    <section ref={sectionRef} className="hero-section" id="top" aria-label="Invitation">
      {/* Subtle botanical watercolor corners blended cleanly onto #fdfbf5 */}
      <motion.img
        src="/images/jasmine-corner.webp"
        alt=""
        loading="lazy"
        decoding="async"
        className="botanical-corner botanical-corner--top-right"
        style={{ y: topFloralY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: revealed ? 0.92 : 0 }}
        transition={{ duration: 1.2, delay: 0.25, ease: EASE_SILK }}
        aria-hidden="true"
      />
      <motion.img
        src="/images/orchid-corner.webp"
        alt=""
        loading="lazy"
        decoding="async"
        className="botanical-corner botanical-corner--bottom-left"
        style={{ y: bottomFloralY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: revealed ? 0.9 : 0 }}
        transition={{ duration: 1.2, delay: 0.38, ease: EASE_SILK }}
        aria-hidden="true"
      />

      <motion.div
        className="hero-arch-stage"
        style={{ y: cardY }}
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: reducedMotion ? 0.25 : 0.95, ease: EASE_SILK }}
      >
        {/* Precision-drawn antique-gold Islamic pointed ogee arch */}
        <svg
          className="hero-arch-svg"
          viewBox="0 0 600 760"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          {/* Outer Andalusian horseshoe arch */}
          <motion.path
            d="M 48 742 L 48 418 C 4 334 6 206 94 128 C 154 75 232 48 300 18 C 368 48 446 75 506 128 C 594 206 596 334 552 418 L 552 742 Z"
            fill="rgba(253, 251, 245, 0.86)"
            stroke="#b89660"
            strokeWidth="1.35"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            strokeDasharray="1"
            initial={{ strokeDashoffset: reducedMotion ? 0 : 1, opacity: 0.3 }}
            animate={
              revealed
                ? { strokeDashoffset: 0, opacity: 0.88 }
                : { strokeDashoffset: 1, opacity: 0 }
            }
            transition={{
              duration: reducedMotion ? 0.1 : 1.15,
              delay: 0.05,
              ease: EASE_SILK,
            }}
          />
          {/* Inner hairline horseshoe arch */}
          <motion.path
            d="M 62 728 L 62 422 C 22 340 24 218 106 144 C 162 94 236 68 300 38 C 364 68 438 94 494 144 C 576 218 578 340 538 422 L 538 728 Z"
            stroke="#c9aa73"
            strokeWidth="0.85"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            strokeDasharray="1"
            initial={{ strokeDashoffset: reducedMotion ? 0 : 1, opacity: 0 }}
            animate={
              revealed
                ? { strokeDashoffset: 0, opacity: 0.56 }
                : { strokeDashoffset: 1, opacity: 0 }
            }
            transition={{
              duration: reducedMotion ? 0.1 : 1.35,
              delay: 0.16,
              ease: EASE_SILK,
            }}
          />
        </svg>

        {/* Apex small gold diamond ornament */}
        <motion.svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={{ marginBottom: '0.65rem' }}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={revealed ? { opacity: 0.9, scale: 1 } : { opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.65, delay: 0.45, ease: EASE_SILK }}
        >
          <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#b89660" fillOpacity="0.58" />
          <circle cx="12" cy="12" r="2.2" fill="#fdfbf5" stroke="#9c7b45" strokeWidth="0.9" />
        </motion.svg>

        {/* Arabic Bismillah — strictly espresso brown */}
        <motion.p
          className="arabic-text hero-bismillah"
          lang="ar"
          dir="rtl"
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: { opacity: 1, y: 0 },
          }}
          initial="hidden"
          animate={animateState}
          transition={{ duration: 0.85, delay: reducedMotion ? 0 : 0.26, ease: EASE_SILK }}
        >
          {SACRED_TEXT.bismillahArabic}
        </motion.p>

        {/* Exact invitation wording */}
        <motion.p
          className="hero-intro"
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: { opacity: 1, y: 0 },
          }}
          initial="hidden"
          animate={animateState}
          transition={{ duration: 0.85, delay: reducedMotion ? 0 : 0.4, ease: EASE_SILK }}
        >
          {SACRED_TEXT.invitationText}
        </motion.p>

        {/* Couple Names */}
        <motion.h1
          className="hero-names"
          variants={{
            hidden: { opacity: 0, y: 14, scale: 0.98 },
            visible: { opacity: 1, y: 0, scale: 1 },
          }}
          initial="hidden"
          animate={animateState}
          transition={{ duration: 1.0, delay: reducedMotion ? 0 : 0.56, ease: EASE_SILK }}
        >
          <span>{COUPLE.groom}</span>
          <span className="hero-names-amp" aria-hidden="true">
            &amp;
          </span>
          <span className="sr-only"> and </span>
          <span>{COUPLE.bride}</span>
        </motion.h1>

        {/* Tapered heart divider echoing Canva card */}
        <motion.div
          className="hero-divider"
          variants={{
            hidden: { opacity: 0, scaleX: 0.5 },
            visible: { opacity: 1, scaleX: 1 },
          }}
          initial="hidden"
          animate={animateState}
          transition={{ duration: 0.75, delay: reducedMotion ? 0 : 0.72, ease: EASE_SILK }}
        >
          <OrnamentalDivider width={196} />
        </motion.div>

        {/* Exact Nikah anchor details */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: { opacity: 1, y: 0 },
          }}
          initial="hidden"
          animate={animateState}
          transition={{ duration: 0.85, delay: reducedMotion ? 0 : 0.84, ease: EASE_SILK }}
        >
          <p className="hero-time">{EVENTS.nikah.timeDisplay}</p>
          <p className="hero-date">{EVENTS.nikah.dateDisplay}</p>
          <p className="hero-venue">{EVENTS.nikah.venue}</p>
        </motion.div>

        {familyMode && (
          <motion.span
            className="family-pill"
            initial={{ opacity: 0, y: 8 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.7, delay: 1.0, ease: EASE_SILK }}
          >
            Nikah &amp; Family Reception · 07 &amp; 09 Jan 2027
          </motion.span>
        )}
      </motion.div>

      <motion.a
        href="#countdown"
        className="hero-scroll-cue"
        aria-label="Scroll to countdown and event details"
        initial={{ opacity: 0 }}
        animate={{ opacity: revealed ? 1 : 0 }}
        transition={{ duration: 0.8, delay: reducedMotion ? 0 : 1.15 }}
      >
        <span>Scroll</span>
        <span className="hero-scroll-line" aria-hidden="true" />
      </motion.a>
    </section>
  );
};
