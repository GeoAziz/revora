import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Scale,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  REV_CONFIG,
  REV_CURRENCIES,
  REV_PRODUCTS,
  VehicleCategory,
} from '../data/revoraData';
import { useStore } from '../context/StoreContext';
import { getFirstAvailableVariant, getProductUnitPriceCad } from '../utils/pricing';
import { CurrencyFlag } from './CurrencyFlag';
import { ProductVisual } from './ProductVisual';

const POPULAR_SEARCHES = ['Chrome', 'Purple', 'JDM', 'Muscle', 'Black', 'V16'];

export const StoreOverlays: React.FC = () => {
  const {
    activeOverlay,
    closeOverlay,
    openOverlay,
    navigate,
    route,
    currency,
    setCurrency,
    formatPrice,
    convertPrice,
    addToCart,
    chooseHandle,
    zoomTarget,
    setZoomVariantIdx,
    filterAvail,
    setFilterAvail,
    filterCategory,
    setFilterCategory,
    filterMinPrice,
    filterMaxPrice,
    setPriceRange,
    resetFilters,
    garage,
    toggleGarage,
    compareList,
    toggleCompare,
    clearCompare,
  } = useStore();

  // Search overlay local input
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Quick finish sheet selection
  const chooseProduct = useMemo(
    () => REV_PRODUCTS.find((p) => p.handle === chooseHandle) || null,
    [chooseHandle],
  );
  const [chooseIdx, setChooseIdx] = useState(0);

  // Zoom state
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (activeOverlay === 'search') {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
    if (activeOverlay === 'choose' && chooseProduct) {
      const avail = chooseProduct.variants.findIndex((v) => v.available);
      setChooseIdx(avail >= 0 ? avail : 0);
    }
    if (activeOverlay === 'zoom') {
      setZoomed(false);
    }
  }, [activeOverlay, chooseProduct]);

  const searchResults = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();
    if (!term) return REV_PRODUCTS.slice(0, 4);
    return REV_PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.summary.toLowerCase().includes(term) ||
        p.specsText.toLowerCase().includes(term) ||
        p.variants.some(
          (v) =>
            v.finish.toLowerCase().includes(term) ||
            (v.id && v.id.toLowerCase().includes(term)),
        ),
    );
  }, [searchQuery]);

  const filteredCount = useMemo(() => {
    return REV_PRODUCTS.filter((p) => {
      if (filterAvail === 'in' && !p.variants.some((v) => v.available)) return false;
      if (filterAvail === 'out' && !p.variants.some((v) => !v.available)) return false;
      if (filterCategory !== 'all' && p.category !== filterCategory) return false;
      const activePrice = convertPrice(getProductUnitPriceCad(p));
      if (filterMinPrice !== null && activePrice < filterMinPrice) return false;
      if (filterMaxPrice !== null && activePrice > filterMaxPrice) return false;
      return true;
    }).length;
  }, [filterAvail, filterCategory, filterMinPrice, filterMaxPrice, convertPrice]);

  const zoomProduct = zoomTarget
    ? REV_PRODUCTS.find((p) => p.handle === zoomTarget.handle) || null
    : null;
  const zoomVariant = zoomProduct
    ? zoomProduct.variants[zoomTarget!.variantIdx] || zoomProduct.variants[0]
    : null;

  const garageProducts = useMemo(
    () => garage.map((h) => REV_PRODUCTS.find((p) => p.handle === h)).filter(Boolean),
    [garage],
  );

  const compareProducts = useMemo(
    () => compareList.map((h) => REV_PRODUCTS.find((p) => p.handle === h)).filter(Boolean),
    [compareList],
  );

  return (
    <>
      {/* 1. Mobile Navigation Drawer (Left-Anchored) */}
      <AnimatePresence>
        {activeOverlay === 'menu' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeOverlay();
            }}
            className="fixed inset-0 z-60 bg-black/75 flex justify-start"
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-menu-title"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="w-full max-w-[min(360px,88vw)] h-[100dvh] bg-[#0B0B0D] border-r border-[#26262E] flex flex-col"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#26262E] min-h-[56px]">
                <strong
                  id="mobile-menu-title"
                  className="font-display text-lg font-extrabold italic uppercase tracking-[0.04em] text-white"
                >
                  {REV_CONFIG.brandName}
                </strong>
                <button
                  type="button"
                  onClick={closeOverlay}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 inline-flex items-center justify-center text-[#A4A8B4] hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-3">
                <nav className="grid gap-1" aria-label="Mobile navigation">
                  {[
                    { path: '/', label: 'Home' },
                    { path: '/collections/all-models', label: 'All models' },
                    { path: '/collections/all', label: 'Shop all' },
                    { path: '/pages/faq', label: 'FAQ' },
                    { path: '/pages/shipping', label: 'Shipping & Delivery' },
                    { path: '/pages/about', label: 'About' },
                    { path: '/pages/contact', label: 'Contact' },
                    { path: '/cart', label: 'Your Cart' },
                  ].map((item) => {
                    const active = route.path === item.path;
                    return (
                      <a
                        key={item.path}
                        href={`#${item.path}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(item.path);
                        }}
                        className={`min-h-[46px] px-3.5 flex items-center justify-between text-base font-semibold transition-colors ${
                          active
                            ? 'bg-[#1C1C22] text-white'
                            : 'text-[#EDEEF1] hover:bg-[#141418]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && <span className="w-1.5 h-1.5 bg-[#C8102E]" aria-hidden="true" />}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="p-4 border-t border-[#26262E] bg-[#141418] grid gap-2.5">
                <button
                  type="button"
                  onClick={() => openOverlay('garage')}
                  className="min-h-[44px] px-3.5 border border-[#26262E] bg-[#0B0B0D] flex items-center justify-between text-sm font-semibold text-white cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Heart className="w-4 h-4 text-[#C8102E]" />
                    Saved Garage
                  </span>
                  <span className="font-accent text-xs text-[#A4A8B4]">{garage.length}</span>
                </button>

                <button
                  type="button"
                  onClick={() => openOverlay('region')}
                  className="min-h-[44px] px-3.5 border border-[#26262E] bg-[#0B0B0D] flex items-center justify-between text-sm font-semibold text-white cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <CurrencyFlag code={currency.countryCode} />
                    <span>
                      {currency.country} ({currency.code})
                    </span>
                  </span>
                  <span className="text-xs text-[#A4A8B4]">Change</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/account')}
                  className="min-h-[44px] bg-white text-black text-sm font-semibold cursor-pointer"
                >
                  Account / Orders
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Search Overlay (Top-Anchored) */}
      <AnimatePresence>
        {activeOverlay === 'search' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeOverlay();
            }}
            className="fixed inset-0 z-60 bg-black/75 flex items-start justify-center p-3 sm:pt-10"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="search-overlay-title"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-[640px] max-h-[86dvh] bg-[#0B0B0D] border border-[#3A3A46] flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#26262E]">
                <strong id="search-overlay-title" className="font-display text-sm font-bold text-white">
                  Search models
                </strong>
                <button
                  type="button"
                  onClick={closeOverlay}
                  aria-label="Close search"
                  className="w-9 h-9 inline-flex items-center justify-center text-[#A4A8B4] hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 overflow-y-auto revora-scroll">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
                  }}
                  className="flex gap-2"
                >
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[#A4A8B4] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      ref={searchInputRef}
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search models, finishes, specs..."
                      className="w-full min-h-[44px] bg-black border border-[#26262E] focus:border-white pl-9 pr-3 text-sm text-white placeholder:text-[#A4A8B4]/60"
                    />
                  </div>
                  <button
                    type="submit"
                    className="min-h-[44px] px-4 bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] cursor-pointer"
                  >
                    Go
                  </button>
                </form>

                {!searchQuery.trim() && (
                  <div className="mt-4">
                    <div className="text-xs text-[#A4A8B4] mb-2">Popular searches</div>
                    <div className="flex flex-wrap gap-2">
                      {POPULAR_SEARCHES.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setSearchQuery(term)}
                          className="min-h-[34px] px-3 border border-[#26262E] bg-[#141418] hover:border-white text-xs text-[#EDEEF1] cursor-pointer"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-4">
                  <div className="text-xs text-[#A4A8B4] mb-1.5">
                    {searchQuery.trim()
                      ? `${searchResults.length} matching ${searchResults.length === 1 ? 'model' : 'models'}`
                      : 'Featured models'}
                  </div>

                  {searchResults.length > 0 ? (
                    <div className="divide-y divide-[#26262E]">
                      {searchResults.slice(0, 6).map((p) => {
                        const hv = getFirstAvailableVariant(p);
                        return (
                          <a
                            key={p.handle}
                            href={`#/products/${p.handle}`}
                            onClick={(e) => {
                              e.preventDefault();
                              navigate(`/products/${p.handle}`);
                            }}
                            className="py-2.5 grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-3 hover:bg-[#141418] px-1 transition-colors"
                          >
                            <div className="w-12 h-12 border border-[#26262E] overflow-hidden">
                              <ProductVisual
                                title={p.title}
                                finish={hv.finish}
                                colorHex={hv.colorHex}
                                image={hv.image}
                                missingMedia={hv.missingMedia}
                                thumb
                                sizes="48px"
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-white truncate">{p.title}</div>
                              <div className="text-xs text-[#A4A8B4]">
                                {p.category} · {p.variants.length}{' '}
                                {p.variants.length === 1 ? 'finish' : 'finishes'}
                              </div>
                            </div>
                            <strong className="font-accent text-sm text-white tabular-nums">
                              {formatPrice(getProductUnitPriceCad(p))}
                            </strong>
                          </a>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-sm text-[#A4A8B4] py-4">
                      No models found for “{searchQuery.trim()}”.
                    </p>
                  )}

                  {searchQuery.trim() && searchResults.length > 0 && (
                    <button
                      type="button"
                      onClick={() => navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)}
                      className="w-full mt-3 min-h-[42px] border border-[#26262E] bg-[#141418] hover:border-[#A4A8B4] text-xs font-semibold text-white cursor-pointer"
                    >
                      View all {searchResults.length} results
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Choose Finish Sheet */}
      <AnimatePresence>
        {activeOverlay === 'choose' && chooseProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeOverlay();
            }}
            className="fixed inset-0 z-60 bg-black/75 flex items-end md:items-center justify-center md:p-5"
          >
            {(() => {
              const v = chooseProduct.variants[chooseIdx] || chooseProduct.variants[0];
              return (
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="choose-sheet-title"
                  initial={{ y: 36, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 28, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-full max-w-[520px] bg-[#0B0B0D] border-t md:border border-[#3A3A46] overflow-hidden"
                >
                  <div className="flex items-center justify-between px-4 py-3 border-b border-[#26262E]">
                    <strong id="choose-sheet-title" className="font-display text-sm font-bold text-white">
                      Select finish
                    </strong>
                    <button
                      type="button"
                      onClick={closeOverlay}
                      aria-label="Close finish selector"
                      className="w-9 h-9 inline-flex items-center justify-center text-[#A4A8B4] hover:text-white cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-4 space-y-4">
                    <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-3.5 items-center">
                      <div className="w-[88px] h-[88px] border border-[#26262E] bg-[#141418] overflow-hidden">
                        <ProductVisual
                          title={chooseProduct.title}
                          finish={v.finish}
                          colorHex={v.colorHex}
                          image={v.image}
                          missingMedia={v.missingMedia}
                          thumb
                          sizes="88px"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-accent uppercase tracking-[0.06em] text-[#FF8FA0]">
                          Save 34% · {chooseProduct.category}
                        </div>
                        <h3 className="font-display text-lg font-bold text-white mt-0.5">
                          {chooseProduct.title}
                        </h3>
                        <div className="flex items-baseline gap-2 mt-1 font-accent tabular-nums">
                          <span className="text-base font-bold text-white">
                            {formatPrice(getProductUnitPriceCad(chooseProduct))}
                          </span>
                          <span className="text-xs text-[#A4A8B4] line-through">
                            {formatPrice(REV_CONFIG.unitRegCad)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="text-xs text-[#A4A8B4] mb-2">
                        Finish: <strong className="text-white">{v.finish}</strong> · {v.paintType}
                        {!v.available && <span className="text-[#FF8FA0]"> · Sold out</span>}
                      </div>
                      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Choose finish">
                        {chooseProduct.variants.map((vr, i) => (
                          <button
                            key={vr.finish}
                            type="button"
                            role="radio"
                            aria-checked={i === chooseIdx}
                            onClick={() => setChooseIdx(i)}
                            className={`inline-flex items-center gap-2 min-h-[42px] px-3 text-xs border transition-colors cursor-pointer ${
                              i === chooseIdx
                                ? 'border-white bg-[#1C1C22] text-white font-semibold'
                                : 'border-[#26262E] bg-[#141418] text-[#EDEEF1]'
                            } ${!vr.available ? 'border-dashed text-[#A4A8B4]' : ''}`}
                          >
                            <span
                              className="w-3 h-3 rounded-full border border-white/40"
                              style={{ backgroundColor: vr.colorHex }}
                            />
                            <span className={!vr.available ? 'line-through' : ''}>{vr.finish}</span>
                            {!vr.available && <span className="text-[#FF8FA0]">Sold out</span>}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-2 pt-1">
                      <button
                        type="button"
                        disabled={!v.available}
                        onClick={() => {
                          closeOverlay();
                          addToCart(chooseProduct.handle, chooseIdx, 1);
                        }}
                        className="w-full min-h-[46px] bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer font-accent tabular-nums"
                      >
                        {v.available
                          ? `Add to cart — ${formatPrice(getProductUnitPriceCad(chooseProduct))}`
                          : 'Sold out'}
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate(`/products/${chooseProduct.handle}`)}
                        className="w-full min-h-[42px] border border-[#26262E] bg-[#141418] text-sm font-semibold text-[#EDEEF1] hover:border-[#A4A8B4] cursor-pointer"
                      >
                        View full specs &amp; simulator
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Mobile Collection Filter Sheet */}
      <AnimatePresence>
        {activeOverlay === 'filter' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeOverlay();
            }}
            className="fixed inset-0 z-60 bg-black/75 flex items-end md:items-center justify-center md:p-5"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="filter-sheet-title"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              className="w-full max-w-[520px] max-h-[86dvh] bg-[#0B0B0D] border-t md:border border-[#3A3A46] flex flex-col"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#26262E]">
                <strong id="filter-sheet-title" className="font-display text-sm font-bold text-white">
                  Filter models
                </strong>
                <button
                  type="button"
                  onClick={closeOverlay}
                  aria-label="Close filters"
                  className="w-9 h-9 inline-flex items-center justify-center text-[#A4A8B4] hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 space-y-5 overflow-y-auto revora-scroll">
                <div>
                  <div className="text-xs font-semibold text-white mb-2">Availability</div>
                  <div className="flex flex-wrap gap-2">
                    {([
                      { id: 'all', label: `All (${REV_PRODUCTS.length})` },
                      { id: 'in', label: 'In stock' },
                      { id: 'out', label: 'Has sold-out finishes' },
                    ] as const).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setFilterAvail(item.id)}
                        aria-pressed={filterAvail === item.id}
                        className={`min-h-[40px] px-3 border text-xs font-semibold cursor-pointer ${
                          filterAvail === item.id
                            ? 'border-white bg-[#1C1C22] text-white'
                            : 'border-[#26262E] bg-[#141418] text-[#A4A8B4]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold text-white mb-2">Vehicle class</div>
                  <div className="flex flex-wrap gap-2">
                    {(['all', 'Hypercar', 'Supercar', 'JDM', 'Muscle', 'Classic & Special'] as Array<
                      VehicleCategory | 'all'
                    >).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setFilterCategory(cat)}
                        aria-pressed={filterCategory === cat}
                        className={`min-h-[40px] px-3 border text-xs font-semibold cursor-pointer ${
                          filterCategory === cat
                            ? 'border-white bg-[#1C1C22] text-white'
                            : 'border-[#26262E] bg-[#141418] text-[#A4A8B4]'
                        }`}
                      >
                        {cat === 'all' ? 'All classes' : cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold text-white mb-1">
                    Price range ({currency.code})
                  </div>
                  <p className="text-xs text-[#A4A8B4] mb-2.5">
                    Current model price: {formatPrice(REV_CONFIG.unitSaleCad)}
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="sheet-min" className="block text-xs text-[#A4A8B4] mb-1">
                        Min ({currency.symbol})
                      </label>
                      <input
                        id="sheet-min"
                        type="number"
                        min="0"
                        step="any"
                        value={filterMinPrice ?? ''}
                        onChange={(e) => setPriceRange(e.target.value, undefined)}
                        placeholder="0"
                        className="w-full min-h-[44px] bg-black border border-[#26262E] px-3 text-sm text-white font-accent tabular-nums"
                      />
                    </div>
                    <div>
                      <label htmlFor="sheet-max" className="block text-xs text-[#A4A8B4] mb-1">
                        Max ({currency.symbol})
                      </label>
                      <input
                        id="sheet-max"
                        type="number"
                        min="0"
                        step="any"
                        value={filterMaxPrice ?? ''}
                        onChange={(e) => setPriceRange(undefined, e.target.value)}
                        placeholder={String(convertPrice(REV_CONFIG.unitSaleCad))}
                        className="w-full min-h-[44px] bg-black border border-[#26262E] px-3 text-sm text-white font-accent tabular-nums"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-[#26262E] bg-[#141418] flex gap-2.5">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="flex-1 min-h-[44px] border border-[#26262E] bg-[#0B0B0D] text-sm font-semibold text-[#EDEEF1] cursor-pointer"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={closeOverlay}
                  className="flex-[2] min-h-[44px] bg-white text-black text-sm font-semibold cursor-pointer"
                >
                  Show {filteredCount} {filteredCount === 1 ? 'model' : 'models'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. Region & Currency Sheet */}
      <AnimatePresence>
        {activeOverlay === 'region' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeOverlay();
            }}
            className="fixed inset-0 z-60 bg-black/75 flex items-end md:items-center justify-center md:p-5"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="region-sheet-title"
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 28, opacity: 0 }}
              className="w-full max-w-[440px] bg-[#0B0B0D] border-t md:border border-[#3A3A46] overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#26262E]">
                <strong id="region-sheet-title" className="font-display text-sm font-bold text-white">
                  Region &amp; Currency
                </strong>
                <button
                  type="button"
                  onClick={closeOverlay}
                  aria-label="Close region selector"
                  className="w-9 h-9 inline-flex items-center justify-center text-[#A4A8B4] hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 grid gap-2">
                {REV_CURRENCIES.map((c) => {
                  const active = c.code === currency.code;
                  return (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setCurrency(c.code)}
                      aria-current={active ? 'true' : undefined}
                      className={`w-full min-h-[48px] px-3.5 border flex items-center justify-between text-sm transition-colors cursor-pointer ${
                        active
                          ? 'border-white bg-[#1C1C22] text-white font-semibold'
                          : 'border-[#26262E] bg-[#141418] text-[#EDEEF1] hover:border-[#A4A8B4]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <CurrencyFlag code={c.countryCode} />
                        <span>{c.country}</span>
                      </span>
                      <span className="inline-flex items-center gap-2 font-accent text-xs">
                        <span>
                          {c.code} ({c.symbol})
                        </span>
                        {active && <Check className="w-4 h-4 text-[#4ADE80]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. Full-Bleed Zoom Lightbox */}
      <AnimatePresence>
        {activeOverlay === 'zoom' && zoomProduct && zoomVariant && zoomTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeOverlay();
            }}
            className="fixed inset-0 z-70 bg-black/90 flex items-center justify-center md:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="zoom-title"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="w-full h-[100dvh] md:h-auto md:max-h-[90dvh] md:max-w-[880px] bg-black md:bg-[#0B0B0D] md:border md:border-[#3A3A46] flex flex-col"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#26262E] shrink-0">
                <strong id="zoom-title" className="text-sm font-semibold text-white truncate">
                  {zoomProduct.title} — {zoomVariant.finish}
                </strong>
                <button
                  type="button"
                  onClick={closeOverlay}
                  aria-label="Close zoom"
                  className="w-9 h-9 inline-flex items-center justify-center text-[#A4A8B4] hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div
                onClick={() => setZoomed((z) => !z)}
                className={`flex-1 min-h-0 overflow-auto flex items-center justify-center p-4 bg-black ${
                  zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
              >
                <div
                  className={`transition-transform duration-200 max-w-full max-h-[70dvh] aspect-square ${
                    zoomed ? 'scale-175' : 'scale-100'
                  }`}
                >
                  <ProductVisual
                    title={zoomProduct.title}
                    finish={zoomVariant.finish}
                    colorHex={zoomVariant.colorHex}
                    image={zoomVariant.image}
                    missingMedia={zoomVariant.missingMedia}
                    eager
                    contain
                    sizes="100vw"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between px-4 py-3 border-t border-[#26262E] bg-[#0B0B0D] shrink-0">
                {zoomProduct.variants.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setZoomVariantIdx(
                          (zoomTarget.variantIdx - 1 + zoomProduct.variants.length) %
                            zoomProduct.variants.length,
                        )
                      }
                      className="min-h-[40px] px-3 border border-[#26262E] bg-[#141418] text-xs font-semibold text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Prev
                    </button>
                    <span className="text-xs text-[#A4A8B4] font-accent">
                      {zoomTarget.variantIdx + 1} / {zoomProduct.variants.length} · Click image to zoom
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setZoomVariantIdx((zoomTarget.variantIdx + 1) % zoomProduct.variants.length)
                      }
                      className="min-h-[40px] px-3 border border-[#26262E] bg-[#141418] text-xs font-semibold text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <span className="text-xs text-[#A4A8B4] mx-auto">Click image to zoom</span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 7. Saved Garage Drawer */}
      <AnimatePresence>
        {activeOverlay === 'garage' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeOverlay();
            }}
            className="fixed inset-0 z-60 bg-black/75 flex justify-end"
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="garage-drawer-title"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="w-full max-w-[min(420px,94vw)] h-[100dvh] bg-[#0B0B0D] border-l border-[#26262E] flex flex-col"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#26262E] min-h-[56px]">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-[#C8102E] fill-[#C8102E]" />
                  <strong id="garage-drawer-title" className="font-display text-base font-bold text-white">
                    Collector Garage ({garageProducts.length})
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={closeOverlay}
                  aria-label="Close garage"
                  className="w-10 h-10 inline-flex items-center justify-center text-[#A4A8B4] hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 revora-scroll">
                {garageProducts.length === 0 ? (
                  <div className="text-center py-14 px-4">
                    <p className="font-display text-lg font-bold text-white mb-2">
                      Your Garage is empty
                    </p>
                    <p className="text-sm text-[#A4A8B4] mb-6">
                      Tap the heart icon on any model to shortlist finishes for your 2-car bundle.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('/collections/all-models')}
                      className="min-h-[44px] px-5 bg-white text-black font-semibold text-sm cursor-pointer"
                    >
                      Explore catalog
                    </button>
                  </div>
                ) : (
                  <div className="divide-y divide-[#26262E]">
                    {garageProducts.map((p) => {
                      if (!p) return null;
                      const hv = getFirstAvailableVariant(p);
                      const vIdx = Math.max(0, p.variants.indexOf(hv));
                      return (
                        <div key={p.handle} className="py-3.5 grid grid-cols-[68px_minmax(0,1fr)] gap-3">
                          <div className="w-[68px] h-[68px] border border-[#26262E] overflow-hidden">
                            <ProductVisual
                              title={p.title}
                              finish={hv.finish}
                              colorHex={hv.colorHex}
                              image={hv.image}
                              missingMedia={hv.missingMedia}
                              thumb
                              sizes="68px"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <a
                                href={`#/products/${p.handle}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  navigate(`/products/${p.handle}`);
                                }}
                                className="text-sm font-semibold text-white hover:underline truncate"
                              >
                                {p.title}
                              </a>
                              <button
                                type="button"
                                onClick={() => toggleGarage(p.handle)}
                                aria-label={`Remove ${p.title} from Garage`}
                                className="text-[#A4A8B4] hover:text-white p-1 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="text-xs text-[#A4A8B4] mt-0.5">
                              {p.category} · {formatPrice(getProductUnitPriceCad(p))}
                            </div>
                            <div className="flex gap-2 mt-2.5">
                              <button
                                type="button"
                                onClick={() => addToCart(p.handle, vIdx, 1)}
                                className="min-h-[36px] px-3 bg-white text-black text-xs font-semibold cursor-pointer"
                              >
                                Add ({hv.finish})
                              </button>
                              <button
                                type="button"
                                onClick={() => navigate(`/products/${p.handle}`)}
                                className="min-h-[36px] px-3 border border-[#26262E] bg-[#141418] text-xs font-semibold text-white cursor-pointer"
                              >
                                Inspect
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 8. Side-by-Side Compare Modal */}
      <AnimatePresence>
        {activeOverlay === 'compare' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeOverlay();
            }}
            className="fixed inset-0 z-70 bg-black/80 flex items-end md:items-center justify-center md:p-5"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="compare-modal-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              className="w-full max-w-[980px] max-h-[90dvh] bg-[#0B0B0D] border-t md:border border-[#3A3A46] flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#26262E] bg-[#141418]">
                <div className="flex items-center gap-2">
                  <Scale className="w-4 h-4 text-[#C8102E]" />
                  <strong id="compare-modal-title" className="font-display text-base font-bold text-white">
                    Side-by-Side Spec Comparison ({compareProducts.length}/3)
                  </strong>
                </div>
                <div className="flex items-center gap-2">
                  {compareProducts.length > 0 && (
                    <button
                      type="button"
                      onClick={clearCompare}
                      className="text-xs text-[#A4A8B4] hover:text-white underline cursor-pointer px-2"
                    >
                      Clear all
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={closeOverlay}
                    aria-label="Close comparison"
                    className="w-9 h-9 inline-flex items-center justify-center text-[#A4A8B4] hover:text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto p-5 revora-scroll">
                {compareProducts.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-white font-semibold mb-2">No models selected for comparison</p>
                    <p className="text-sm text-[#A4A8B4] mb-5">
                      Use the scale icon on up to 3 models to compare weight, dimensions, opening panels, and engine audio.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('/collections/all-models')}
                      className="min-h-[44px] px-5 bg-white text-black text-sm font-semibold cursor-pointer"
                    >
                      Browse models
                    </button>
                  </div>
                ) : (
                  <div className="min-w-[540px]">
                    <div
                      className="grid gap-4"
                      style={{
                        gridTemplateColumns: `160px repeat(${compareProducts.length}, minmax(0, 1fr))`,
                      }}
                    >
                      {/* Header Row */}
                      <div className="text-xs font-accent uppercase text-[#A4A8B4] self-end pb-3">
                        Specification
                      </div>
                      {compareProducts.map((p) => {
                        if (!p) return null;
                        const hv = getFirstAvailableVariant(p);
                        return (
                          <div key={p.handle} className="border border-[#26262E] bg-[#141418] p-3">
                            <div className="relative aspect-[4/3] bg-black mb-2.5 overflow-hidden">
                              <ProductVisual
                                title={p.title}
                                finish={hv.finish}
                                colorHex={hv.colorHex}
                                image={hv.image}
                                missingMedia={hv.missingMedia}
                                sizes="260px"
                              />
                              <button
                                type="button"
                                onClick={() => toggleCompare(p.handle)}
                                aria-label={`Remove ${p.title} from comparison`}
                                className="absolute top-1.5 right-1.5 w-7 h-7 bg-black/80 border border-[#3A3A46] text-white inline-flex items-center justify-center cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <strong className="font-display text-sm text-white block">
                              {p.title}
                            </strong>
                            <div className="font-accent text-xs text-[#FF8FA0] mt-0.5 tabular-nums">
                              {formatPrice(getProductUnitPriceCad(p))}
                            </div>
                          </div>
                        );
                      })}

                      {/* Comparison Rows */}
                      {[
                        { label: 'Class', get: (p: NonNullable<(typeof compareProducts)[number]>) => p.category },
                        { label: 'Alloy Weight', get: (p: NonNullable<(typeof compareProducts)[number]>) => `${p.specs.weightGrams} g` },
                        { label: 'Dimensions', get: (p: NonNullable<(typeof compareProducts)[number]>) => p.specs.dimensionsMm },
                        { label: 'Engine Audio', get: (p: NonNullable<(typeof compareProducts)[number]>) => p.engineLabel },
                        { label: 'Power Source', get: (p: NonNullable<(typeof compareProducts)[number]>) => p.specs.powerSource },
                        { label: 'Opening Panels', get: (p: NonNullable<(typeof compareProducts)[number]>) => p.specs.openingPanels.join(', ') },
                        { label: 'Finishes', get: (p: NonNullable<(typeof compareProducts)[number]>) => p.variants.map((v) => v.finish).join(' · ') },
                        { label: 'Rating', get: (p: NonNullable<(typeof compareProducts)[number]>) => `${p.rating.toFixed(1)} / 5 (${p.reviewCount})` },
                      ].map((row) => (
                        <React.Fragment key={row.label}>
                          <div className="py-3 border-t border-[#26262E] text-xs font-semibold text-[#A4A8B4]">
                            {row.label}
                          </div>
                          {compareProducts.map((p) => (
                            <div
                              key={`${row.label}-${p!.handle}`}
                              className="py-3 border-t border-[#26262E] text-xs sm:text-sm text-[#EDEEF1] font-medium"
                            >
                              {row.get(p!)}
                            </div>
                          ))}
                        </React.Fragment>
                      ))}

                      {/* Action Row */}
                      <div className="pt-4 border-t border-[#26262E]" />
                      {compareProducts.map((p) => {
                        const hv = getFirstAvailableVariant(p!);
                        const vIdx = Math.max(0, p!.variants.indexOf(hv));
                        return (
                          <div key={`cta-${p!.handle}`} className="pt-4 border-t border-[#26262E] grid gap-2">
                            <button
                              type="button"
                              onClick={() => addToCart(p!.handle, vIdx, 1)}
                              className="min-h-[40px] bg-white text-black text-xs font-semibold cursor-pointer"
                            >
                              Add to cart
                            </button>
                            <button
                              type="button"
                              onClick={() => navigate(`/products/${p!.handle}`)}
                              className="min-h-[38px] border border-[#26262E] bg-[#141418] text-xs font-semibold text-white cursor-pointer"
                            >
                              View details
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
