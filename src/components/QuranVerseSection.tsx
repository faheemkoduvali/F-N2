import React from 'react';
import { motion } from 'framer-motion';
import { SACRED_TEXT } from '../config/wedding';
import { OrnamentalDivider } from './OrnamentalDivider';

export const QuranVerseSection: React.FC = () => (
  <section className="verse-section" aria-label="Quranic verse">
    <motion.div
      className="verse-inner"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="verse-quote">“{SACRED_TEXT.quranVerse}”</p>
      <div style={{ margin: '1.15rem auto 0.85rem' }}>
        <OrnamentalDivider width={128} />
      </div>
      <p className="verse-ref">{SACRED_TEXT.quranReference}</p>
    </motion.div>
  </section>
);
