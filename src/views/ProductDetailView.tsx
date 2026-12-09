import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, CheckCircle2, Heart, Minus, Plus, Scale } from 'lucide-react';
import {
  REV_ACCORDIONS,
  REV_CONFIG,
  REV_FAQS,
  REV_PRODUCTS,
  REV_REVIEWS,
} from '../data/revoraData';
import { useStore } from '../context/StoreContext';
import { calcQtyPricingCad, getFirstAvailableVariant, getProductUnitPriceCad } from '../utils/pricing';
import { ProductVisual } from '../components/ProductVisual';
import { ShowroomSimulator } from '../components/ShowroomSimulator';

interface ProductDetailViewProps {
  handle: string;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({ handle }) => {
  const {
    navigate,
    formatPrice,
    addToCart,
    openZoom,
    isInGarage,
    toggleGarage,
    isInCompare,
    toggleCompare,
    products,
    reviews,
  } = useStore();

  const product = useMemo(() => products.find((p) => p.handle === handle), [products, handle]);

  const initialVariantIdx = useMemo(() => {
    if (!product) return 0;
    const avail = product.variants.findIndex((v) => v.available);
    return avail >= 0 ? avail : 0;
  }, [product]);

  const [variantIdx, setVariantIdx] = useState(initialVariantIdx);
  const [qty, setQty] = useState(1);
  const [openAcc, setOpenAcc] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const primaryCtaRef = useRef<HTMLDivElement | null>(null);

  // Sync state when navigating between products
  useEffect(() => {
    setVariantIdx(initialVariantIdx);
    setQty(1);
    setOpenAcc(0);
    setOpenFaq(null);
  }, [handle, initialVariantIdx]);

  // Smart sticky bottom bar observer
  useEffect(() => {
    const el = primaryCtaRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.bottom < 0);
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [handle]);

  if (!product) {
    return (
      <section className="max-w-[760px] mx-auto px-4 py-14">
        <h1 className="font-display text-3xl font-bold text-white mb-3">Model not found</h1>
        <p className="text-[#A4A8B4] mb-6">The collector model you requested could not be found.</p>
        <button
          type="button"
          onClick={() => navigate('/collections/all-models')}
          className="min-h-[44px] px-5 bg-white text-black font-semibold text-sm cursor-pointer"
        >
          Back to All models
        </button>
      </section>
    );
  }

  const variant = product.variants[variantIdx] || product.variants[0];
  const pricing = calcQtyPricingCad(qty);
  const bundleDisplayQty = Math.max(2, qty);
  const bundlePricing = calcQtyPricingCad(bundleDisplayQty);
  const siblings = products.filter((p) => p.handle !== product.handle);
  const saved = isInGarage(product.handle);
  const compared = isInCompare(product.handle);

  const relatedReviews = useMemo(() => {
    const matching = reviews.filter((r) => r.modelHandle === product.handle);
    const others = reviews.filter((r) => r.modelHandle !== product.handle);
    return [...matching, ...others].slice(0, 3);
  }, [product.handle]);

  const cycleVariant = (delta: number) => {
    setVariantIdx((prev) => (prev + delta + product.variants.length) % product.variants.length);
  };

  return (
    <div className="max-w-[1560px] mx-auto px-3 sm:px-4 md:px-6 xl:px-8 pb-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-2 py-3 text-xs text-[#A4A8B4]">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="hover:text-white transition-colors"
        >
          Home
        </a>
        <span aria-hidden="true">/</span>
        <a
          href="#/collections/all-models"
          onClick={(e) => {
            e.preventDefault();
            navigate('/collections/all-models');
          }}
          className="hover:text-white transition-colors"
        >
          All models
        </a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-[#EDEEF1]">
          {product.title}
        </span>
      </nav>

      {/* Main Split: Sticky Gallery Left + Contiguous Purchase Module Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-11 items-start pt-2 pb-10">
        {/* Left Column: Interactive Showroom Gallery */}
        <div className="lg:col-span-6 xl:col-span-7 lg:sticky lg:top-24">
          <ShowroomSimulator
            product={product}
            variant={variant}
            onZoom={() => openZoom(product.handle, variantIdx)}
            onSwipeNext={() => cycleVariant(1)}
            onSwipePrev={() => cycleVariant(-1)}
          />

          {/* Variant Dots & Thumbnails */}
          {product.variants.length > 1 && (
            <div className="mt-3">
              <div className="flex justify-center gap-1.5 mb-2.5 lg:hidden" aria-hidden="true">
                {product.variants.map((vr, i) => (
                  <span
                    key={vr.finish}
                    className={`h-[7px] rounded-full transition-all ${
                      i === variantIdx ? 'w-5 bg-white' : 'w-[7px] bg-[#3A3A46]'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 revora-scroll">
                {product.variants.map((vr, i) => (
                  <button
                    key={vr.finish}
                    type="button"
                    onClick={() => setVariantIdx(i)}
                    aria-label={`View ${vr.finish}${!vr.available ? ' (Sold out)' : ''}`}
                    aria-pressed={i === variantIdx}
                    className={`relative w-16 h-16 shrink-0 border-2 bg-[#141418] overflow-hidden transition-colors cursor-pointer ${
                      i === variantIdx ? 'border-white' : 'border-[#26262E] hover:border-[#A4A8B4]'
                    }`}
                  >
                    <ProductVisual
                      title={product.title}
                      finish={vr.finish}
                      colorHex={vr.colorHex}
                      image={vr.image}
                      missingMedia={vr.missingMedia}
                      thumb
                      sizes="64px"
                    />
                    {!vr.available && (
                      <span className="absolute inset-x-0 bottom-0 bg-black/85 text-[#FF8FA0] font-accent text-[9px] font-bold text-center py-0.5">
                        OUT
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Contiguous Purchase Module */}
        <div className="lg:col-span-6 xl:col-span-5">
          {/* Quiet unboxed series & class metadata */}
          <div className="text-xs text-[#A4A8B4] mb-1.5">
            <span>{product.category}</span>
            <span aria-hidden="true"> · </span>
            <span>{product.seriesCode}</span>
            {variant.id && (
              <>
                <span aria-hidden="true"> · </span>
                <span className="font-accent">{variant.id}</span>
              </>
            )}
          </div>

          <h1 className="font-display font-bold text-white text-[clamp(1.65rem,3.5vw,2.65rem)] leading-[1.08] tracking-[-0.02em]">
            {product.title}
          </h1>

          {/* Pricing Row */}
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 mt-3 font-accent tabular-nums">
            <span className="text-2xl font-bold text-white">{formatPrice(pricing.unitEffective)}</span>
            <span className="text-sm text-[#A4A8B4] line-through">
              {formatPrice(REV_CONFIG.unitRegCad)}
            </span>
            <span className="bg-[#C8102E] text-white text-[11px] font-bold uppercase tracking-[0.06em] px-2 py-0.5">
              Save {pricing.savePct}%
            </span>
          </div>

          {/* Reviews anchor */}
          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('pdp-reviews');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 min-h-[38px] text-xs sm:text-sm text-[#A4A8B4] hover:text-white transition-colors mt-1 cursor-pointer"
          >
            <span className="text-[#f5b942] tracking-wider" aria-hidden="true">
              ★★★★★
            </span>
            <span>
              {product.rating.toFixed(1)} · {product.reviewCount} model reviews (200+ store reviews)
            </span>
          </button>

          <p className="text-sm sm:text-[15px] text-[#EDEEF1]/90 mt-2 leading-relaxed">
            {product.summary}
          </p>

          {/* Key Highlights */}
          <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#A4A8B4]">
            {product.highlights.map((hl, i) => (
              <li key={i} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>

          {/* Finish Selector */}
          <div className="mt-5 pt-4 border-t border-[#26262E]">
            <div className="text-sm flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[#A4A8B4]">Finish: </span>
                <strong className="text-white">{variant.finish}</strong>
                <span className="text-xs text-[#A4A8B4]"> · {variant.paintType}</span>
              </div>
              {!variant.available && (
                <span className="text-xs font-semibold text-[#FF8FA0]">
                  {variant.stockNote || 'Out of stock'}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2 mt-2.5" role="radiogroup" aria-label="Select finish">
              {product.variants.map((vr, i) => {
                const active = i === variantIdx;
                return (
                  <button
                    key={vr.finish}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setVariantIdx(i)}
                    className={`inline-flex items-center gap-2 min-h-[42px] px-3.5 text-xs sm:text-sm border transition-colors cursor-pointer ${
                      active
                        ? 'border-white bg-[#1C1C22] text-white font-semibold'
                        : 'border-[#26262E] bg-[#0B0B0D] text-[#EDEEF1] hover:border-[#A4A8B4]'
                    } ${!vr.available ? 'border-dashed text-[#A4A8B4]' : ''}`}
                  >
                    <span
                      className={`w-3 h-3 rounded-full border border-white/40 shrink-0 ${
                        !vr.available ? 'opacity-45' : ''
                      }`}
                      style={{ backgroundColor: vr.colorHex }}
                      aria-hidden="true"
                    />
                    <span className={!vr.available ? 'line-through' : ''}>{vr.finish}</span>
                    {!vr.available && <span className="text-[11px] text-[#FF8FA0]">Sold out</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bundle & Save Selector */}
          <div className="mt-5">
            <div className="text-sm font-semibold text-white mb-2">Bundle &amp; Save</div>
            <div className="grid gap-2.5">
              <button
                type="button"
                aria-pressed={qty === 1}
                onClick={() => setQty(1)}
                className={`w-full text-left p-3.5 border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  qty === 1
                    ? 'border-white bg-[#1C1C22]'
                    : 'border-[#26262E] bg-[#0B0B0D] hover:border-[#A4A8B4]'
                }`}
              >
                <div>
                  <strong className="text-sm text-white block">1 car</strong>
                  <span className="text-xs text-[#A4A8B4]">Standard single collector model</span>
                </div>
                <strong className="font-accent tabular-nums text-sm text-white">
                  {formatPrice(REV_CONFIG.unitSaleCad)}
                </strong>
              </button>

              <button
                type="button"
                aria-pressed={qty >= 2}
                onClick={() => setQty((prev) => Math.max(2, prev))}
                className={`w-full text-left p-3.5 border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  qty >= 2
                    ? 'border-white bg-[#1C1C22]'
                    : 'border-[#26262E] bg-[#0B0B0D] hover:border-[#A4A8B4]'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <strong className="text-sm text-white">{bundleDisplayQty} cars</strong>
                    <span className="bg-[#C8102E] text-white font-accent text-[10px] font-bold uppercase tracking-[0.06em] px-2 py-0.5">
                      Save 15%
                    </span>
                  </div>
                  <span className="text-xs text-[#A4A8B4] block mt-0.5">
                    {formatPrice(REV_CONFIG.twoCarDisplayEachCad)} each. Mix any 2+ models or finishes.
                  </span>
                </div>
                <div className="text-right font-accent tabular-nums shrink-0">
                  <strong className="text-sm text-white block">
                    {formatPrice(bundlePricing.saleTotal)}
                  </strong>
                  <span className="text-xs text-[#A4A8B4] line-through">
                    {formatPrice(REV_CONFIG.unitSaleCad * bundleDisplayQty)}
                  </span>
                </div>
              </button>
            </div>
          </div>

          <div className="text-xs text-[#A4A8B4] mt-3.5 mb-3">
            Estimated tracked delivery: <strong className="text-white">{product.eta}</strong>
          </div>

          {/* Primary CTA Row */}
          <div ref={primaryCtaRef} className="flex items-stretch gap-2.5">
            <div className="inline-flex items-center border border-[#26262E] bg-[#0B0B0D] shrink-0">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={qty <= 1}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-11 h-12 inline-flex items-center justify-center hover:bg-[#141418] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-9 text-center font-accent font-bold text-sm tabular-nums" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                className="w-11 h-12 inline-flex items-center justify-center hover:bg-[#141418] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={!variant.available}
              onClick={() => addToCart(product.handle, variantIdx, qty)}
              className="flex-1 min-h-[48px] px-4 bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer font-accent tabular-nums"
            >
              {variant.available ? `Buy now — ${formatPrice(pricing.saleTotal)}` : 'Sold out'}
            </button>
          </div>

          {/* Secondary Utility Actions: Garage & Compare */}
          <div className="grid grid-cols-2 gap-2.5 mt-2.5">
            <button
              type="button"
              onClick={() => toggleGarage(product.handle)}
              aria-pressed={saved}
              className={`min-h-[42px] px-3 border text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                saved
                  ? 'border-[#C8102E] bg-[#C8102E]/15 text-white'
                  : 'border-[#26262E] bg-[#0B0B0D] text-[#EDEEF1] hover:border-[#A4A8B4]'
              }`}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-[#C8102E] text-[#C8102E]' : ''}`} />
              {saved ? 'Saved in Garage' : 'Save to Garage'}
            </button>
            <button
              type="button"
              onClick={() => toggleCompare(product.handle)}
              aria-pressed={compared}
              className={`min-h-[42px] px-3 border text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                compared
                  ? 'border-white bg-[#1C1C22] text-white'
                  : 'border-[#26262E] bg-[#0B0B0D] text-[#EDEEF1] hover:border-[#A4A8B4]'
              }`}
            >
              <Scale className="w-4 h-4" />
              {compared ? 'In Compare tray' : 'Compare model'}
            </button>
          </div>

          <p className="text-xs text-[#A4A8B4] mt-3">
            Secure checkout. Pay by card, Apple Pay, Google Pay, or Shop Pay.{' '}
            <a
              href="#/collections/all-models"
              onClick={(e) => {
                e.preventDefault();
                navigate('/collections/all-models');
              }}
              className="underline text-[#EDEEF1] hover:text-white"
            >
              See all models
            </a>
          </p>

          {/* Trust Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-4 pt-4 border-t border-[#26262E] text-xs text-[#A4A8B4] text-center">
            <div className="border border-[#26262E] bg-[#0B0B0D] py-2.5 px-2">Free tracked shipping</div>
            <div className="border border-[#26262E] bg-[#0B0B0D] py-2.5 px-2">30-day damage guarantee</div>
            <div className="border border-[#26262E] bg-[#0B0B0D] py-2.5 px-2">Ships in 3–7 business days</div>
          </div>

          {/* 7 Product Accordions */}
          <div className="border-t border-[#26262E] mt-5">
            {REV_ACCORDIONS.map((acc, idx) => {
              const isOpen = openAcc === idx;
              return (
                <div key={acc.title} className="border-b border-[#26262E]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenAcc(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 min-h-[50px] py-3 text-left text-sm font-semibold text-white cursor-pointer"
                  >
                    <span>{acc.title}</span>
                    <Plus
                      className={`w-4 h-4 text-[#A4A8B4] transition-transform duration-200 ${
                        isOpen ? 'rotate-45 text-white' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 text-sm text-[#A4A8B4] leading-relaxed">{acc.body}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Technical Specification Sheet */}
      <section className="border-t border-[#26262E] py-10">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <h2 className="font-display font-bold text-white text-xl sm:text-2xl">
              Technical specifications
            </h2>
            <p className="text-xs sm:text-sm text-[#A4A8B4] mt-1">{product.specsText}</p>
          </div>
          <span className="font-accent text-xs uppercase tracking-[0.08em] text-[#FF8FA0]">
            {product.specs.scale}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: 'Dimensions', value: product.specs.dimensionsMm },
            { label: 'Alloy Weight', value: `${product.specs.weightGrams} grams` },
            { label: 'Mist Reservoir', value: product.specs.mistCapacity },
            { label: 'Power Source', value: product.specs.powerSource },
            { label: 'Chassis Build', value: product.specs.chassis },
            { label: 'Drive & Steering', value: product.specs.driveSystem },
            { label: 'Trigger System', value: product.specs.triggerMode },
            { label: 'Opening Panels', value: product.specs.openingPanels.join(' · ') },
          ].map((spec) => (
            <div key={spec.label} className="border border-[#26262E] bg-[#0B0B0D] p-4">
              <div className="font-accent text-[11px] uppercase tracking-[0.08em] text-[#A4A8B4]">
                {spec.label}
              </div>
              <div className="text-sm font-semibold text-white mt-1.5 leading-snug">
                {spec.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Flagship V12 Chrome Editorial Breakdown */}
      {product.isV12Chrome && (
        <section className="border-t border-[#26262E] py-10">
          <h2 className="font-display font-bold text-white text-xl sm:text-2xl mb-4">
            The details · A closer look
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border border-[#26262E] bg-[#0B0B0D] p-5">
              <div className="font-accent text-xs font-bold text-[#FF8FA0]">01 EXHAUST</div>
              <h3 className="font-display text-lg font-bold text-white mt-1.5 mb-2">Cool Water Mist</h3>
              <p className="text-sm text-[#A4A8B4] leading-relaxed">
                3 ml ultrasonic vapor tank produces realistic rear exhaust mist for 30–45 minutes per fill.
              </p>
            </div>
            <div className="border border-[#26262E] bg-[#0B0B0D] p-5">
              <div className="font-accent text-xs font-bold text-[#FF8FA0]">02 DETAILS</div>
              <h3 className="font-display text-lg font-bold text-white mt-1.5 mb-2">Die-Cast Alloy</h3>
              <p className="text-sm text-[#A4A8B4] leading-relaxed">
                Opening butterfly doors, front hood, and rear engine cover with steerable front axle.
              </p>
            </div>
            <div className="border border-[#26262E] bg-[#0B0B0D] p-5">
              <div className="font-accent text-xs font-bold text-[#FF8FA0]">03 UNBOXING</div>
              <h3 className="font-display text-lg font-bold text-white mt-1.5 mb-2">Ready to Display</h3>
              <p className="text-sm text-[#A4A8B4] leading-relaxed">
                Includes 1:24 V12 Chrome model, precision water filler bottle, microfiber cloth, and quick-start guide.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Horizontal Cross-Sell Strip */}
      <section className="border-t border-[#26262E] py-10">
        <div className="mb-4">
          <h2 className="font-display font-bold text-white text-xl sm:text-2xl">Add a second model</h2>
          <p className="text-sm text-[#A4A8B4] mt-1">
            Mix any 2 models or finishes and get 15% off automatically ({formatPrice(REV_CONFIG.twoCarDisplayEachCad)} each).
          </p>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-3 snap-x snap-mandatory revora-scroll">
          {siblings.map((sibling) => {
            const sv = getFirstAvailableVariant(sibling);
            return (
              <a
                key={sibling.handle}
                href={`#/products/${sibling.handle}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/products/${sibling.handle}`);
                }}
                className="w-[170px] sm:w-[196px] shrink-0 snap-start border border-[#26262E] bg-[#0B0B0D] hover:border-[#A4A8B4] transition-colors p-2.5 flex flex-col gap-2"
              >
                <div className="aspect-square bg-[#141418] overflow-hidden">
                  <ProductVisual
                    title={sibling.title}
                    finish={sv.finish}
                    colorHex={sv.colorHex}
                    image={sv.image}
                    missingMedia={sv.missingMedia}
                    sizes="190px"
                  />
                </div>
                <div className="text-xs sm:text-sm font-semibold text-white leading-snug line-clamp-2">
                  {sibling.title}
                </div>
                <div className="text-xs font-accent tabular-nums text-[#A4A8B4] mt-auto">
                  {formatPrice(getProductUnitPriceCad(sibling))}
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* PDP FAQ */}
      <section className="border-t border-[#26262E] py-10">
        <h2 className="font-display font-bold text-white text-xl sm:text-2xl mb-4">
          Common questions
        </h2>
        <div className="border-t border-[#26262E]">
          {REV_FAQS.slice(0, 6).map((faq, i) => {
            const open = openFaq === i;
            return (
              <div key={faq.q} className="border-b border-[#26262E]">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenFaq(open ? null : i)}
                  className="w-full flex items-center justify-between gap-4 min-h-[52px] py-3 text-left text-sm sm:text-[15px] font-semibold text-white cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <Plus
                    className={`w-4 h-4 text-[#A4A8B4] transition-transform duration-200 shrink-0 ${
                      open ? 'rotate-45 text-white' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 text-sm text-[#A4A8B4] leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* PDP Reviews */}
      <section id="pdp-reviews" className="border-t border-[#26262E] py-10">
        <h2 className="font-display font-bold text-white text-xl sm:text-2xl mb-4">
          Collector reviews · <span className="text-[#f5b942]">★★★★★</span> {product.rating.toFixed(1)}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {relatedReviews.map((r) => (
            <div key={r.id} className="border border-[#26262E] bg-[#0B0B0D] p-5 flex flex-col">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#f5b942]">{'★'.repeat(r.rating)}</span>
                <span className="inline-flex items-center gap-1 text-[#4ADE80]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified
                </span>
              </div>
              <strong className="text-sm text-white mt-2">{r.headline}</strong>
              <p className="text-sm text-[#A4A8B4] mt-1.5 leading-relaxed flex-1">“{r.text}”</p>
              <div className="text-xs text-[#A4A8B4] pt-3 mt-3 border-t border-[#26262E]">
                {r.author} · {r.finish} · {r.date}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Smart Sticky Bottom Bar */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-0 inset-x-0 z-35 bg-[#0B0B0D]/96 backdrop-blur-md border-t border-[#3A3A46] px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="text-sm font-bold text-white truncate">{product.title}</div>
              <div className="text-xs text-[#A4A8B4] truncate">
                {variant.finish} · {qty} {qty === 1 ? 'car' : 'cars'} ·{' '}
                <strong className="text-white font-accent tabular-nums">
                  {formatPrice(pricing.saleTotal)}
                </strong>
              </div>
            </div>
            <button
              type="button"
              disabled={!variant.available}
              onClick={() => addToCart(product.handle, variantIdx, qty)}
              className="min-h-[42px] px-5 bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] disabled:opacity-50 shrink-0 cursor-pointer whitespace-nowrap"
            >
              {variant.available ? 'Buy now' : 'Sold out'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
