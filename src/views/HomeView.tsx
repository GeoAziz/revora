import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import {
  REV_CONFIG,
  REV_PRODUCTS,
  REV_REVIEWS,
  VehicleCategory,
} from '../data/revoraData';
import { useStore } from '../context/StoreContext';
import { getFirstAvailableVariant } from '../utils/pricing';
import { ProductCard } from '../components/ProductCard';
import { ShowroomSimulator } from '../components/ShowroomSimulator';

const CATEGORIES: Array<{ key: VehicleCategory | 'all'; label: string }> = [
  { key: 'all', label: 'Featured' },
  { key: 'Hypercar', label: 'Hypercars' },
  { key: 'Supercar', label: 'Supercars' },
  { key: 'JDM', label: 'JDM' },
  { key: 'Muscle', label: 'Muscle' },
  { key: 'Classic & Special', label: 'Classic & Special' },
];

export const HomeView: React.FC = () => {
  const { navigate, formatPrice } = useStore();
  const [selectedCat, setSelectedCat] = useState<VehicleCategory | 'all'>('all');

  const flagship = REV_PRODUCTS.find((p) => p.handle === 'mist-supercar') || REV_PRODUCTS[0];
  const flagshipVariant = getFirstAvailableVariant(flagship);

  const showcaseProducts =
    selectedCat === 'all'
      ? REV_PRODUCTS.slice(0, 6)
      : REV_PRODUCTS.filter((p) => p.category === selectedCat);

  return (
    <div>
      {/* 1. Campaign Hero */}
      <section className="border-b border-[#26262E] py-7 lg:py-14">
        <div className="max-w-[1560px] mx-auto px-3 sm:px-4 md:px-6 xl:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="font-accent text-xs font-bold uppercase tracking-[0.12em] text-[#FF8FA0] mb-3">
                1:24 Die-Cast Scale Models
              </div>
              <h1
                className="font-display font-bold text-white text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.04] tracking-[-0.02em] max-w-[16ch]"
                style={{ textWrap: 'balance' }}
              >
                Exhaust mist. LEDs. Engine sound.
              </h1>
              <p className="text-[#A4A8B4] text-base md:text-[17px] leading-relaxed mt-4 mb-7 max-w-[52ch]">
                Heavy zinc-alloy 1:24 collector cars engineered with a 3 ml ultrasonic cool-water mist tank,
                working LEDs, and authentic engine startup notes. Zero heat, zero residue—built for any desk or shelf.
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/collections/all-models')}
                  className="min-h-[46px] px-6 bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  Shop all {REV_PRODUCTS.length} models
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate(`/products/${flagship.handle}`)}
                  className="min-h-[46px] px-6 bg-[#C8102E] text-white font-semibold text-sm hover:bg-[#E0183A] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  2-Car Bundle · Save 15%
                </button>
              </div>

              {/* Clean unboxed proof line */}
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#A4A8B4]">
                <span className="inline-flex items-center gap-1 text-white font-semibold">
                  <Star className="w-3.5 h-3.5 fill-[#f5b942] text-[#f5b942]" />
                  4.8 average
                </span>
                <span aria-hidden="true">·</span>
                <span>200+ verified collectors</span>
                <span aria-hidden="true">·</span>
                <span>Free tracked worldwide shipping</span>
              </div>
            </motion.div>

            {/* Flagship Interactive Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative">
                <ShowroomSimulator
                  product={flagship}
                  variant={flagshipVariant}
                  compact
                  initialMist
                  initialLeds
                />
                <a
                  href={`#/products/${flagship.handle}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/products/${flagship.handle}`);
                  }}
                  className="flex items-center justify-between gap-4 px-4 py-3 bg-[#141418] border-x border-b border-[#26262E] hover:bg-[#1C1C22] transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <strong className="font-display text-sm sm:text-base text-white truncate">
                        {flagship.title}
                      </strong>
                      <span className="font-accent text-[10px] uppercase tracking-[0.06em] text-[#FF8FA0] shrink-0">
                        Flagship · Save 34%
                      </span>
                    </div>
                    <div className="text-xs text-[#A4A8B4] mt-0.5">
                      {flagshipVariant.finish} · {flagship.specs.weightGrams} g alloy · In stock
                    </div>
                  </div>
                  <div className="text-right font-accent tabular-nums shrink-0">
                    <div className="text-sm sm:text-base font-bold text-white">
                      {formatPrice(REV_CONFIG.unitSaleCad)}
                    </div>
                    <div className="text-xs text-[#A4A8B4] line-through">
                      {formatPrice(REV_CONFIG.unitRegCad)}
                    </div>
                  </div>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Value Strip */}
      <section className="border-b border-[#26262E]">
        <div className="max-w-[1560px] mx-auto px-3 sm:px-4 md:px-6 xl:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="border border-[#26262E] bg-[#0B0B0D] px-4 py-3.5">
              <strong className="block text-sm font-semibold text-white mb-1">
                Buy any 2+, save 15%
              </strong>
              <span className="text-xs text-[#A4A8B4] leading-relaxed">
                Mix any models or finishes —{' '}
                <strong className="text-[#EDEEF1] font-accent tabular-nums">
                  {formatPrice(REV_CONFIG.twoCarDisplayEachCad)}
                </strong>{' '}
                each automatically in cart.
              </span>
            </div>
            <div className="border border-[#26262E] bg-[#0B0B0D] px-4 py-3.5">
              <strong className="block text-sm font-semibold text-white mb-1">
                Free tracked shipping
              </strong>
              <span className="text-xs text-[#A4A8B4] leading-relaxed">
                Ships worldwide in protective collector foam with door-to-door tracking.
              </span>
            </div>
            <div className="border border-[#26262E] bg-[#0B0B0D] px-4 py-3.5">
              <strong className="block text-sm font-semibold text-white mb-1">
                30-day damage guarantee
              </strong>
              <span className="text-xs text-[#A4A8B4] leading-relaxed">
                Arrived with a flaw? Send a photo for a free replacement or full refund.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Collection Grid with Interactive Category Tabs */}
      <section className="py-10 lg:py-12">
        <div className="max-w-[1560px] mx-auto px-3 sm:px-4 md:px-6 xl:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display font-bold text-white text-2xl sm:text-3xl tracking-[-0.015em]">
                Featured models
              </h2>
              <p className="text-sm text-[#A4A8B4] mt-1">
                Every model includes ultrasonic cool-water exhaust mist, LED lights, and engine sound.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/collections/all-models')}
              className="min-h-[42px] px-4 bg-[#141418] border border-[#26262E] hover:border-[#A4A8B4] text-sm font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              View all {REV_PRODUCTS.length}
            </button>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-4 revora-scroll">
            {CATEGORIES.map((cat) => {
              const active = selectedCat === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCat(cat.key)}
                  aria-pressed={active}
                  className={`min-h-[40px] px-3.5 text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1C1C22] border-white text-white'
                      : 'bg-[#0B0B0D] border-[#26262E] text-[#A4A8B4] hover:text-white hover:border-[#3A3A46]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
            {showcaseProducts.map((product, idx) => (
              <ProductCard key={product.handle} product={product} eager={idx < 2} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Engineering Craftsmanship + Verified Collector Reviews */}
      <section className="border-t border-[#26262E] py-10 lg:py-14">
        <div className="max-w-[1560px] mx-auto px-3 sm:px-4 md:px-6 xl:px-8">
          <div className="mb-8">
            <h2 className="font-display font-bold text-white text-2xl sm:text-3xl tracking-[-0.015em]">
              Engineered for the shelf
            </h2>
            <p className="text-sm text-[#A4A8B4] mt-1 max-w-2xl">
              Built from heavy zinc-alloy castings with articulated panels and safe micro-atomizer optics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            <div className="border border-[#26262E] bg-[#0B0B0D] p-5">
              <div className="font-accent text-xs font-bold text-[#FF8FA0] tracking-[0.08em]">
                01. COOL EXHAUST MIST
              </div>
              <h3 className="font-display text-lg font-bold text-white mt-2 mb-2">
                Ultrasonic Tap-Water Vapor
              </h3>
              <p className="text-sm text-[#A4A8B4] leading-relaxed">
                A 3 ml rear reservoir vibrates plain tap water into backlit micro-mist for 30–45 minutes per fill.
                Zero heat, zero odor, completely desk-safe.
              </p>
            </div>
            <div className="border border-[#26262E] bg-[#0B0B0D] p-5">
              <div className="font-accent text-xs font-bold text-[#FF8FA0] tracking-[0.08em]">
                02. DIE-CAST ALLOY
              </div>
              <h3 className="font-display text-lg font-bold text-white mt-2 mb-2">
                Up to 545 g Solid Castings
              </h3>
              <p className="text-sm text-[#A4A8B4] leading-relaxed">
                Opening butterfly, scissor, or gullwing doors, lifting engine covers, steerable front axles,
                and real rubber tread across every 1:24 casting.
              </p>
            </div>
            <div className="border border-[#26262E] bg-[#0B0B0D] p-5">
              <div className="font-accent text-xs font-bold text-[#FF8FA0] tracking-[0.08em]">
                03. LIGHTS &amp; ACOUSTICS
              </div>
              <h3 className="font-display text-lg font-bold text-white mt-2 mb-2">
                3-Mode Display Control
              </h3>
              <p className="text-sm text-[#A4A8B4] leading-relaxed">
                Press the front suspension or steering wheel to fire LED headlights, taillights, and engine revs—or switch
                to silent steady-glow display mode at night.
              </p>
            </div>
          </div>

          {/* Adjacent Collector Reviews */}
          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display font-bold text-white text-xl sm:text-2xl">
                Verified collector reviews
              </h2>
              <div className="text-xs sm:text-sm text-[#A4A8B4] mt-1 flex items-center gap-2">
                <span className="text-[#f5b942] tracking-wider" aria-hidden="true">
                  ★★★★★
                </span>
                <span>4.8 out of 5 · 200+ verified owners worldwide</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/pages/faq')}
              className="min-h-[42px] px-4 bg-[#141418] border border-[#26262E] hover:border-[#A4A8B4] text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Read FAQ
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {REV_REVIEWS.slice(0, 3).map((review) => (
              <div key={review.id} className="border border-[#26262E] bg-[#0B0B0D] p-5 flex flex-col">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#f5b942] tracking-wider" aria-label={`${review.rating} out of 5 stars`}>
                    {'★'.repeat(review.rating)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#4ADE80]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified buyer
                  </span>
                </div>
                <strong className="text-sm text-white mt-2.5">{review.headline}</strong>
                <p className="text-sm text-[#A4A8B4] mt-1.5 leading-relaxed flex-1">“{review.text}”</p>
                <div className="pt-3 mt-4 border-t border-[#26262E] flex items-center justify-between gap-2 text-xs text-[#A4A8B4]">
                  <span>
                    {review.author} · {review.location}
                  </span>
                  <a
                    href={`#/products/${review.modelHandle}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/products/${review.modelHandle}`);
                    }}
                    className="text-white hover:underline underline-offset-4 truncate"
                  >
                    {review.modelTitle.replace('Revora ', '')}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
