import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import { COUPLE, EVENTS, SACRED_TEXT } from '../config/wedding';
import { OrnamentalDivider } from './OrnamentalDivider';
import { QrCodeSvg } from './QrCodeSvg';

interface KeepsakeCardModalProps {
  open: boolean;
  familyMode: boolean;
  onClose: () => void;
}

/**
 * Clean flat ivory keepsake card matching the Canva cards' serene proportions,
 * styled with @media print so guests can save a pristine PDF or print copy.
 */
export const KeepsakeCardModal: React.FC<KeepsakeCardModalProps> = ({
  open,
  familyMode,
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const activeEvent = EVENTS.nikah;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Digital keepsake invitation card"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel modal-panel--keepsake"
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close keepsake card"
            >
              <X size={18} strokeWidth={1.6} />
            </button>

            <div className="keepsake-card">
              <img src="/images/jasmine-corner.webp" alt="" loading="lazy" className="keepsake-corner-tl" aria-hidden="true" />
              <img src="/images/orchid-corner.webp" alt="" loading="lazy" className="keepsake-corner-bl" aria-hidden="true" />

              <div className="keepsake-inner">
                <div>
                  <p
                    className="arabic-text"
                    lang="ar"
                    dir="rtl"
                    style={{ margin: '0.2rem 0 0.7rem', fontSize: 'clamp(1.35rem, 4.2vw, 1.85rem)', lineHeight: 1.5 }}
                  >
                    {SACRED_TEXT.bismillahArabic}
                  </p>
                  <p
                    style={{
                      margin: '0 auto',
                      maxWidth: '30ch',
                      fontSize: 'clamp(0.76rem, 2.2vw, 0.92rem)',
                      fontStyle: 'italic',
                      lineHeight: 1.55,
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {SACRED_TEXT.invitationText}
                  </p>
                </div>

                <div style={{ margin: '0.5rem 0' }}>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-script)',
                      fontSize: 'clamp(2.3rem, 7vw, 3.2rem)',
                      lineHeight: 1.1,
                      color: 'var(--ink-espresso)',
                    }}
                  >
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
                  </p>
                  <div style={{ margin: '0.55rem auto 0.65rem' }}>
                    <OrnamentalDivider width={128} />
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontWeight: 600,
                      fontSize: 'clamp(0.9rem, 2.6vw, 1.1rem)',
                      color: 'var(--ink-espresso)',
                    }}
                  >
                    {activeEvent.timeDisplay}
                  </p>
                  <p
                    style={{
                      margin: '0.22rem 0 0',
                      fontSize: 'clamp(0.7rem, 1.9vw, 0.84rem)',
                      letterSpacing: '0.18em',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {activeEvent.dateDisplay}
                  </p>
                  <p
                    style={{
                      margin: '0.22rem 0 0',
                      fontSize: 'clamp(0.8rem, 2.1vw, 0.95rem)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {activeEvent.venue}
                  </p>
                  {familyMode && (
                    <p
                      style={{
                        margin: '0.45rem 0 0',
                        fontSize: '0.78rem',
                        fontStyle: 'italic',
                        color: 'var(--gold-deep)',
                      }}
                    >
                      Reception: Sat, 09 Jan 2027 · From 12:00 noon · At our home
                    </p>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
                  <QrCodeSvg
                    value={activeEvent.mapsUrl}
                    color="#4a3326"
                    title="Nikah venue QR code"
                    className="qr-svg-wrap--keepsake"
                  />
                  <span className="qr-caption" style={{ fontSize: '0.74rem' }}>
                    Scan for location
                  </span>
                </div>

                <div>
                  <p
                    className="arabic-text"
                    lang="ar"
                    dir="rtl"
                    style={{
                      margin: '0 0 0.25rem',
                      fontSize: 'clamp(0.96rem, 2.9vw, 1.24rem)',
                      lineHeight: 1.65,
                    }}
                  >
                    {SACRED_TEXT.duaArabic}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 'clamp(0.64rem, 1.7vw, 0.74rem)',
                      fontStyle: 'italic',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {SACRED_TEXT.duaTransliteration}
                  </p>
                </div>
              </div>
            </div>

            <div
              className="keepsake-toolbar"
              style={{
                marginTop: '1rem',
                display: 'flex',
                justifyContent: 'center',
                gap: '0.65rem',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => window.print()}
              >
                <Printer size={15} strokeWidth={1.7} aria-hidden="true" />
                Print / Save PDF
              </button>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
