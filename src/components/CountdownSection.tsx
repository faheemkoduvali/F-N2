import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { EVENTS } from '../config/wedding';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  phase: 'upcoming' | 'happening' | 'past';
}

function computeCountdown(startMs: number, endMs: number): CountdownParts {
  const now = Date.now();
  if (now >= startMs && now <= endMs) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, phase: 'happening' };
  }

  const diff = now < startMs ? startMs - now : now - endMs;
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    phase: now < startMs ? 'upcoming' : 'past',
  };
}

const pad2 = (value: number) => String(value).padStart(2, '0');

export const CountdownSection: React.FC = () => {
  const targetStart = useMemo(() => new Date(EVENTS.nikah.startISO).getTime(), []);
  const targetEnd = useMemo(() => new Date(EVENTS.nikah.endISO).getTime(), []);

  const [parts, setParts] = useState<CountdownParts>(() =>
    computeCountdown(targetStart, targetEnd)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setParts(computeCountdown(targetStart, targetEnd));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetStart, targetEnd]);

  const cells = [
    { label: 'Days', value: String(parts.days).padStart(2, '0') },
    { label: 'Hours', value: pad2(parts.hours) },
    { label: 'Minutes', value: pad2(parts.minutes) },
    { label: 'Seconds', value: pad2(parts.seconds) },
  ];

  return (
    <section className="countdown-section" id="countdown" aria-label="Countdown to the Nikah">
      <motion.div
        className="countdown-inner"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">
          {parts.phase === 'upcoming'
            ? 'Counting the days'
            : parts.phase === 'happening'
              ? 'Today is the day'
              : 'Alhamdulillah'}
        </p>
        <h2 className="section-heading">
          {parts.phase === 'upcoming'
            ? 'Until the blessed union'
            : parts.phase === 'happening'
              ? 'Celebrating the Nikah'
              : 'Joined in goodness'}
        </h2>
        <p className="countdown-subtitle">
          {parts.phase === 'upcoming'
            ? 'InshaAllah, on Thursday, 07 January 2027 at 11:30 AM IST'
            : parts.phase === 'happening'
              ? 'Please keep Faheem & Nihala in your prayers today.'
              : 'Days since Faheem & Nihala began their journey together'}
        </p>

        {parts.phase === 'happening' ? (
          <div className="countdown-status-banner">
            The Nikah ceremony is taking place now at Zawaj Capitol, Palakkad.
          </div>
        ) : (
          <div className="countdown-grid" role="timer" aria-live="off">
            {cells.map((cell) => (
              <div className="countdown-cell" key={cell.label}>
                <span className="countdown-value">{cell.value}</span>
                <span className="countdown-label">{cell.label}</span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
};
