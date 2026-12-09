import React, { useMemo } from 'react';
import { LayoutGrid, Rows2, SlidersHorizontal, X } from 'lucide-react';
import { REV_CONFIG, REV_PRODUCTS, VehicleCategory } from '../data/revoraData';
import { SortOption, useStore } from '../context/StoreContext';
import { getProductUnitPriceCad } from '../utils/pricing';
import { ProductCard } from '../components/ProductCard';

interface CollectionViewProps {
  isAllProducts?: boolean;
}

const CATEGORIES: Array<VehicleCategory | 'all'> = [
  'all',
  'Hypercar',
  'Supercar',
  'JDM',
  'Muscle',
  'Classic & Special',
];

export const CollectionView: React.FC<CollectionViewProps> = ({ isAllProducts = false }) => {
  const {
    currency,
    convertPrice,
    filterAvail,
    setFilterAvail,
    filterCategory,
    setFilterCategory,
    filterMinPrice,
    filterMaxPrice,
    setPriceRange,
    resetFilters,
    sortBy,
    setSortBy,
    altGrid,
    toggleAltGrid,
    openOverlay,
  } = useStore();

  const defaultSort: SortOption = isAllProducts ? 'alpha-asc' : 'featured';
  const activeSort: SortOption = sortBy || defaultSort;

  const filteredProducts = useMemo(() => {
    let list = [...REV_PRODUCTS];
    if (filterAvail === 'in') list = list.filter((p) => p.variants.some((v) => v.available));
    if (filterAvail === 'out') list = list.filter((p) => p.variants.some((v) => !v.available));
    if (filterCategory !== 'all') list = list.filter((p) => p.category === filterCategory);

    list = list.filter((p) => {
      const activePrice = convertPrice(getProductUnitPriceCad(p));
      if (filterMinPrice !== null && activePrice < filterMinPrice) return false;
      if (filterMaxPrice !== null && activePrice > filterMaxPrice) return false;
      return true;
    });

    if (activeSort === 'alpha-asc') list.sort((a, b) => a.title.localeCompare(b.title));
    else if (activeSort === 'alpha-desc') list.sort((a, b) => b.title.localeCompare(a.title));
    else if (activeSort === 'price-asc')
      list.sort(
        (a, b) => getProductUnitPriceCad(a) - getProductUnitPriceCad(b) || a.featuredOrder - b.featuredOrder,
      );
    else if (activeSort === 'price-desc')
      list.sort(
        (a, b) => getProductUnitPriceCad(b) - getProductUnitPriceCad(a) || a.featuredOrder - b.featuredOrder,
      );
    else if (activeSort === 'rating-desc')
      list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    else list.sort((a, b) => a.featuredOrder - b.featuredOrder);

    return list;
  }, [filterAvail, filterCategory, filterMinPrice, filterMaxPrice, activeSort, convertPrice]);

  const activeFilterCount =
    (filterAvail !== 'all' ? 1 : 0) +
    (filterCategory !== 'all' ? 1 : 0) +
    (filterMinPrice !== null ? 1 : 0) +
    (filterMaxPrice !== null ? 1 : 0);

  return (
    <section className="max-w-[1560px] mx-auto px-3 sm:px-4 md:px-6 xl:px-8 pt-6 md:pt-9 pb-10">
      <div className="mb-5">
        <h1 className="font-display font-bold text-white text-[clamp(1.75rem,4vw,3rem)] leading-[1.06] tracking-[-0.02em]">
          {isAllProducts ? 'Products' : 'All models'}
        </h1>
        {!isAllProducts && (
          <p className="text-[#A4A8B4] text-sm md:text-base mt-2 max-w-[62ch]">
            Detailed 1:24 die-cast models, each with ultrasonic exhaust mist, LED lights, and engine sound. Mix any 2+ for 15% off automatically.
          </p>
        )}
      </div>

      {/* Mobile Single-Row Toolbar */}
      <div className="flex md:hidden items-center gap-2 py-2.5 border-y border-[#26262E] mb-3">
        <button
          type="button"
          onClick={() => openOverlay('filter')}
          className={`min-h-[44px] px-3.5 border text-xs font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap ${
            activeFilterCount > 0
              ? 'bg-[#1C1C22] border-white text-white'
              : 'bg-[#0B0B0D] border-[#26262E] text-[#EDEEF1]'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
        </button>

        <select
          aria-label="Sort products"
          value={activeSort}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          className="flex-1 min-w-0 min-h-[44px] bg-[#0B0B0D] border border-[#26262E] px-3 text-sm text-[#EDEEF1]"
        >
          <option value="featured">Featured</option>
          <option value="rating-desc">Highest rated</option>
          <option value="alpha-asc">Alphabetically, A–Z</option>
          <option value="alpha-desc">Alphabetically, Z–A</option>
          <option value="price-asc">Price, low to high</option>
          <option value="price-desc">Price, high to low</option>
        </select>

        <button
          type="button"
          onClick={toggleAltGrid}
          aria-pressed={altGrid}
          aria-label={altGrid ? 'Switch to 2-column grid' : 'Switch to 1-column grid'}
          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-[#26262E] bg-[#0B0B0D] text-[#EDEEF1] cursor-pointer"
        >
          {altGrid ? <LayoutGrid className="w-4 h-4" /> : <Rows2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Desktop & Tablet Toolbar */}
      <div className="hidden md:flex flex-wrap items-center justify-between gap-3 py-3.5 border-y border-[#26262E] mb-4 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          {([
            { id: 'all', label: 'All' },
            { id: 'in', label: 'In stock' },
            { id: 'out', label: 'Has sold-out finishes' },
          ] as const).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilterAvail(item.id)}
              aria-pressed={filterAvail === item.id}
              className={`min-h-[42px] px-3.5 border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filterAvail === item.id
                  ? 'bg-[#1C1C22] border-white text-white'
                  : 'bg-[#0B0B0D] border-[#26262E] text-[#A4A8B4] hover:text-white hover:border-[#3A3A46]'
              }`}
            >
              {item.label}
            </button>
          ))}

          <select
            aria-label="Filter by vehicle class"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value as VehicleCategory | 'all')}
            className="min-h-[42px] bg-[#0B0B0D] border border-[#26262E] px-3 text-xs font-semibold text-[#EDEEF1]"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All classes' : cat}
              </option>
            ))}
          </select>

          <label className="inline-flex items-center gap-1.5 text-xs text-[#A4A8B4] ml-1">
            <span>Min {currency.symbol}</span>
            <input
              type="number"
              min="0"
              step="any"
              placeholder="0"
              value={filterMinPrice ?? ''}
              onChange={(e) => setPriceRange(e.target.value, undefined)}
              className="w-20 min-h-[42px] bg-[#0B0B0D] border border-[#26262E] px-2.5 text-xs text-white font-accent tabular-nums"
            />
          </label>
          <label className="inline-flex items-center gap-1.5 text-xs text-[#A4A8B4]">
            <span>Max {currency.symbol}</span>
            <input
              type="number"
              min="0"
              step="any"
              placeholder={String(convertPrice(REV_CONFIG.unitSaleCad))}
              value={filterMaxPrice ?? ''}
              onChange={(e) => setPriceRange(undefined, e.target.value)}
              className="w-24 min-h-[42px] bg-[#0B0B0D] border border-[#26262E] px-2.5 text-xs text-white font-accent tabular-nums"
            />
          </label>
        </div>

        <div className="flex items-center gap-2">
          <select
            aria-label="Sort products"
            value={activeSort}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="min-h-[42px] bg-[#0B0B0D] border border-[#26262E] px-3 text-xs font-semibold text-[#EDEEF1]"
          >
            <option value="featured">Featured</option>
            <option value="rating-desc">Highest rated</option>
            <option value="alpha-asc">Alphabetically, A–Z</option>
            <option value="alpha-desc">Alphabetically, Z–A</option>
            <option value="price-asc">Price, low to high</option>
            <option value="price-desc">Price, high to low</option>
          </select>

          <button
            type="button"
            onClick={toggleAltGrid}
            aria-pressed={altGrid}
            className="min-h-[42px] px-3.5 border border-[#26262E] bg-[#0B0B0D] hover:border-[#A4A8B4] text-xs font-semibold text-[#EDEEF1] transition-colors cursor-pointer whitespace-nowrap"
          >
            {altGrid ? 'Default grid' : 'Large grid'}
          </button>
        </div>
      </div>

      {/* Active Filter Count & Removable Chips */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs text-[#A4A8B4]">
        <span className="font-accent tabular-nums">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'model' : 'models'}
        </span>

        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {filterAvail !== 'all' && (
              <button
                type="button"
                onClick={() => setFilterAvail('all')}
                className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 bg-[#141418] border border-[#3A3A46] text-[#EDEEF1] cursor-pointer"
              >
                {filterAvail === 'in' ? 'In stock' : 'Has sold-out finishes'}
                <X className="w-3 h-3" />
              </button>
            )}
            {filterCategory !== 'all' && (
              <button
                type="button"
                onClick={() => setFilterCategory('all')}
                className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 bg-[#141418] border border-[#3A3A46] text-[#EDEEF1] cursor-pointer"
              >
                {filterCategory}
                <X className="w-3 h-3" />
              </button>
            )}
            {filterMinPrice !== null && (
              <button
                type="button"
                onClick={() => setPriceRange('', undefined)}
                className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 bg-[#141418] border border-[#3A3A46] text-[#EDEEF1] cursor-pointer"
              >
                Min {currency.symbol}
                {filterMinPrice}
                <X className="w-3 h-3" />
              </button>
            )}
            {filterMaxPrice !== null && (
              <button
                type="button"
                onClick={() => setPriceRange(undefined, '')}
                className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 bg-[#141418] border border-[#3A3A46] text-[#EDEEF1] cursor-pointer"
              >
                Max {currency.symbol}
                {filterMaxPrice}
                <X className="w-3 h-3" />
              </button>
            )}
            <button
              type="button"
              onClick={resetFilters}
              className="underline text-[#A4A8B4] hover:text-white px-1 cursor-pointer"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div
          className={
            altGrid
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'
              : 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5'
          }
        >
          {filteredProducts.map((product, idx) => (
            <ProductCard key={product.handle} product={product} eager={idx < 2} index={idx} />
          ))}
        </div>
      ) : (
        <div className="border border-[#26262E] bg-[#0B0B0D] px-6 py-12 text-center">
          <p className="font-display text-lg font-bold text-white mb-2">
            No models match your filters
          </p>
          <p className="text-sm text-[#A4A8B4] mb-5">
            Try widening your price range ({currency.code}) or clearing active filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[44px] px-5 bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] transition-colors cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      )}
    </section>
  );
};
