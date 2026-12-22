import React from 'react';
import { FileText, RotateCcw, Share2 } from 'lucide-react';
import { COUPLE } from '../config/wedding';

interface FooterProps {
  onShare: () => void;
  onOpenKeepsake: () => void;
  onReplayEnvelope: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onShare,
  onOpenKeepsake,
  onReplayEnvelope,
}) => (
  <footer className="site-footer">
    <div className="footer-monogram" aria-hidden="true">
      {COUPLE.monogramCompact}
    </div>
    <p className="footer-names">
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
    <p className="footer-meta">
      {COUPLE.dateAnchorShort} · {COUPLE.locationShort}
    </p>

    <div className="footer-actions">
      <button type="button" className="btn btn-primary" onClick={onShare}>
        <Share2 size={15} strokeWidth={1.7} aria-hidden="true" />
        Share invitation
      </button>
      <button type="button" className="btn btn-secondary" onClick={onOpenKeepsake}>
        <FileText size={15} strokeWidth={1.7} aria-hidden="true" />
        Digital card
      </button>
      <button type="button" className="btn btn-ghost" onClick={onReplayEnvelope}>
        <RotateCcw size={14} strokeWidth={1.7} aria-hidden="true" />
        Replay envelope
      </button>
    </div>

    <p className="footer-note">Your presence and duas mean the world to us.</p>
    <p
      style={{
        margin: '0.5rem 0 0',
        fontFamily: 'var(--font-sans)',
        fontSize: '0.68rem',
        letterSpacing: '0.28em',
        color: 'var(--ink-whisper)',
      }}
    >
      07 · 01 · 2027
    </p>
  </footer>
);
