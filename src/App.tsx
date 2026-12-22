import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { SHARE_META, WeddingEventConfig } from './config/wedding';
import { useFamilyMode } from './hooks/useFamilyMode';
import { AmbientBar } from './components/AmbientBar';
import { ArchHero } from './components/ArchHero';
import { CountdownSection } from './components/CountdownSection';
import { DuaSection } from './components/DuaSection';
import { EventSection } from './components/EventSection';
import { Footer } from './components/Footer';
import { PetalCanvas } from './components/PetalCanvas';
import { QrCodeSvg } from './components/QrCodeSvg';
import { QuranVerseSection } from './components/QuranVerseSection';
import { VenueMapSection } from './components/VenueMapSection';
import { WaxSealEnvelope } from './components/WaxSealEnvelope';

const KeepsakeCardModal = lazy(() =>
  import('./components/KeepsakeCardModal').then((m) => ({ default: m.KeepsakeCardModal }))
);

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const listener = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  return reduced;
}

export const App: React.FC = () => {
  const familyMode = useFamilyMode();
  const reducedMotion = usePrefersReducedMotion();

  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [petalsOn, setPetalsOn] = useState(true);
  const [qrEvent, setQrEvent] = useState<WeddingEventConfig | null>(null);
  const [keepsakeOpen, setKeepsakeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Lock page scrolling behind the wax-seal envelope
  useEffect(() => {
    if (!envelopeOpen) {
      document.body.classList.add('envelope-locked');
    } else {
      document.body.classList.remove('envelope-locked');
    }
    return () => {
      document.body.classList.remove('envelope-locked');
    };
  }, [envelopeOpen]);

  // Update document title softly on /family route
  useEffect(() => {
    document.title = familyMode ? SHARE_META.familyTitle : SHARE_META.title;
  }, [familyMode]);

  // Close QR modal on Escape
  useEffect(() => {
    if (!qrEvent) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQrEvent(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [qrEvent]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === message ? null : curr));
    }, 2600);
  }, []);

  const handleShare = useCallback(async () => {
    const shareUrl = window.location.href;
    const title = familyMode ? SHARE_META.familyTitle : SHARE_META.title;
    const text = familyMode ? SHARE_META.familyText : SHARE_META.text;

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: shareUrl });
        return;
      } catch (err) {
        if ((err as DOMException)?.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Invitation link copied');
    } catch {
      showToast('Share link ready in your address bar');
    }
  }, [familyMode, showToast]);

  const handleReplayEnvelope = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setEnvelopeOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="paper-grain" aria-hidden="true" />
      <PetalCanvas active={petalsOn && !reducedMotion} />

      <AmbientBar
        visible={envelopeOpen}
        petalsOn={petalsOn}
        onTogglePetals={() => setPetalsOn((prev) => !prev)}
        onShare={handleShare}
      />

      <AnimatePresence>
        {!envelopeOpen && (
          <WaxSealEnvelope
            key="wax-envelope"
            reducedMotion={reducedMotion}
            onOpened={() => setEnvelopeOpen(true)}
          />
        )}
      </AnimatePresence>

      <main className="invitation-shell" aria-hidden={!envelopeOpen}>
        <ArchHero
          familyMode={familyMode}
          revealed={envelopeOpen}
          reducedMotion={reducedMotion}
        />
        <CountdownSection />
        <QuranVerseSection />
        <EventSection
          familyMode={familyMode}
          onInspectQr={setQrEvent}
          onToast={showToast}
        />
        <VenueMapSection familyMode={familyMode} onToast={showToast} />
        <DuaSection />
        <Footer
          onShare={handleShare}
          onOpenKeepsake={() => setKeepsakeOpen(true)}
          onReplayEnvelope={handleReplayEnvelope}
        />
      </main>

      {/* Enlarged Vector QR Modal for easy scanning */}
      <AnimatePresence>
        {qrEvent && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${qrEvent.title} location QR code`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setQrEvent(null)}
          >
            <motion.div
              className="modal-panel"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => setQrEvent(null)}
                aria-label="Close QR dialog"
              >
                <X size={18} strokeWidth={1.6} />
              </button>

              <p className="eyebrow">{qrEvent.title}</p>
              <p
                style={{
                  margin: '0.4rem 0 0',
                  fontSize: '1.12rem',
                  color: 'var(--ink-espresso)',
                }}
              >
                {qrEvent.venue}
              </p>

              <div className="qr-modal-svg">
                <QrCodeSvg
                  value={qrEvent.mapsUrl}
                  color="#4a3326"
                  title={`${qrEvent.title} Google Maps QR code`}
                />
              </div>

              <p
                style={{
                  margin: '0 0 1.25rem',
                  fontSize: '0.94rem',
                  fontStyle: 'italic',
                  color: 'var(--ink-muted)',
                }}
              >
                Point your phone camera to open directions in Google Maps
              </p>

              <a
                href={qrEvent.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <ExternalLink size={15} strokeWidth={1.7} aria-hidden="true" />
                Open in Google Maps
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Printable Keepsake Digital Card Modal (lazy-loaded on click) */}
      <Suspense fallback={null}>
        <KeepsakeCardModal
          open={keepsakeOpen}
          familyMode={familyMode}
          onClose={() => setKeepsakeOpen(false)}
        />
      </Suspense>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            className="toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
};

export default App;
