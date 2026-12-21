import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Share2, Sparkles } from 'lucide-react';

interface AmbientBarProps {
  visible: boolean;
  petalsOn: boolean;
  onTogglePetals: () => void;
  onShare: () => void;
}

export const AmbientBar: React.FC<AmbientBarProps> = ({
  visible,
  petalsOn,
  onTogglePetals,
  onShare,
}) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  if (!visible) return null;

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
      <motion.div
        className="ambient-bar"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          type="button"
          className="ambient-btn"
          aria-pressed={petalsOn}
          aria-label={petalsOn ? 'Pause drifting petals' : 'Play drifting petals'}
          title={petalsOn ? 'Pause petals' : 'Enable petals'}
          onClick={onTogglePetals}
        >
          <Sparkles size={16} strokeWidth={1.6} />
        </button>
        <button
          type="button"
          className="ambient-btn"
          aria-label="Share invitation"
          title="Share invitation"
          onClick={onShare}
        >
          <Share2 size={16} strokeWidth={1.6} />
        </button>
      </motion.div>
    </>
  );
};
