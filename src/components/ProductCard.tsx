import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Scale } from 'lucide-react';
import { Product, REV_CONFIG } from '../data/revoraData';
import { useStore } from '../context/StoreContext';
import { getFirstAvailableVariant, getProductUnitPriceCad } from '../utils/pricing';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  eager?: boolean;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, eager = false, index = 0 }) => {
  const {
    navigate,
    formatPrice,
    addToCart,
    openChooseSheet,
    isInGarage,
    toggleGarage,
    isInCompare,
    toggleCompare,
  } = useStore();

  const defaultVariant = getFirstAvailableVariant(product);
  const defaultIdx = Math.max(0, product.variants.indexOf(defaultVariant));
  const [previewIdx, setPreviewIdx] = useState(defaultIdx);

  const activeVariant = product.variants[previewIdx] || defaultVariant;
  const hasAnyAvail = product.variants.some((v) => v.available);
  const isSingle = product.variants.length === 1;
  const saved = isInGarage(product.handle);
  const compared = isInCompare(product.handle);

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.04, 0.24), ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col bg-[#0B0B0D] border border-[#26262E] hover:border-[#3A3A46] transition-all duration-200 hover:-translate-y-0.5"
    >
      {/* Media Zone */}
      <div className="relative aspect-square bg-[#141418] border-b border-[#26262E] overflow-hidden">
        <a
          href={`#/products/${product.handle}`}
          onClick={(e) => {
            e.preventDefault();
            navigate(`/products/${product.handle}`);
          }}
          aria-label={product.title}
          className="block w-full h-full"
        >
          <ProductVisual
            title={product.title}
            finish={activeVariant.finish}
            colorHex={activeVariant.colorHex}
            image={activeVariant.image}
            missingMedia={activeVariant.missingMedia}
            eager={eager}
            className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </a>

        {/* Single restrained discount label */}
        <span className="absolute top-2.5 left-2.5 z-10 bg-[#C8102E] text-white font-accent text-[10px] font-bold uppercase tracking-[0.06em] px-2 py-0.5 leading-snug pointer-events-none">
          Save 34%
        </span>

        {/* Garage & Compare quick controls */}
        <div className="absolute top-2 right-2 z-10 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleGarage(product.handle)}
            aria-label={saved ? `Remove ${product.title} from Garage` : `Save ${product.title} to Garage`}
            aria-pressed={saved}
            className={`w-9 h-9 flex items-center justify-center border backdrop-blur-sm transition-colors cursor-pointer ${
              saved
                ? 'bg-[#C8102E]/90 border-[#C8102E] text-white'
                : 'bg-black/70 border-[#3A3A46]/80 text-[#EDEEF1] hover:bg-black hover:border-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(product.handle)}
            aria-label={compared ? `Remove ${product.title} from Compare` : `Compare ${product.title}`}
            aria-pressed={compared}
            className={`w-9 h-9 flex items-center justify-center border backdrop-blur-sm transition-colors cursor-pointer ${
              compared
                ? 'bg-white border-white text-black'
                : 'bg-black/70 border-[#3A3A46]/80 text-[#EDEEF1] hover:bg-black hover:border-white'
            }`}
          >
            <Scale className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Body Zone */}
      <div className="flex flex-col flex-1 p-3 sm:p-3.5 gap-2">
        {/* Clean unboxed metadata + interactive finish swatches */}
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#A4A8B4]">
          <span className="truncate">
            {product.category}
            <span aria-hidden="true"> · </span>
            {product.specs.weightGrams} g
          </span>

          <div className="flex items-center gap-1.5 shrink-0" aria-label={`${product.variants.length} finishes`}>
            {product.variants.map((variant, idx) => (
              <button
                key={variant.finish}
                type="button"
                onClick={() => setPreviewIdx(idx)}
                title={`${variant.finish}${!variant.available ? ' (Sold out)' : ''}`}
                aria-label={`Preview ${variant.finish} finish${!variant.available ? ' (Sold out)' : ''}`}
                className={`w-3.5 h-3.5 rounded-full border transition-transform cursor-pointer ${
                  idx === previewIdx ? 'scale-125 border-white ring-1 ring-white/50' : 'border-white/35'
                } ${!variant.available ? 'opacity-40 border-dashed' : ''}`}
                style={{ backgroundColor: variant.colorHex }}
              />
            ))}
          </div>
        </div>

        {/* Title */}
        <a
          href={`#/products/${product.handle}`}
          onClick={(e) => {
            e.preventDefault();
            navigate(`/products/${product.handle}`);
          }}
          className="font-display font-semibold text-sm sm:text-[15px] leading-snug text-white hover:underline underline-offset-4 line-clamp-2"
        >
          {product.title}
        </a>

        {/* Active finish subtitle + pricing */}
        <div className="text-xs text-[#A4A8B4] truncate">
          {activeVariant.finish}
          {!activeVariant.available ? (
            <span className="text-[#FF8FA0]"> · Sold out</span>
          ) : (
            <span> · {product.variants.length} {product.variants.length === 1 ? 'finish' : 'finishes'}</span>
          )}
        </div>

        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 font-accent tabular-nums">
          <span className="text-sm sm:text-[15px] font-bold text-white">
            {formatPrice(getProductUnitPriceCad(product))}
          </span>
          <span className="text-xs text-[#A4A8B4] line-through">
            {formatPrice(REV_CONFIG.unitRegCad)}
          </span>
        </div>

        {/* Action Button */}
        <div className="mt-auto pt-2">
          {!hasAnyAvail ? (
            <button
              type="button"
              disabled
              className="w-full min-h-[42px] px-3 bg-[#141418] border border-[#26262E] text-[#A4A8B4] text-xs font-semibold opacity-60 cursor-not-allowed"
            >
              Sold out
            </button>
          ) : isSingle ? (
            <button
              type="button"
              onClick={() => addToCart(product.handle, defaultIdx, 1)}
              className="w-full min-h-[42px] px-3 bg-white text-black border border-white hover:bg-[#E1E3E8] text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Add to cart
            </button>
          ) : (
            <button
              type="button"
              onClick={() => openChooseSheet(product.handle)}
              className="w-full min-h-[42px] px-3 bg-[#141418] text-[#EDEEF1] border border-[#26262E] hover:border-[#A4A8B4] hover:bg-[#1C1C22] text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Choose finish
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
};
