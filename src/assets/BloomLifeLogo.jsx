import React from 'react';
import logoImg from './bloomlife-logo.jpg';

export default function BloomLifeLogo({ compact = false }) {
  return (
    <div className="blh-logo" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 1 }}>
      <img
        src={logoImg}
        alt="BloomLife Hospital"
        style={{
          height: compact ? 24 : 28,
          width: 'auto',
          objectFit: 'contain',
          display: 'block',
        }}
      />
      {!compact && (
        <div className="blh-logo-dept" style={{ paddingLeft: 2 }}>
          Urology &amp; Surgeries
        </div>
      )}
    </div>
  );
}
