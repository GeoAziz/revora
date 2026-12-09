import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { REV_CONFIG } from '../data/revoraData';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from './ProductVisual';

export const CartDrawer: React.FC = () => {
  const {
    activeOverlay,
    closeOverlay,
    openOverlay,
    cart,
    cartTotals,
    currency,
    formatPrice,
    stepCartQty,
    removeCartItem,
    navigate,
  } = useStore();

  const isOpen = activeOverlay === 'cart';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeOverlay();
          }}
          className="fixed inset-0 z-60 bg-black/75 backdrop-blur-[2px] flex justify-end"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="w-full max-w-[min(440px,95vw)] h-[100dvh] bg-[#0B0B0D] border-l border-[#26262E] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#26262E] min-h-[56px] shrink-0">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-[#C8102E]" />
                <strong id="cart-drawer-title" className="font-display text-base font-bold text-white">
                  Cart ({cartTotals.totalQty})
                </strong>
              </div>
              <button
                type="button"
                onClick={closeOverlay}
                aria-label="Close cart"
                className="w-10 h-10 inline-flex items-center justify-center text-[#A4A8B4] hover:text-white hover:bg-[#141418] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4 revora-scroll">
              {cartTotals.totalQty === 0 ? (
                <div className="text-center py-14 px-4">
                  <div className="w-12 h-12 mx-auto mb-4 border border-[#26262E] bg-[#141418] flex items-center justify-center text-[#A4A8B4]">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <p className="font-display text-lg font-bold text-white mb-1.5">
                    Your cart is empty
                  </p>
                  <p className="text-sm text-[#A4A8B4] mb-6">
                    Add any 2+ models or finishes to unlock 15% off automatically.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/collections/all-models')}
                    className="min-h-[44px] px-5 bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] transition-colors cursor-pointer"
                  >
                    Shop all models
                  </button>
                </div>
              ) : (
                <>
                  {/* Bundle Progress Callout */}
                  {cartTotals.totalQty === 1 ? (
                    <div className="border border-[#C8102E]/45 bg-[#C8102E]/12 p-3 text-xs text-[#EDEEF1] mb-4">
                      <strong className="text-white">Almost there:</strong> Add 1 more model to unlock{' '}
                      <strong className="text-white">15% off</strong> (
                      <span className="font-accent tabular-nums">
                        {formatPrice(REV_CONFIG.twoCarDisplayEachCad)}
                      </span>{' '}
                      each).
                      <div className="h-1 bg-[#26262E] mt-2 overflow-hidden">
                        <div className="h-full w-1/2 bg-[#C8102E]" />
                      </div>
                    </div>
                  ) : (
                    <div className="border border-[#4ADE80]/40 bg-[#4ADE80]/10 p-3 text-xs text-[#EDEEF1] mb-4">
                      <strong className="text-[#4ADE80]">15% bundle unlocked!</strong> You are saving{' '}
                      <strong className="font-accent tabular-nums text-white">
                        {formatPrice(cartTotals.savings)}
                      </strong>{' '}
                      total on this order.
                      <div className="h-1 bg-[#26262E] mt-2 overflow-hidden">
                        <div className="h-full w-full bg-[#4ADE80]" />
                      </div>
                    </div>
                  )}

                  {/* Cart Lines */}
                  <div className="divide-y divide-[#26262E]">
                    {cart.map((item, idx) => (
                      <div key={`${item.handle}-${item.finish}`} className="py-3.5 grid grid-cols-[68px_minmax(0,1fr)] gap-3">
                        <a
                          href={`#/products/${item.handle}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`/products/${item.handle}`);
                          }}
                          className="w-[68px] h-[68px] border border-[#26262E] bg-[#141418] overflow-hidden block"
                        >
                          <ProductVisual
                            title={item.title}
                            finish={item.finish}
                            colorHex={item.colorHex}
                            image={item.image}
                            missingMedia={item.missingMedia}
                            thumb
                            sizes="68px"
                          />
                        </a>

                        <div className="min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <a
                              href={`#/products/${item.handle}`}
                              onClick={(e) => {
                                e.preventDefault();
                                navigate(`/products/${item.handle}`);
                              }}
                              className="text-sm font-semibold text-white hover:underline leading-snug"
                            >
                              {item.title}
                            </a>
                            <button
                              type="button"
                              onClick={() => removeCartItem(idx)}
                              aria-label={`Remove ${item.title} ${item.finish}`}
                              className="p-1 text-[#A4A8B4] hover:text-white transition-colors cursor-pointer shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="text-xs text-[#A4A8B4] mt-0.5">
                            Finish: {item.finish}
                            {item.sku ? ` · ${item.sku}` : ''}
                          </div>

                          {cartTotals.hasBundle && (
                            <div className="text-[11px] font-accent uppercase tracking-[0.06em] text-[#FF8FA0] mt-1">
                              Buy 2+, save 15% applied
                            </div>
                          )}

                          <div className="flex items-center justify-between gap-2 mt-2.5">
                            <div className="inline-flex items-center border border-[#26262E] bg-black">
                              <button
                                type="button"
                                aria-label={`Decrease quantity of ${item.title}`}
                                onClick={() => stepCartQty(idx, -1)}
                                className="w-9 h-9 inline-flex items-center justify-center hover:bg-[#141418] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-8 text-center font-accent text-xs font-bold tabular-nums">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase quantity of ${item.title}`}
                                onClick={() => stepCartQty(idx, 1)}
                                className="w-9 h-9 inline-flex items-center justify-center hover:bg-[#141418] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="text-right font-accent tabular-nums">
                              <div className="text-sm font-bold text-white">
                                {formatPrice(cartTotals.unitEffective * item.qty)}
                              </div>
                              <div className="text-[11px] text-[#A4A8B4] line-through">
                                {formatPrice(REV_CONFIG.unitRegCad * item.qty)}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Footer Summary */}
            {cartTotals.totalQty > 0 && (
              <div className="border-t border-[#26262E] bg-[#141418] p-4 shrink-0">
                <div className="space-y-1.5 text-xs mb-3.5">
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
                  <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-[#26262E]">
                    <span>Estimated total</span>
                    <span className="font-accent tabular-nums">
                      {formatPrice(cartTotals.saleTotal)} {currency.code}
                    </span>
                  </div>
                </div>

                <div className="grid gap-2">
                  <button
                    type="button"
                    onClick={() => openOverlay('checkout')}
                    className="w-full min-h-[46px] bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] transition-colors cursor-pointer"
                  >
                    Check out
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/cart')}
                    className="w-full min-h-[42px] bg-[#0B0B0D] border border-[#26262E] text-[#EDEEF1] hover:border-[#A4A8B4] text-sm font-semibold transition-colors cursor-pointer"
                  >
                    View full cart
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
