import React from 'react';
import { motion } from 'framer-motion';
import { SACRED_TEXT } from '../config/wedding';
import { CornerFiligree, OrnamentalDivider } from './OrnamentalDivider';

export const DuaSection: React.FC = () => (
  <section className="dua-section" id="dua" aria-label="Wedding prayer">
    <motion.div
      className="dua-frame"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <CornerFiligree className="dua-corner dua-corner--tl" />
      <CornerFiligree className="dua-corner dua-corner--tr" />
      <CornerFiligree className="dua-corner dua-corner--bl" />
      <CornerFiligree className="dua-corner dua-corner--br" />

      {/* Subtle Islamic 8-point geometric star watermark */}
      <svg className="dua-star-watermark" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <rect x="24" y="24" width="72" height="72" stroke="#b89660" strokeWidth="0.8" />
        <rect
          x="24"
          y="24"
          width="72"
          height="72"
          transform="rotate(45 60 60)"
          stroke="#b89660"
          strokeWidth="0.8"
        />
        <circle cx="60" cy="60" r="18" stroke="#b89660" strokeWidth="0.6" />
      </svg>

      <p className="eyebrow" style={{ position: 'relative', zIndex: 1 }}>
        A prayer for the couple
      </p>

      {/* Strictly espresso brown Arabic dua */}
      <p
        className="arabic-text dua-arabic"
        lang="ar"
        dir="rtl"
        style={{ position: 'relative', zIndex: 1 }}
      >
        {SACRED_TEXT.duaArabic}
      </p>

      <p className="dua-transliteration" style={{ position: 'relative', zIndex: 1 }}>
        {SACRED_TEXT.duaTransliteration}
      </p>

      <div style={{ margin: '1.25rem auto', position: 'relative', zIndex: 1 }}>
        <OrnamentalDivider width={144} />
      </div>

      <p className="dua-meaning" style={{ position: 'relative', zIndex: 1 }}>
        “{SACRED_TEXT.duaMeaning}”
      </p>
    </motion.div>
  </section>
);
