import React, { useState } from 'react';
import { Heart, Package, Truck } from 'lucide-react';
import { REV_PRODUCTS } from '../data/revoraData';
import { useStore } from '../context/StoreContext';
import { getFirstAvailableVariant } from '../utils/pricing';
import { ProductVisual } from '../components/ProductVisual';

interface AccountViewProps {
  isLogin?: boolean;
}

export const AccountView: React.FC<AccountViewProps> = ({ isLogin = false }) => {
  const {
    demoUserEmail,
    signInDemo,
    signOutDemo,
    orders,
    garage,
    navigate,
    openOverlay,
  } = useStore();

  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [emailErr, setEmailErr] = useState('');

  if (isLogin) {
    const handleEmailSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const val = emailInput.trim();
      if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        setEmailErr('Please enter a valid email address.');
        return;
      }
      setEmailErr('');
      signInDemo(val, passwordInput || undefined);
    };

    return (
      <section className="max-w-[540px] mx-auto px-4 py-10 md:py-14">
        <h1 className="font-display font-bold text-white text-3xl sm:text-4xl mb-3">
          Sign in or create account
        </h1>
        <div className="border border-[#3A3A46] bg-[#141418] p-3.5 text-xs text-[#EDEEF1] mb-6">
          <span className="font-accent uppercase text-[#FF8FA0] mr-2">Demo Preview</span>
          Simulated collector sign-in flow—no real OTP email is sent. Sign in to view simulated orders and your saved Garage.
        </div>

        <div className="space-y-4">
          <button
            type="button"
            onClick={() => signInDemo('alex.mercer@revora.demo', 'RevoraDemo!2026')}
            className="w-full min-h-[46px] bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] transition-colors cursor-pointer"
          >
            Sign in as Alex Mercer (2 orders · CAD)
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => signInDemo('maya.lin@revora.demo', 'RevoraDemo!2026')}
              className="min-h-[40px] border border-[#26262E] text-xs text-[#EDEEF1] hover:border-white transition-colors cursor-pointer px-2"
            >
              Maya Lin (1 order · USD)
            </button>
            <button
              type="button"
              onClick={() => signInDemo('liam.vance@revora.demo', 'RevoraDemo!2026')}
              className="min-h-[40px] border border-[#26262E] text-xs text-[#EDEEF1] hover:border-white transition-colors cursor-pointer px-2"
            >
              Liam Vance (0 orders · GBP)
            </button>
          </div>

          <div className="text-center text-xs text-[#A4A8B4] font-accent uppercase tracking-[0.1em]">
            Or continue with email
          </div>

          <form onSubmit={handleEmailSubmit} noValidate className="space-y-3">
            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold text-[#EDEEF1] mb-1.5">
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="you@example.com"
                aria-invalid={emailErr ? 'true' : undefined}
                className="w-full min-h-[46px] bg-[#0B0B0D] border border-[#26262E] focus:border-white px-3.5 text-sm text-white"
              />
            </div>
            <div>
              <label htmlFor="login-password" className="block text-xs font-semibold text-[#EDEEF1] mb-1.5">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="RevoraDemo!2026"
                className="w-full min-h-[46px] bg-[#0B0B0D] border border-[#26262E] focus:border-white px-3.5 text-sm text-white"
              />
              {emailErr && (
                <p role="alert" className="text-xs text-[#FF8FA0] mt-1.5">
                  {emailErr}
                </p>
              )}
            </div>
            <button
              type="submit"
              className="w-full min-h-[46px] border border-[#26262E] bg-[#141418] hover:border-[#A4A8B4] text-sm font-semibold text-white cursor-pointer"
            >
              Continue with Email OTP (Demo)
            </button>
          </form>
        </div>
      </section>
    );
  }

  const activeEmail = demoUserEmail || 'collector@revora.com';
  const savedModels = garage
    .map((h) => REV_PRODUCTS.find((p) => p.handle === h))
    .filter(Boolean);

  return (
    <section className="max-w-[960px] mx-auto px-4 py-10 md:py-14 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#26262E] pb-5">
        <div>
          <h1 className="font-display font-bold text-white text-3xl sm:text-4xl">My Account</h1>
          <p className="text-sm text-[#A4A8B4] mt-1">
            Signed in as <strong className="text-white">{activeEmail}</strong> · Local demo session
          </p>
        </div>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/collections/all-models')}
            className="min-h-[42px] px-4 bg-white text-black text-xs sm:text-sm font-semibold cursor-pointer"
          >
            Shop models
          </button>
          <button
            type="button"
            onClick={signOutDemo}
            className="min-h-[42px] px-4 border border-[#26262E] bg-[#141418] text-xs sm:text-sm font-semibold text-[#EDEEF1] hover:border-[#A4A8B4] cursor-pointer"
          >
            Sign out
          </button>
        </div>
      </div>

      {/* Simulated Orders Section */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Package className="w-4 h-4 text-[#C8102E]" />
          <h2 className="font-display text-xl font-bold text-white">
            Order history ({orders.length})
          </h2>
        </div>

        {orders.length === 0 ? (
          <div className="border border-[#26262E] bg-[#0B0B0D] p-6">
            <p className="text-sm text-[#A4A8B4]">
              No demo orders placed yet. Add models to your cart and complete the simulated checkout to preview live order tracking here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="border border-[#26262E] bg-[#0B0B0D] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#26262E] pb-3.5">
                  <div>
                    <div className="font-display text-base font-bold text-white">{order.id}</div>
                    <div className="text-xs text-[#A4A8B4] mt-0.5">
                      Placed {order.createdAt} · {order.paymentMethod} · Tracking{' '}
                      <span className="font-accent text-white">{order.trackingNumber}</span>
                    </div>
                  </div>
                  <div className="text-right font-accent tabular-nums">
                    <div className="text-base font-bold text-white">{order.totalFormatted}</div>
                    <div className="text-xs text-[#4ADE80]">Saved {order.savingsFormatted}</div>
                  </div>
                </div>

                {/* Items */}
                <div className="flex flex-wrap gap-3">
                  {order.items.map((item) => (
                    <div
                      key={`${order.id}-${item.handle}-${item.finish}`}
                      className="flex items-center gap-2.5 border border-[#26262E] bg-[#141418] p-2 pr-3"
                    >
                      <div className="w-11 h-11 overflow-hidden shrink-0">
                        <ProductVisual
                          title={item.title}
                          finish={item.finish}
                          colorHex={item.colorHex}
                          image={item.image}
                          missingMedia={item.missingMedia}
                          thumb
                          sizes="44px"
                        />
                      </div>
                      <div className="text-xs">
                        <div className="font-semibold text-white">{item.title}</div>
                        <div className="text-[#A4A8B4]">
                          {item.finish} × {item.qty}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tracking Progress */}
                <div>
                  <div className="text-xs text-[#A4A8B4] flex items-center gap-1.5 mb-2">
                    <Truck className="w-3.5 h-3.5 text-[#C8102E]" />
                    Shipping to {order.shippingAddress}, {order.cityCountry} · ETA {order.eta}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {order.steps.map((step) => (
                      <div
                        key={step.label}
                        className={`p-2.5 border text-xs ${
                          step.current
                            ? 'border-white bg-[#1C1C22]'
                            : step.completed
                              ? 'border-[#4ADE80]/40 bg-[#141418]'
                              : 'border-[#26262E] bg-[#0B0B0D] opacity-60'
                        }`}
                      >
                        <div className="font-semibold text-white">{step.label}</div>
                        <div className="text-[11px] text-[#A4A8B4] mt-0.5">{step.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Saved Garage Preview */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-[#C8102E] fill-[#C8102E]" />
            <h2 className="font-display text-xl font-bold text-white">
              Saved Garage ({savedModels.length})
            </h2>
          </div>
          {savedModels.length > 0 && (
            <button
              type="button"
              onClick={() => openOverlay('garage')}
              className="text-xs underline text-[#A4A8B4] hover:text-white cursor-pointer"
            >
              Manage Garage
            </button>
          )}
        </div>

        {savedModels.length === 0 ? (
          <div className="border border-[#26262E] bg-[#0B0B0D] p-6 text-sm text-[#A4A8B4]">
            No models saved yet. Use the heart button on any product card to build your Garage shortlist.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {savedModels.map((p) => {
              if (!p) return null;
              const hv = getFirstAvailableVariant(p);
              return (
                <a
                  key={p.handle}
                  href={`#/products/${p.handle}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/products/${p.handle}`);
                  }}
                  className="border border-[#26262E] bg-[#0B0B0D] hover:border-[#A4A8B4] p-2.5 transition-colors block"
                >
                  <div className="aspect-square bg-[#141418] mb-2 overflow-hidden">
                    <ProductVisual
                      title={p.title}
                      finish={hv.finish}
                      colorHex={hv.colorHex}
                      image={hv.image}
                      missingMedia={hv.missingMedia}
                      sizes="200px"
                    />
                  </div>
                  <div className="text-xs font-semibold text-white truncate">{p.title}</div>
                  <div className="text-[11px] text-[#A4A8B4] mt-0.5">{hv.finish}</div>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
