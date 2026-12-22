import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { EVENTS } from '../config/wedding';
import { QrCodeSvg } from './QrCodeSvg';

interface VenueMapSectionProps {
  familyMode: boolean;
  onToast: (message: string) => void;
}

export const VenueMapSection: React.FC<VenueMapSectionProps> = ({
  familyMode,
  onToast,
}) => {
  const [selected, setSelected] = useState<'nikah' | 'reception'>('nikah');
  const [copied, setCopied] = useState(false);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const activeEvent = familyMode && selected === 'reception' ? EVENTS.reception : EVENTS.nikah;

  // Defer Google Maps iframe download until guest scrolls near #venue
  useEffect(() => {
    if (shouldLoadMap) return;
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldLoadMap(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '420px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  const handleCopyAddress = async () => {
    const text =
      activeEvent.id === 'nikah'
        ? `${activeEvent.venue}, Kerala — ${activeEvent.mapsUrl}`
        : `${activeEvent.venue} — ${activeEvent.mapsUrl}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onToast('Location details copied');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onToast('Unable to copy automatically');
    }
  };

  return (
    <section
      ref={sectionRef}
      className="venue-section"
      id="venue"
      aria-label="Venue location and map"
    >
      <motion.div
        className="venue-inner"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">Finding your way</p>
        <h2 className="section-heading">
          {activeEvent.id === 'nikah' ? 'Zawaj Capitol' : 'At Our Home'}
        </h2>
        <p
          style={{
            margin: '0.45rem auto 0',
            color: 'var(--ink-muted)',
            fontSize: '1.08rem',
            fontStyle: 'italic',
          }}
        >
          {activeEvent.id === 'nikah'
            ? 'Kallekkad, Palakkad, Kerala'
            : 'Saturday, 09 January 2027 · From 12:00 noon'}
        </p>

        {familyMode && (
          <div className="venue-tabs" role="tablist" aria-label="Choose venue">
            <button
              type="button"
              role="tab"
              aria-selected={selected === 'nikah'}
              className={`venue-tab ${selected === 'nikah' ? 'venue-tab--active' : ''}`}
              onClick={() => setSelected('nikah')}
            >
              Nikah · Hall
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selected === 'reception'}
              className={`venue-tab ${selected === 'reception' ? 'venue-tab--active' : ''}`}
              onClick={() => setSelected('reception')}
            >
              Reception · Home
            </button>
          </div>
        )}

        <div className="map-frame">
          {activeEvent.embedMapUrl ? (
            <div className="map-viewport">
              <div className="map-fallback-layer" aria-hidden="true">
                <MapPin size={24} strokeWidth={1.4} color="#9c7b45" />
                <span>{activeEvent.venue}</span>
              </div>
              {shouldLoadMap && (
                <iframe
                  title="Map showing Zawaj Capitol, Kallekkad, Palakkad"
                  src={activeEvent.embedMapUrl}
                  className="map-iframe"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              )}
            </div>
          ) : (
            <div className="home-pin-card">
              <QrCodeSvg
                value={activeEvent.mapsUrl}
                color="#4a3326"
                title="Home reception Google Maps QR code"
                className="qr-svg-wrap"
              />
              <p
                style={{
                  margin: '0.2rem 0 0',
                  fontSize: '1.12rem',
                  color: 'var(--ink-espresso)',
                  fontStyle: 'italic',
                }}
              >
                Scan or tap below for exact directions to our home
              </p>
              <a
                href={activeEvent.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ marginTop: '0.4rem' }}
              >
                <MapPin size={15} strokeWidth={1.7} aria-hidden="true" />
                Open home location
              </a>
            </div>
          )}
        </div>

        <div className="venue-meta-bar">
          <a
            href={activeEvent.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <ExternalLink size={15} strokeWidth={1.7} aria-hidden="true" />
            Open in Google Maps
          </a>
          <button type="button" className="btn btn-secondary" onClick={handleCopyAddress}>
            {copied ? (
              <Check size={15} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Copy size={15} strokeWidth={1.7} aria-hidden="true" />
            )}
            {copied ? 'Copied' : 'Copy location'}
          </button>
        </div>
      </motion.div>
    </section>
  );
};
