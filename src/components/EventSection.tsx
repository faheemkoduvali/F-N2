import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarPlus, ChevronDown, Download, ExternalLink, MapPin } from 'lucide-react';
import { EVENTS, WeddingEventConfig } from '../config/wedding';
import { buildGoogleCalendarUrl, downloadICS } from '../utils/calendar';
import { OrnamentalDivider } from './OrnamentalDivider';
import { QrCodeSvg } from './QrCodeSvg';

interface EventSectionProps {
  familyMode: boolean;
  onInspectQr: (event: WeddingEventConfig) => void;
  onToast: (message: string) => void;
}

interface EventCardProps {
  event: WeddingEventConfig;
  watermarkSrc: string;
  onInspectQr: (event: WeddingEventConfig) => void;
  onToast: (message: string) => void;
  index: number;
}

const EventCard: React.FC<EventCardProps> = ({
  event,
  watermarkSrc,
  onInspectQr,
  onToast,
  index,
}) => {
  const [calOpen, setCalOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!calOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setCalOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCalOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [calOpen]);

  const handleICS = () => {
    downloadICS(event);
    setCalOpen(false);
    onToast('Calendar invite downloaded (.ics)');
  };

  return (
    <motion.article
      className="event-card"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.85, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
    >
      <img
        src={watermarkSrc}
        alt=""
        className={`event-card-watermark ${
          event.id === 'nikah' ? 'event-card-watermark--bl' : 'event-card-watermark--tr'
        }`}
        aria-hidden="true"
      />

      <span className="event-card-eyebrow">{event.eyebrow}</span>
      <h3 className="event-card-title">{event.title}</h3>
      <p className="event-card-copy">{event.cardInviteLine}</p>

      <div style={{ margin: '1rem 0 0.85rem' }}>
        <OrnamentalDivider width={148} />
      </div>

      <div className="event-details-stack">
        <p className="event-time">{event.timeDisplay}</p>
        <p className="event-date">{event.dateDisplay}</p>
        <p className="event-venue">{event.venue}</p>
        {event.isTentative && (
          <p className="event-tentative-note">We would love to host you</p>
        )}
      </div>

      <button
        type="button"
        className="qr-trigger"
        onClick={() => onInspectQr(event)}
        aria-label={`Enlarge location QR code for ${event.title}`}
      >
        <QrCodeSvg
          value={event.mapsUrl}
          color="#4a3326"
          title={`${event.title} location QR code`}
          className="qr-svg-wrap"
        />
        <span className="qr-caption">{event.qrLabel}</span>
      </button>

      <div className="event-actions">
        <a
          href={event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          <MapPin size={15} strokeWidth={1.7} aria-hidden="true" />
          Get directions
        </a>

        <div className="calendar-menu-wrap" ref={menuRef}>
          <button
            type="button"
            className="btn btn-secondary"
            aria-expanded={calOpen}
            aria-haspopup="menu"
            onClick={() => setCalOpen((open) => !open)}
          >
            <CalendarPlus size={15} strokeWidth={1.7} aria-hidden="true" />
            Add to calendar
            <ChevronDown
              size={14}
              strokeWidth={1.8}
              aria-hidden="true"
              style={{
                transform: calOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease',
              }}
            />
          </button>

          <AnimatePresence>
            {calOpen && (
              <motion.div
                className="calendar-popover"
                role="menu"
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                <a
                  href={buildGoogleCalendarUrl(event)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="calendar-option"
                  role="menuitem"
                  onClick={() => setCalOpen(false)}
                >
                  <ExternalLink size={16} strokeWidth={1.7} aria-hidden="true" />
                  <span>
                    Google Calendar
                    <small>Opens in browser or app</small>
                  </span>
                </a>
                <button
                  type="button"
                  className="calendar-option"
                  role="menuitem"
                  onClick={handleICS}
                >
                  <Download size={16} strokeWidth={1.7} aria-hidden="true" />
                  <span>
                    Apple / Outlook (.ics)
                    <small>Includes 3-hour reminder</small>
                  </span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  );
};

export const EventSection: React.FC<EventSectionProps> = ({
  familyMode,
  onInspectQr,
  onToast,
}) => {
  const list = familyMode ? [EVENTS.nikah, EVENTS.reception] : [EVENTS.nikah];

  return (
    <section className="events-section" id="details" aria-label="Wedding event details">
      <motion.div
        className="events-header"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">{familyMode ? 'Two gatherings' : 'Event details'}</p>
        <h2 className="section-heading">
          {familyMode ? 'The Nikah & Reception' : 'The Nikah Ceremony'}
        </h2>
      </motion.div>

        <div className={`events-grid ${familyMode ? 'events-grid--double' : ''}`}>
          {list.map((event, index) => (
            <EventCard
              key={event.id}
              event={event}
              watermarkSrc={
                event.id === 'nikah' ? '/images/orchid-corner.webp' : '/images/jasmine-corner.webp'
              }
              onInspectQr={onInspectQr}
              onToast={onToast}
              index={index}
            />
          ))}
        </div>

        {/* Minimalist event programme strip */}
        <motion.div
          className="programme-strip"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Event programme"
        >
          <p className="eyebrow" style={{ marginBottom: '1rem' }}>
            Programme
          </p>
          <div className="programme-list">
            <div className="programme-row">
              <span className="programme-time">11:30 AM</span>
              <span className="programme-dot" aria-hidden="true" />
              <span className="programme-label">Nikah Ceremony · Zawaj Capitol</span>
            </div>
            <div className="programme-row">
              <span className="programme-time">12:30 PM</span>
              <span className="programme-dot" aria-hidden="true" />
              <span className="programme-label">Duas &amp; Blessings</span>
            </div>
            {familyMode && (
              <div className="programme-row">
                <span className="programme-time">Sat · 12 PM</span>
                <span className="programme-dot" aria-hidden="true" />
                <span className="programme-label">Home Reception · At our home</span>
              </div>
            )}
          </div>
        </motion.div>
    </section>
  );
};
