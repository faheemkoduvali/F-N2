import React, { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vr: number;
  swayPhase: number;
  swayAmp: number;
  opacity: number;
  tint: string;
}

interface PetalCanvasProps {
  active: boolean;
}

const PETAL_TINTS = [
  'rgba(255, 253, 248, 0.88)',
  'rgba(248, 241, 229, 0.82)',
  'rgba(239, 227, 206, 0.72)',
  'rgba(255, 255, 252, 0.76)',
];

/**
 * Lightweight, serene falling ivory jasmine/orchid petals canvas.
 * Automatically honors prefers-reduced-motion.
 */
export const PetalCanvas: React.FC<PetalCanvasProps> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = width < 640 ? 15 : 24;
    const petals: Petal[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height - (idx < 6 ? height * 0.25 : 0),
      vx: (Math.random() - 0.5) * 0.18,
      vy: 0.28 + Math.random() * 0.42,
      size: 5 + Math.random() * 7.5,
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.012,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 0.28 + Math.random() * 0.55,
      opacity: 0.36 + Math.random() * 0.48,
      tint: PETAL_TINTS[Math.floor(Math.random() * PETAL_TINTS.length)],
    }));

    let tick = 0;
    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;

      // Delicate elongated teardrop petal
      const s = p.size;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.85, -s * 0.5, s * 0.72, s * 0.72, 0, s);
      ctx.bezierCurveTo(-s * 0.72, s * 0.72, -s * 0.85, -s * 0.5, 0, -s);
      ctx.fillStyle = p.tint;
      ctx.fill();

      // Whisper-thin warm gold-taupe vein shadow
      ctx.strokeStyle = 'rgba(184, 150, 96, 0.22)';
      ctx.lineWidth = 0.6;
      ctx.stroke();
      ctx.restore();
    };

    const frame = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      for (const p of petals) {
        p.x += p.vx + Math.sin(tick + p.swayPhase) * p.swayAmp;
        p.y += p.vy;
        p.rotation += p.vr;

        if (p.y > height + 24) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 24) p.x = -20;
        if (p.x < -24) p.x = width + 20;

        drawPetal(p);
      }

      rafId = window.requestAnimationFrame(frame);
    };

    window.addEventListener('resize', resize, { passive: true });
    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active]);

  if (!active) return null;
  return <canvas ref={canvasRef} className="petal-canvas" aria-hidden="true" />;
};
