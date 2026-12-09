import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Expand, Lightbulb, Volume2, Wind } from 'lucide-react';
import { Product, ProductVariant } from '../data/revoraData';
import { playEngineRev } from '../utils/engineAudio';
import { ProductVisual } from './ProductVisual';

interface ShowroomSimulatorProps {
  product: Product;
  variant: ProductVariant;
  onZoom?: () => void;
  onSwipeNext?: () => void;
  onSwipePrev?: () => void;
  compact?: boolean;
  initialMist?: boolean;
  initialLeds?: boolean;
}

const MIST_PARTICLES = [
  { id: 1, left: '18%', dx: '-18px', delay: '0s', dur: '2.1s', size: 32 },
  { id: 2, left: '24%', dx: '12px', delay: '0.35s', dur: '2.4s', size: 42 },
  { id: 3, left: '30%', dx: '-10px', delay: '0.7s', dur: '2.0s', size: 28 },
  { id: 4, left: '21%', dx: '22px', delay: '1.05s', dur: '2.6s', size: 48 },
  { id: 5, left: '72%', dx: '16px', delay: '0.2s', dur: '2.3s', size: 36 },
  { id: 6, left: '78%', dx: '-14px', delay: '0.85s', dur: '2.5s', size: 44 },
  { id: 7, left: '75%', dx: '26px', delay: '1.35s', dur: '2.2s', size: 34 },
];

