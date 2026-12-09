import React from 'react';
import { CountryCode } from '../data/revoraData';

export const CurrencyFlag: React.FC<{ code: CountryCode; className?: string }> = ({ code, className = '' }) => {
  return (
    <span
      className={`inline-block w-5 h-[14px] overflow-hidden border border-white/20 rounded-[2px] shrink-0 ${className}`}
      aria-hidden="true"
    >
      {code === 'CA' && (
        <svg viewBox="0 0 24 16" className="w-full h-full block">
          <rect width="24" height="16" fill="#fff" />
          <path fill="#d80621" d="M0 0h7v16H0zm17 0h7v16h-7z" />
          <path
            fill="#d80621"
            d="m12 2 1.2 2.1 1.7-1 .3 2 2-.4-1.6 3.2 2.2 1.4-3 .3.3 2.4h-2.2v2h-1.8v-2h-2.2l.3-2.4-3-.3 2.2-1.4-1.6-3.2 2 .4.3-2 1.7 1z"
          />
        </svg>
      )}
      {code === 'US' && (
        <svg viewBox="0 0 24 16" className="w-full h-full block">
          <rect width="24" height="16" fill="#fff" />
          <path fill="#b22234" d="M0 0h24v2H0zm0 4h24v2H0zm0 4h24v2H0zm0 4h24v2H0z" />
          <path fill="#3c3b6e" d="M0 0h11v9H0z" />
          <g fill="#fff">
            <circle cx="2" cy="2" r=".55" />
            <circle cx="5" cy="2" r=".55" />
            <circle cx="8" cy="2" r=".55" />
            <circle cx="3.5" cy="4.3" r=".55" />
            <circle cx="6.5" cy="4.3" r=".55" />
            <circle cx="2" cy="6.6" r=".55" />
            <circle cx="5" cy="6.6" r=".55" />
            <circle cx="8" cy="6.6" r=".55" />
          </g>
        </svg>
      )}
      {code === 'GB' && (
        <svg viewBox="0 0 24 16" className="w-full h-full block">
          <rect width="24" height="16" fill="#012169" />
          <path stroke="#fff" strokeWidth="4" d="m0 0 24 16M24 0 0 16" />
          <path stroke="#c8102e" strokeWidth="1.5" d="m0 0 24 16M24 0 0 16" />
          <path stroke="#fff" strokeWidth="6" d="M12 0v16M0 8h24" />
          <path stroke="#c8102e" strokeWidth="3" d="M12 0v16M0 8h24" />
        </svg>
      )}
      {code === 'EU' && (
        <svg viewBox="0 0 24 16" className="w-full h-full block">
          <rect width="24" height="16" fill="#003399" />
          <g fill="#ffcc00">
            <circle cx="12" cy="3" r=".65" />
            <circle cx="14.8" cy="3.8" r=".65" />
            <circle cx="16" cy="6.4" r=".65" />
            <circle cx="15.2" cy="9.3" r=".65" />
            <circle cx="12" cy="10.5" r=".65" />
            <circle cx="8.8" cy="9.3" r=".65" />
            <circle cx="8" cy="6.4" r=".65" />
            <circle cx="9.2" cy="3.8" r=".65" />
          </g>
        </svg>
      )}
      {code === 'AU' && (
        <svg viewBox="0 0 24 16" className="w-full h-full block">
          <rect width="24" height="16" fill="#012169" />
          <path fill="#fff" d="m0 0 12 8M12 0 0 8" />
          <path stroke="#c8102e" strokeWidth=".8" d="m0 0 12 8M12 0 0 8" />
          <path stroke="#fff" strokeWidth="2.8" d="M6 0v8M0 4h12" />
          <path stroke="#c8102e" strokeWidth="1.2" d="M6 0v8M0 4h12" />
          <g fill="#fff">
            <circle cx="18" cy="3" r=".7" />
            <circle cx="15" cy="8" r=".65" />
            <circle cx="21" cy="8" r=".65" />
            <circle cx="18" cy="12.5" r=".65" />
          </g>
        </svg>
      )}
      {code === 'JP' && (
        <svg viewBox="0 0 24 16" className="w-full h-full block">
          <rect width="24" height="16" fill="#fff" />
          <circle cx="12" cy="8" r="4.5" fill="#bc002d" />
        </svg>
      )}
    </span>
  );
};
