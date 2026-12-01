import React from 'react';
import type { IsoSealType } from '@/lib/site-data';

interface IsoSealProps {
  code: string;
  color: string;
  type: IsoSealType;
}

export function IsoSeal({ code, color, type }: IsoSealProps) {
  const isIATF = code === '16949';
  const prefix = isIATF ? 'IATF' : 'ISO';
  const num = isIATF ? '16949' : code;

  const renderGlyph = () => {
    switch (type) {
      case 'quality':
        return (
          <path
            d="M33 39l4 4 9-10"
            stroke={color}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case 'env':
        return (
          <path
            d="M40 31c-6 0-10 5-10 10 0 5 4 8 10 8 7 0 11-4 11-10 0-4-3-8-11-8zm-5 13c3-3 6-5 9-7"
            stroke={color}
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
          />
        );
      case 'safety':
        return (
          <path
            d="M40 30v18M31 39h18"
            stroke={color}
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        );
      case 'security':
        return (
          <>
            <rect x="33" y="37" width="14" height="11" rx="2" fill={color} />
            <path
              d="M35 37v-4a5 5 0 0110 0v4"
              stroke={color}
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
          </>
        );
      case 'food':
        return (
          <>
            <path
              d="M35 32c0 7 9 16 9 16s9-9 9-16a9 9 0 00-18 0z"
              stroke={color}
              strokeWidth="2"
              fill="none"
            />
            <circle cx="44" cy="32" r="2.5" fill={color} />
          </>
        );
      case 'energy':
        return <path d="M42 29l-7 11h6l-3 10 9-13h-6l4-8z" fill={color} />;
      case 'medical':
        return (
          <path
            d="M30 39h5l3-6 4 12 3-8 3 2h5"
            stroke={color}
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case 'continuity':
        return (
          <path
            d="M33 39a7 7 0 0112-5l-2 2m4-4v5h-5M47 39a7 7 0 01-12 5l2-2m-4 4v-5h5"
            stroke={color}
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
          />
        );
      case 'edu':
        return (
          <path
            d="M31 36l9-4 9 4-9 4-9-4zm4 6v4c0 3 5 5 5 5s5-2 5-5v-4"
            stroke={color}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case 'bribery':
        return (
          <path
            d="M40 30v18M33 34h14M30 42l3-8 3 8a3 3 0 01-6 0zm14 0l3-8 3 8a3 3 0 01-6 0z"
            stroke={color}
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case 'auto':
        return (
          <>
            <circle cx="34" cy="44" r="3" fill={color} />
            <circle cx="46" cy="44" r="3" fill={color} />
            <path
              d="M30 42l3-7h14l3 7h2v3h-24v-3z"
              stroke={color}
              strokeWidth="1.8"
              fill="none"
              strokeLinecap="round"
            />
          </>
        );
      case 'privacy':
        return (
          <path
            d="M40 31s-8 4-8 9c0 5 8 9 8 9s8-4 8-9c0-5-8-9-8-9zm0 6a3 3 0 100 6 3 3 0 000-6z"
            stroke={color}
            strokeWidth="2"
            fill="none"
          />
        );
      case 'welding':
        return (
          <>
            <path
              d="M38 30l4 5-3 2 5 6-6 4 2-5-4-3 5-3-3-6z"
              fill={color}
            />
            <circle cx="40" cy="45" r="1.5" fill="#fff" />
          </>
        );
      case 'ai':
        return (
          <>
            <rect
              x="34"
              y="33"
              width="12"
              height="12"
              rx="2"
              stroke={color}
              strokeWidth="2"
              fill="none"
            />
            <circle cx="40" cy="39" r="2.5" fill={color} />
            <path
              d="M34 36h-3M34 42h-3M46 36h3M46 42h3M37 33v-3M43 33v-3M37 45v3M43 45v3"
              stroke={color}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </>
        );
      default:
        return (
          <path
            d="M33 39l4 4 9-9"
            stroke={color}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        );
    }
  };

  return (
    <div className="iso-seal-box">
      <svg
        viewBox="0 0 80 80"
        width="58"
        height="58"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="40"
          cy="40"
          r="37"
          fill="none"
          stroke={color}
          strokeWidth="1.6"
          opacity="0.4"
          strokeDasharray="3 2"
        />
        <circle
          cx="40"
          cy="40"
          r="34"
          fill={`${color}14`}
          stroke={color}
          strokeWidth="1.5"
        />
        <rect x="23" y="10" width="34" height="13" rx="3" fill={color} />
        <text
          x="40"
          y="20"
          textAnchor="middle"
          fontFamily="Manrope, sans-serif"
          fontWeight="800"
          fontSize="8.5"
          fill="#ffffff"
          letterSpacing="0.8"
        >
          {prefix}
        </text>
        <g>{renderGlyph()}</g>
        <rect x="18" y="52" width="44" height="15" rx="3" fill={color} />
        <text
          x="40"
          y="63.5"
          textAnchor="middle"
          fontFamily="Manrope, sans-serif"
          fontWeight="800"
          fontSize="8.8"
          fill="#ffffff"
          letterSpacing="0.4"
        >
          {num}
        </text>
      </svg>
    </div>
  );
}