export const ShowroomSimulator: React.FC<ShowroomSimulatorProps> = ({
  product,
  variant,
  onZoom,
  onSwipeNext,
  onSwipePrev,
  compact = false,
  initialMist = false,
  initialLeds = false,
}) => {
  const [mistOn, setMistOn] = useState(initialMist);
  const [ledsOn, setLedsOn] = useState(initialLeds);
  const [revving, setRevving] = useState(false);

  const stopAudioRef = useRef<(() => void) | null>(null);
  const revTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    return () => {
      if (stopAudioRef.current) stopAudioRef.current();
      if (revTimerRef.current) window.clearTimeout(revTimerRef.current);
    };
  }, []);

  const triggerRev = () => {
    if (stopAudioRef.current) stopAudioRef.current();
    if (revTimerRef.current) window.clearTimeout(revTimerRef.current);

    setRevving(true);
    setLedsOn(true);
    setMistOn(true);
    stopAudioRef.current = playEngineRev(product.engineProfile);
    revTimerRef.current = window.setTimeout(() => {
      setRevving(false);
    }, 2150);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0 && onSwipeNext) onSwipeNext();
      if (dx > 0 && onSwipePrev) onSwipePrev();
    }
  };

  return (
    <div className="border border-[#26262E] bg-[#0B0B0D] overflow-hidden">
      {/* Main Visual Stage */}
      <div
        className={`relative bg-[#141418] overflow-hidden select-none ${
          compact ? 'aspect-[4/3] lg:aspect-square' : 'aspect-square'
        } ${onZoom ? 'cursor-zoom-in' : ''}`}
        onClick={() => {
          if (onZoom) onZoom();
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        role={onZoom ? 'button' : undefined}
        tabIndex={onZoom ? 0 : undefined}
        aria-label={onZoom ? `Zoom ${product.title} — ${variant.finish}` : undefined}
        onKeyDown={(e) => {
          if (onZoom && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onZoom();
          }
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${product.handle}-${variant.finish}`}
            initial={{ opacity: 0.25, scale: 1.015 }}
            animate={{ opacity: 1, scale: revving ? 1.012 : 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full"
          >
            <ProductVisual
              title={product.title}
              finish={variant.finish}
              colorHex={variant.colorHex}
              image={variant.image}
              missingMedia={variant.missingMedia}
              eager
              sizes={compact ? '(max-width: 1023px) 94vw, 45vw' : '(max-width: 1023px) 94vw, 52vw'}
            />
          </motion.div>
        </AnimatePresence>

        {/* Interactive LED Headlight & Underbody Glow Overlay */}
        <AnimatePresence>
          {ledsOn && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 pointer-events-none"
            >
              {/* Crisp studio rim & headlamp beam bloom */}
              <div
                className="absolute inset-0 mix-blend-screen led-glow-pulse"
                style={{
                  background: `radial-gradient(circle at 22% 68%, ${product.ledAccentHex}55 0%, transparent 34%), radial-gradient(circle at 80% 62%, rgba(255,255,255,0.38) 0%, transparent 30%), radial-gradient(ellipse at 50% 88%, ${product.ledAccentHex}38 0%, transparent 45%)`,
                }}
              />
              {/* Subtle crimson taillight flare */}
              <div
                className="absolute inset-0 mix-blend-screen"
                style={{
                  background:
                    'radial-gradient(circle at 18% 58%, rgba(200,16,46,0.45) 0%, transparent 22%)',
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Cool-Water Exhaust Mist Plume */}
        <AnimatePresence>
          {mistOn && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 pointer-events-none overflow-hidden"
              aria-hidden="true"
            >
              {MIST_PARTICLES.map((p) => (
                <span
                  key={p.id}
                  className="mist-particle absolute bottom-[14%] rounded-full blur-xl"
                  style={
                    {
                      left: p.left,
                      width: `${p.size}px`,
                      height: `${p.size}px`,
                      background: `radial-gradient(circle, rgba(240,246,255,0.72) 0%, ${product.ledAccentHex}35 55%, transparent 100%)`,
                      '--mist-dx': p.dx,
                      '--mist-delay': p.delay,
                      '--mist-dur': p.dur,
                    } as React.CSSProperties
                  }
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Engine Audio Active Acoustic Indicator */}
        <AnimatePresence>
          {revving && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute top-3 left-3 z-20 bg-black/82 backdrop-blur-sm border border-[#3A3A46] px-3 py-1.5 flex items-center gap-2.5 pointer-events-none"
            >
              <div className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
                {[0.5, 1, 0.75, 0.95, 0.45].map((scale, i) => (
                  <motion.span
                    key={i}
                    animate={{ scaleY: [0.25, scale, 0.35, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 0.45, delay: i * 0.06 }}
                    className="w-[3px] h-full bg-[#C8102E] origin-bottom block"
                  />
                ))}
              </div>
              <span className="font-accent text-[11px] uppercase tracking-[0.06em] text-white">
                {product.engineLabel}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Zoom Affordance Hint */}
        {onZoom && (
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 bg-black/80 border border-[#3A3A46] text-white text-xs font-semibold px-2.5 py-1.5 pointer-events-none"
          >
            <Expand className="w-3.5 h-3.5" />
            Zoom
          </span>
        )}
      </div>

      {/* Interactive Hardware Demo Bar */}
      <div className="border-t border-[#26262E] bg-[#0B0B0D] px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-[#A4A8B4] font-medium">
          Interactive preview
        </span>
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => setMistOn((v) => !v)}
            aria-pressed={mistOn}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-2.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              mistOn
                ? 'bg-[#1C1C22] border-white text-white'
                : 'bg-[#141418] border-[#26262E] text-[#A4A8B4] hover:text-white hover:border-[#3A3A46]'
            }`}
          >
            <Wind className="w-3.5 h-3.5" />
            {mistOn ? 'Mist on' : 'Mist'}
          </button>

          <button
            type="button"
            onClick={() => setLedsOn((v) => !v)}
            aria-pressed={ledsOn}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-2.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              ledsOn
                ? 'bg-[#1C1C22] border-white text-white'
                : 'bg-[#141418] border-[#26262E] text-[#A4A8B4] hover:text-white hover:border-[#3A3A46]'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5" />
            {ledsOn ? 'LEDs on' : 'LEDs'}
          </button>

          <button
            type="button"
            onClick={triggerRev}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              revving
                ? 'bg-[#C8102E] border-[#C8102E] text-white'
                : 'bg-[#141418] border-[#26262E] text-[#EDEEF1] hover:border-white'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            {revving ? 'Revving...' : 'Rev engine'}
          </button>
        </div>
      </div>
    </div>
  );
};
