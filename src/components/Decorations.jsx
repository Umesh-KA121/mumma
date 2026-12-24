import React from 'react';

export function HeartIcon({ size = 16, color = 'currentColor', className = '', style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export function SparkleIcon({ size = 18, color = 'currentColor', className = '', style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M12 1.5l2.35 7.15L21.5 11l-7.15 2.35L12 20.5l-2.35-7.15L2.5 11l7.15-2.35L12 1.5z" />
    </svg>
  );
}

export function StarIcon({ size = 20, color = 'currentColor', className = '', style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
    </svg>
  );
}

export function FlowerSticker({ size = 34, petalColor = '#F9E5E4', centerColor = '#8B5458' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <g transform="translate(32 32)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-15"
            rx="8.5"
            ry="13"
            fill={petalColor}
            stroke="rgba(96,27,29,0.2)"
            strokeWidth="1"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="7" fill={centerColor} />
        <circle cx="0" cy="0" r="3" fill="#FEFDF5" />
      </g>
    </svg>
  );
}

export function LilyBlossom({ size = 110 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <g transform="translate(60 60)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M0,0 C-14,-22 -12,-46 0,-54 C12,-46 14,-22 0,0 Z"
            fill="#FDEFEA"
            stroke="#F9E5E4"
            strokeWidth="1.5"
            transform={`rotate(${deg})`}
          />
        ))}
        {[36, 108, 180, 252, 324].map((deg) => (
          <path
            key={deg}
            d="M0,0 C-10,-18 -8,-38 0,-45 C8,-38 10,-18 0,0 Z"
            fill="#F9E5E4"
            opacity="0.92"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="8" fill="#8B5458" />
        <circle cx="0" cy="0" r="4" fill="#FEFDF5" />
      </g>
    </svg>
  );
}

export function EnvelopeSticker({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" fill="#FEFDF5" stroke="#601B1D" strokeWidth="1.7" />
      <path d="M3 6l9 7 9-7" stroke="#601B1D" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12.5" r="2.1" fill="#8B5458" />
    </svg>
  );
}

export function FloatingDecorations({ variant = 'dark' }) {
  const accentColor = variant === 'dark' ? 'rgba(249, 229, 228, 0.28)' : 'rgba(139, 84, 88, 0.2)';
  const heartColor = variant === 'dark' ? 'rgba(253, 239, 234, 0.22)' : 'rgba(96, 27, 29, 0.14)';

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 1,
      }}
    >
      <SparkleIcon
        size={18}
        color={accentColor}
        style={{
          position: 'absolute',
          top: '14%',
          left: '7%',
          animation: 'sparklePulse 3.6s ease-in-out infinite',
        }}
      />
      <HeartIcon
        size={16}
        color={heartColor}
        style={{
          position: 'absolute',
          top: '22%',
          right: '8%',
          animation: 'gentleFloat 5s ease-in-out infinite',
        }}
      />
      <SparkleIcon
        size={14}
        color={accentColor}
        style={{
          position: 'absolute',
          bottom: '22%',
          left: '10%',
          animation: 'sparklePulse 4.2s ease-in-out 0.8s infinite',
        }}
      />
      <HeartIcon
        size={15}
        color={heartColor}
        style={{
          position: 'absolute',
          bottom: '18%',
          right: '11%',
          animation: 'gentleFloat 4.6s ease-in-out 0.5s infinite',
        }}
      />
    </div>
  );
}
