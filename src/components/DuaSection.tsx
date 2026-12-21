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

      <p className="eyebrow">A prayer for the couple</p>

      {/* Strictly espresso brown Arabic dua */}
      <p className="arabic-text dua-arabic">{SACRED_TEXT.duaArabic}</p>

      <p className="dua-transliteration">{SACRED_TEXT.duaTransliteration}</p>

      <div style={{ margin: '1.25rem auto' }}>
        <OrnamentalDivider width={144} />
      </div>

      <p className="dua-meaning">“{SACRED_TEXT.duaMeaning}”</p>
    </motion.div>
  </section>
);
