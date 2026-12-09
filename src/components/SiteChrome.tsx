import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  Heart,
  Menu,
  Pause,
  Play,
  Scale,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { REV_CONFIG, REV_PRODUCTS } from '../data/revoraData';
import { useStore } from '../context/StoreContext';
import { CurrencyFlag } from './CurrencyFlag';

const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/collections/all-models', label: 'Models' },
  { path: '/collections/all', label: 'Shop all' },
  { path: '/pages/faq', label: 'FAQ' },
  { path: '/pages/about', label: 'About' },
  { path: '/pages/contact', label: 'Contact' },
];

export const AnnouncementMarquee: React.FC = () => {
  const [paused, setPaused] = useState(false);

  const items = [
    'Free tracked shipping',
    'Ships worldwide',
    '30-day damage guarantee',
    'Exhaust mist, lights and sound',
    'Mix any 2+ models · Save 15% automatically',
  ];

  return (
    <div
      className={`revora-marquee-bar relative flex items-center bg-[#0B0B0D] border-b border-[#26262E] font-accent text-[11px] md:text-xs tracking-[0.08em] uppercase min-h-[36px] ${
        paused ? 'is-paused' : ''
      }`}
      aria-label="Store announcements"
    >
      <div className="flex-1 overflow-hidden whitespace-nowrap py-2">
        <div className="revora-marquee-track">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="inline-flex items-center gap-6 md:gap-10 pr-6 md:pr-10 text-[#EDEEF1]/90"
            >
              {items.map((text, idx) => (
                <React.Fragment key={`${dup}-${idx}`}>
                  <span>{text}</span>
                  <span className="text-[#A4A8B4]" aria-hidden="true">
                    ·
                  </span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? 'Play announcements' : 'Pause announcements'}
        className="shrink-0 inline-flex items-center justify-center w-11 h-9 bg-[#0B0B0D] border-l border-[#26262E] text-[#A4A8B4] hover:text-white hover:bg-[#141418] transition-colors cursor-pointer"
      >
        {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
};

export const SiteHeader: React.FC = () => {
  const { route, navigate, currency, cartTotals, garage, openOverlay, activeOverlay } = useStore();

  const isActivePath = (target: string) => {
    if (target === '/collections/all-models' && route.path === '/collections/models') return true;
    return route.path === target;
  };

  return (
    <header className="sticky top-0 z-40 bg-black/92 backdrop-blur-md border-b border-[#26262E]">
      <div className="max-w-[1560px] mx-auto px-3 sm:px-4 md:px-6 xl:px-8 h-14 md:h-16 lg:h-[68px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark + Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => openOverlay('menu')}
            aria-label="Open navigation menu"
            aria-expanded={activeOverlay === 'menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#EDEEF1] hover:bg-[#141418] border border-transparent hover:border-[#26262E] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="font-display text-xl sm:text-2xl font-extrabold italic tracking-[0.04em] uppercase leading-none whitespace-nowrap shrink-0 inline-flex items-center min-h-[44px] text-white"
          >
            {REV_CONFIG.brandName}
          </a>
        </div>

        {/* Zone 2: Single-Line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = isActivePath(link.path);
            return (
              <a
                key={link.path}
                href={`#${link.path}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(link.path);
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative py-2.5 whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-white font-semibold' : 'text-[#A4A8B4] hover:text-white'
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0.5 h-[2px] bg-[#C8102E]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Utility & Cart Actions */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => openOverlay('region')}
            aria-label={`Currency: ${currency.code}`}
            className="hidden md:inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] px-2.5 border border-transparent hover:border-[#26262E] hover:bg-[#141418] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <CurrencyFlag code={currency.countryCode} />
            <span className="font-accent text-xs text-[#A4A8B4] hidden xl:inline">{currency.code}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#A4A8B4]" />
          </button>

          <button
            type="button"
            onClick={() => openOverlay('search')}
            aria-label="Search models"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-transparent hover:border-[#26262E] hover:bg-[#141418] transition-colors cursor-pointer"
          >
            <Search className="w-[19px] h-[19px]" />
          </button>

          <button
            type="button"
            onClick={() => openOverlay('garage')}
            aria-label={`Saved garage, ${garage.length} ${garage.length === 1 ? 'model' : 'models'}`}
            className="relative hidden sm:inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-transparent hover:border-[#26262E] hover:bg-[#141418] transition-colors cursor-pointer"
          >
            <Heart className={`w-[19px] h-[19px] ${garage.length > 0 ? 'text-[#C8102E] fill-[#C8102E]' : ''}`} />
            {garage.length > 0 && (
              <span className="absolute top-1.5 right-1 font-accent text-[10px] font-bold bg-[#1C1C22] border border-[#3A3A46] text-white min-w-[16px] h-4 px-1 flex items-center justify-center rounded-full">
                {garage.length}
              </span>
            )}
          </button>

          <a
            href="#/account"
            onClick={(e) => {
              e.preventDefault();
              navigate('/account');
            }}
            aria-label="Account"
            className="hidden md:inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-transparent hover:border-[#26262E] hover:bg-[#141418] transition-colors"
          >
            <User className="w-[19px] h-[19px]" />
          </a>

          <button
            type="button"
            onClick={() => openOverlay('cart')}
            aria-label={`Shopping cart, ${cartTotals.totalQty} ${cartTotals.totalQty === 1 ? 'item' : 'items'}`}
            className="relative inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] px-2.5 lg:px-3.5 border border-[#26262E] bg-[#0B0B0D] hover:border-[#3A3A46] hover:bg-[#141418] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            <span className="hidden lg:inline text-sm font-semibold">Cart</span>
            <motion.span
              key={cartTotals.totalQty}
              initial={{ scale: 0.75 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 520, damping: 22 }}
              className="bg-[#C8102E] text-white font-accent text-[11px] font-bold min-w-[20px] h-5 px-1.5 rounded-full inline-flex items-center justify-center"
            >
              {cartTotals.totalQty}
            </motion.span>
          </button>
        </div>
      </div>
    </header>
  );
};

export const SiteFooter: React.FC = () => {
  const { navigate, route } = useStore();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribedEmail(trimmed);
    setEmail('');
  };

  const isPdp = route.path.startsWith('/products/');

  return (
    <footer
      className={`border-t border-[#26262E] bg-[#0B0B0D] mt-14 pt-10 text-sm ${
        isPdp ? 'pb-28 md:pb-12' : 'pb-12'
      }`}
    >
      <div className="max-w-[1560px] mx-auto px-3 sm:px-4 md:px-6 xl:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8">
          <div className="md:col-span-7">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="font-display text-xl font-extrabold italic uppercase tracking-[0.04em] text-white inline-block"
            >
              {REV_CONFIG.brandName}
            </a>
            <p className="text-[#A4A8B4] mt-2 max-w-md leading-relaxed">
              Detailed 1:24 die-cast collector models with ultrasonic cool-water exhaust mist, LEDs, and engine sound.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 mt-4 text-[#A4A8B4]">
              {[
                { path: '/collections/all-models', label: 'All models' },
                { path: '/pages/faq', label: 'FAQ' },
                { path: '/pages/shipping', label: 'Shipping' },
                { path: '/pages/about', label: 'About' },
                { path: '/pages/contact', label: 'Contact' },
                { path: '/cart', label: 'Cart' },
                { path: '/account', label: 'Account' },
              ].map((link) => (
                <a
                  key={link.path}
                  href={`#${link.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(link.path);
                  }}
                  className="min-h-[40px] inline-flex items-center hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-5">
            <strong className="block text-white font-semibold mb-1">New models first.</strong>
            <p className="text-[#A4A8B4] text-xs mb-3">
              New collector castings, restock alerts for Chrome finishes, and shipping updates.
            </p>
            <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row gap-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Newsletter email
              </label>
              <input
                id="newsletter-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-invalid={error ? 'true' : undefined}
                className="flex-1 min-h-[44px] bg-black border border-[#26262E] focus:border-white px-3.5 text-sm text-white placeholder:text-[#A4A8B4]/60"
              />
              <button
                type="submit"
                className="min-h-[44px] px-5 bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Join list
              </button>
            </form>
            {error && (
              <p role="alert" className="text-xs text-[#FF8FA0] mt-2">
                {error}
              </p>
            )}
            {subscribedEmail && (
              <div
                role="status"
                aria-live="polite"
                className="mt-3 border border-[#3A3A46] bg-[#141418] px-3.5 py-2.5 text-xs text-[#EDEEF1]"
              >
                <span className="font-accent uppercase text-[#FF8FA0] mr-2">Demo Preview</span>
                <strong>{subscribedEmail}</strong> added to the Revora drop list locally.
              </div>
            )}
          </div>
        </div>

        <div className="pt-5 border-t border-[#26262E] flex flex-wrap items-center justify-between gap-4 text-xs text-[#A4A8B4]">
          <span>© 2026 {REV_CONFIG.legalName} · {REV_CONFIG.brandName} Scale Models</span>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {[
              { path: '/policies/privacy-policy', label: 'Privacy policy' },
              { path: '/policies/refund-policy', label: 'Refund policy' },
              { path: '/policies/shipping-policy', label: 'Shipping policy' },
              { path: '/policies/terms-of-service', label: 'Terms of service' },
              { path: '/pages/data-sharing-opt-out', label: 'Your Privacy Choices' },
            ].map((pol) => (
              <a
                key={pol.path}
                href={`#${pol.path}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(pol.path);
                }}
                className="min-h-[36px] inline-flex items-center hover:text-white transition-colors"
              >
                {pol.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export const CompareFloatingBar: React.FC = () => {
  const { compareList, toggleCompare, clearCompare, openOverlay, route } = useStore();
  if (compareList.length === 0) return null;

  const isPdp = route.path.startsWith('/products/');
  const items = compareList
    .map((handle) => REV_PRODUCTS.find((p) => p.handle === handle))
    .filter(Boolean);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className={`fixed right-4 z-30 bg-[#141418]/95 backdrop-blur-md border border-[#3A3A46] shadow-2xl px-3.5 py-2.5 flex items-center gap-3 max-w-[calc(100vw-32px)] ${
          isPdp ? 'bottom-20 md:bottom-5' : 'bottom-5'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Scale className="w-4 h-4 text-[#C8102E] shrink-0" />
          <div className="text-xs truncate">
            <strong className="text-white">Compare ({items.length}/3)</strong>
            <span className="hidden sm:inline text-[#A4A8B4] ml-2">
              {items.map((p) => p!.title.replace('Revora ', '')).join(' · ')}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => openOverlay('compare')}
            className="px-3 py-1.5 bg-white text-black text-xs font-semibold hover:bg-[#E1E3E8] transition-colors cursor-pointer whitespace-nowrap"
          >
            Compare now
          </button>
          <button
            type="button"
            onClick={clearCompare}
            aria-label="Clear compare list"
            className="p-1.5 text-[#A4A8B4] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Hidden individual remove for accessibility if needed */}
        <span className="sr-only">
          {items.map((p) => (
            <button key={p!.handle} type="button" onClick={() => toggleCompare(p!.handle)}>
              Remove {p!.title}
            </button>
          ))}
        </span>
      </motion.div>
    </AnimatePresence>
  );
};

export const ToastBanner: React.FC = () => {
  const { toastMessage } = useStore();
  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed left-1/2 -translate-x-1/2 bottom-5 z-[80] bg-white text-black text-sm font-semibold px-4 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.65)] max-w-[calc(100vw-24px)] text-center"
        >
          {toastMessage}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
