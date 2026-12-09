/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { REV_CONFIG, REV_PRODUCTS } from './data/revoraData';
import { StoreProvider, useStore } from './context/StoreContext';
import {
  AnnouncementMarquee,
  CompareFloatingBar,
  SiteFooter,
  SiteHeader,
  ToastBanner,
} from './components/SiteChrome';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { StoreOverlays } from './components/Overlays';
import { HomeView } from './views/HomeView';
import { CollectionView } from './views/CollectionView';
import { ProductDetailView } from './views/ProductDetailView';
import { CartView } from './views/CartView';
import { SearchView } from './views/SearchView';
import { AccountView } from './views/AccountView';
import {
  AboutView,
  ContactView,
  FaqView,
  NotFoundView,
  PolicyDocView,
  PrivacyChoicesView,
  ShippingView,
} from './views/InfoAndPolicyViews';

const RouteRenderer: React.FC = () => {
  const { route } = useStore();
  const { path, query } = route;

  // Dynamic document title & accessibility sync
  useEffect(() => {
    let title = `${REV_CONFIG.brandName} — 1:24 Die-Cast Scale Models`;
    if (path === '/collections/all-models' || path === '/collections/models') {
      title = `All Models — ${REV_CONFIG.brandName}`;
    } else if (path === '/collections/all') {
      title = `Shop All — ${REV_CONFIG.brandName}`;
    } else if (path.startsWith('/products/')) {
      const handle = decodeURIComponent(path.replace('/products/', ''));
      const prod = REV_PRODUCTS.find((p) => p.handle === handle);
      title = prod ? `${prod.title} — ${REV_CONFIG.brandName}` : `Not Found — ${REV_CONFIG.brandName}`;
    } else if (path === '/cart') {
      title = `Your Cart — ${REV_CONFIG.brandName}`;
    } else if (path === '/search') {
      const q = query.get('q') || '';
      title = q ? `Search: ${q} — ${REV_CONFIG.brandName}` : `Search — ${REV_CONFIG.brandName}`;
    } else if (path === '/pages/faq') {
      title = `FAQ — ${REV_CONFIG.brandName}`;
    } else if (path === '/pages/about') {
      title = `About — ${REV_CONFIG.brandName}`;
    } else if (path === '/pages/shipping') {
      title = `Shipping & Delivery — ${REV_CONFIG.brandName}`;
    } else if (path === '/pages/contact') {
      title = `Contact — ${REV_CONFIG.brandName}`;
    } else if (path === '/pages/data-sharing-opt-out') {
      title = `Your Privacy Choices — ${REV_CONFIG.brandName}`;
    } else if (path === '/account/login') {
      title = `Sign In — ${REV_CONFIG.brandName}`;
    } else if (path === '/account') {
      title = `My Account — ${REV_CONFIG.brandName}`;
    } else if (path.startsWith('/policies/')) {
      title = `Store Policy — ${REV_CONFIG.brandName}`;
    }
    document.title = title;
  }, [path, query]);

  const renderPage = () => {
    if (path === '/') return <HomeView />;
    if (path === '/collections/all-models' || path === '/collections/models') {
      return <CollectionView isAllProducts={false} />;
    }
    if (path === '/collections/all') return <CollectionView isAllProducts />;
    if (path.startsWith('/products/')) {
      const handle = decodeURIComponent(path.replace('/products/', ''));
      return <ProductDetailView handle={handle} />;
    }
    if (path === '/cart') return <CartView />;
    if (path === '/search') return <SearchView initialQuery={query.get('q') || ''} />;
    if (path === '/pages/faq') return <FaqView />;
    if (path === '/pages/about') return <AboutView />;
    if (path === '/pages/shipping') return <ShippingView />;
    if (path === '/pages/contact') return <ContactView />;
    if (path === '/pages/data-sharing-opt-out') return <PrivacyChoicesView />;
    if (
      path === '/policies/privacy-policy' ||
      path === '/policies/refund-policy' ||
      path === '/policies/shipping-policy' ||
      path === '/policies/terms-of-service'
    ) {
      return <PolicyDocView policyPath={path} />;
    }
    if (path === '/account/login') return <AccountView isLogin />;
    if (path === '/account') return <AccountView isLogin={false} />;
    return <NotFoundView />;
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={route.raw}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      >
        {renderPage()}
      </motion.div>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <div className="min-h-screen flex flex-col bg-black text-[#EDEEF1]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[999] focus:bg-white focus:text-black focus:px-4 focus:py-2.5 focus:font-bold"
          >
            Skip to content
          </a>

          <AnnouncementMarquee />
          <SiteHeader />

          <main id="main-content" tabIndex={-1} className="flex-1">
            <RouteRenderer />
          </main>

          <SiteFooter />

          {/* Interactive Overlays & Floating Controls */}
          <CartDrawer />
          <CheckoutModal />
          <StoreOverlays />
          <CompareFloatingBar />
          <ToastBanner />
        </div>
      </StoreProvider>
    </MotionConfig>
  );
}
