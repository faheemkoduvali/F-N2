import React, { useEffect, useState } from 'react';

interface QrCodeSvgProps {
  value: string;
  color?: string;
  title?: string;
  className?: string;
}

/**
 * Dynamically imports qrcode only when rendered so the initial
 * envelope screen loads as fast as possible.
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
    import('qrcode')
      .then((mod) =>
        mod.default.toString(value, {
          type: 'svg',
          margin: 0,
          errorCorrectionLevel: 'M',
          color: {
            dark: color,
            light: '#00000000',
          },
        })
      )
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
