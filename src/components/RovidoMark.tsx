import React from 'react';

export function RovidoMark({ size = 34, darkText = true }: { size?: number; darkText?: boolean }) {
  const height = Math.max(26, Math.round(size * 0.95));
  return (
    <span className="brand-lockup">
      <img
        src={darkText ? '/logo-dark.png' : '/logo-white.png'}
        alt="Rovido"
        style={{
          height,
          width: 'auto',
          display: 'block',
          objectFit: 'contain',
        }}
      />
    </span>
  );
}
