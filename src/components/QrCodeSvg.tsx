import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface QrCodeSvgProps {
  value: string;
  color?: string;
  title?: string;
  className?: string;
}

/**
 * Generates an exact vector SVG QR code locally with zero background,
 * rendered in #4a3326 espresso brown to match the wedding cards.
 */
export const QrCodeSvg: React.FC<QrCodeSvgProps> = ({
  value,
  color = '#4a3326',
  title = 'Location QR code',
  className = '',
}) => {
  const [svgMarkup, setSvgMarkup] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toString(value, {
      type: 'svg',
      margin: 0,
      errorCorrectionLevel: 'M',
      color: {
        dark: color,
        light: '#00000000',
      },
    })
      .then((markup) => {
        if (active) setSvgMarkup(markup);
      })
      .catch(() => {
        if (active) setSvgMarkup('');
      });

    return () => {
      active = false;
    };
  }, [value, color]);

  if (!svgMarkup) {
    return <span className={className} aria-label={title} />;
  }

  return (
    <span
      className={className}
      role="img"
      aria-label={title}
      dangerouslySetInnerHTML={{ __html: svgMarkup }}
    />
  );
};
