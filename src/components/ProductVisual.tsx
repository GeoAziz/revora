import React, { useEffect, useState } from 'react';
import { shopifySrc, shopifySrcSet } from '../utils/pricing';

interface ProductVisualProps {
  title: string;
  finish: string;
  colorHex: string;
  image?: string;
  missingMedia?: boolean;
  eager?: boolean;
  thumb?: boolean;
  contain?: boolean;
  sizes?: string;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  title,
  finish,
  colorHex,
  image,
  missingMedia,
  eager = false,
  thumb = false,
  contain = false,
  sizes = '(max-width: 767px) 46vw, (max-width: 1023px) 30vw, 22vw',
  className = '',
}) => {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [image]);

  if (image && !missingMedia && !errored) {
    const fallbackSrc = shopifySrc(image, thumb ? 200 : eager ? 900 : 600);
    const srcSet = shopifySrcSet(image, thumb);

    return (
      <img
        src={fallbackSrc}
        srcSet={srcSet || undefined}
        sizes={sizes}
        alt={`${title} — ${finish}`}
        width={600}
        height={600}
        decoding="async"
        loading={eager ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setErrored(true)}
        className={`w-full h-full ${contain ? 'object-contain' : 'object-cover'} ${className}`}
      />
    );
  }

  // Bespoke Dark Studio Die-Cast Vector Fallback (e.g. Orange Track Hypercar or load error)
  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center p-4 text-center relative overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 42%, ${colorHex}26 0%, #141418 52%, #08080a 100%)`,
        borderBottom: `3px solid ${colorHex}`,
      }}
    >
      {/* Subtle studio floor reflection grid */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/3 opacity-25 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(255,255,255,0.08) 0%, transparent 100%)',
        }}
      />
      <svg
        viewBox="0 0 180 78"
        className={thumb ? 'w-11 h-auto' : 'w-32 sm:w-40 h-auto mb-2.5 drop-shadow-[0_12px_20px_rgba(0,0,0,0.85)]'}
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`body-${finish.replace(/\s+/g, '')}`} x1="0" y1="0" x2="180" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={colorHex} stopOpacity="0.95" />
            <stop offset="55%" stopColor={colorHex} stopOpacity="0.55" />
            <stop offset="100%" stopColor="#121216" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        {/* Rear wing */}
        <path d="M20 34L30 22H42L36 34" stroke={colorHex} strokeWidth="2.5" />
        <path d="M16 22H44" stroke="#EDEEF1" strokeWidth="2.5" strokeLinecap="round" />
        {/* Aero hypercar body */}
        <path
          d="M16 54L24 38L58 26L106 25L146 39L168 44L165 56H16V54Z"
          fill={`url(#body-${finish.replace(/\s+/g, '')})`}
          stroke="#EDEEF1"
          strokeOpacity="0.85"
          strokeWidth="1.8"
        />
        {/* Cockpit glass */}
        <path d="M62 29L102 28L124 39H54L62 29Z" fill="#09090b" stroke="#a4a8b4" strokeWidth="1.2" />
        {/* Headlight & Taillight accents */}
        <path d="M150 42L164 44" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M18 44L27 42" stroke="#C8102E" strokeWidth="2.8" strokeLinecap="round" />
        {/* Wheels */}
        <circle cx="46" cy="56" r="13" fill="#0b0b0d" stroke="#EDEEF1" strokeWidth="2.2" />
        <circle cx="46" cy="56" r="6" fill="none" stroke={colorHex} strokeWidth="1.8" />
        <circle cx="136" cy="56" r="13" fill="#0b0b0d" stroke="#EDEEF1" strokeWidth="2.2" />
        <circle cx="136" cy="56" r="6" fill="none" stroke={colorHex} strokeWidth="1.8" />
      </svg>
      {!thumb && (
        <div className="relative z-10">
          <div className="font-accent text-[11px] uppercase tracking-[0.12em] text-white/90">
            {finish} · 1:24 Studio Spec
          </div>
          <div className="text-[11px] text-[#A4A8B4] mt-0.5">
            {missingMedia ? 'Studio photography incoming' : title}
          </div>
        </div>
      )}
    </div>
  );
};
