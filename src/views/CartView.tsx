import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { REV_CONFIG } from '../data/revoraData';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from '../components/ProductVisual';

export const CartView: React.FC = () => {
  const {
    cart,
    cartTotals,
    currency,
    formatPrice,
    stepCartQty,
    removeCartItem,
    openOverlay,
    navigate,
  } = useStore();

  if (cartTotals.totalQty === 0) {
    return (
      <section className="max-w-[760px] mx-auto px-4 py-12">
        <h1 className="font-display font-bold text-white text-3xl sm:text-4xl mb-3">Your cart</h1>
        <p className="text-[#A4A8B4] mb-6">
          Your cart is empty. Mix any 2+ models or finishes to unlock 15% off automatically.
        </p>
        <button
          type="button"
          onClick={() => navigate('/collections/all-models')}
          className="min-h-[46px] px-6 bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] cursor-pointer"
        >
          Continue shopping
        </button>
      </section>
    );
  }

  return (
    <section className="max-w-[1160px] mx-auto px-3 sm:px-4 md:px-6 py-8 md:py-12">
      <h1 className="font-display font-bold text-white text-3xl sm:text-4xl">
        Your cart ({cartTotals.totalQty})
      </h1>

      {cartTotals.totalQty === 1 && (
        <div className="mt-4 border border-[#C8102E]/45 bg-[#C8102E]/12 px-4 py-3 text-sm text-[#EDEEF1] flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong className="text-white">Unlock 15% off:</strong> Add 1 more model to get{' '}
            <strong className="font-accent tabular-nums text-white">
              {formatPrice(REV_CONFIG.twoCarDisplayEachCad)}
            </strong>{' '}
            each automatically.
          </span>
          <a
            href="#/collections/all-models"
            onClick={(e) => {
              e.preventDefault();
              navigate('/collections/all-models');
            }}
            className="underline text-white font-semibold"
          >
            Browse models
          </a>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6 items-start">
        <div className="lg:col-span-8 divide-y divide-[#26262E] border-t border-b border-[#26262E]">
          {cart.map((item, idx) => (
            <div key={`${item.handle}-${item.finish}`} className="py-5 grid grid-cols-[80px_minmax(0,1fr)] gap-4">
              <a
                href={`#/products/${item.handle}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/products/${item.handle}`);
                }}
                className="w-20 h-20 border border-[#26262E] bg-[#141418] overflow-hidden block"
              >
                <ProductVisual
                  title={item.title}
                  finish={item.finish}
                  colorHex={item.colorHex}
                  image={item.image}
                  missingMedia={item.missingMedia}
                  thumb
                  sizes="80px"
                />
              </a>

              <div className="min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <a
                      href={`#/products/${item.handle}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/products/${item.handle}`);
                      }}
                      className="font-display text-base font-bold text-white hover:underline"
                    >
                      {item.title}
                    </a>
                    <div className="text-xs text-[#A4A8B4] mt-0.5">
                      Finish: {item.finish}
                      {item.sku ? ` · ${item.sku}` : ''}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCartItem(idx)}
                    aria-label={`Remove ${item.title} ${item.finish}`}
                    className="inline-flex items-center gap-1 text-xs text-[#A4A8B4] hover:text-white cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="hidden sm:inline">Remove</span>
                  </button>
                </div>

                {cartTotals.hasBundle && (
                  <div className="text-xs font-accent uppercase tracking-[0.06em] text-[#FF8FA0] mt-1.5">
                    Buy 2+, save 15% applied
                  </div>
                )}

                <div className="flex items-center justify-between gap-4 mt-3.5">
                  <div className="inline-flex items-center border border-[#26262E] bg-[#0B0B0D]">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.title}`}
                      onClick={() => stepCartQty(idx, -1)}
                      className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#141418] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-9 text-center font-accent text-sm font-bold tabular-nums">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.title}`}
                      onClick={() => stepCartQty(idx, 1)}
                      className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#141418] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="text-right font-accent tabular-nums">
                    <div className="text-base font-bold text-white">
                      {formatPrice(cartTotals.unitEffective * item.qty)}
                    </div>
                    <div className="text-xs text-[#A4A8B4] line-through">
                      {formatPrice(REV_CONFIG.unitRegCad * item.qty)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sticky Summary */}
        <div className="lg:col-span-4 border border-[#26262E] bg-[#0B0B0D] p-5 lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-bold text-white mb-4">Order summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-[#A4A8B4]">
              <span>Original price</span>
              <span className="font-accent tabular-nums">{formatPrice(cartTotals.regTotal)}</span>
            </div>
            <div className="flex justify-between text-[#FF8FA0]">
              <span>You save ({cartTotals.savePct}%)</span>
              <span className="font-accent tabular-nums">−{formatPrice(cartTotals.savings)}</span>
            </div>
            <div className="flex justify-between text-[#A4A8B4]">
              <span>Tracked shipping</span>
              <span className="text-[#4ADE80] font-semibold">Free</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-white pt-3 mt-2 border-t border-[#26262E]">
              <span>Estimated total</span>
              <span className="font-accent tabular-nums">
                {formatPrice(cartTotals.saleTotal)} {currency.code}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openOverlay('checkout')}
            className="w-full min-h-[48px] bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] transition-colors mt-5 cursor-pointer"
          >
            Check out
          </button>
          <button
            type="button"
            onClick={() => navigate('/collections/all-models')}
            className="w-full min-h-[44px] border border-[#26262E] bg-[#141418] text-sm font-semibold text-[#EDEEF1] hover:border-[#A4A8B4] mt-2.5 cursor-pointer"
          >
            Continue shopping
          </button>
        </div>
      </div>
    </section>
  );
};
