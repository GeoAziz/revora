import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { collection, doc, getDoc, getDocs, query, serverTimestamp, setDoc, where } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import {
  CurrencyCode,
  CurrencyConfig,
  Product,
  REV_CURRENCIES,
  REV_PRODUCTS,
  REV_REVIEWS,
  ReviewItemData,
  VehicleCategory,
} from '../data/revoraData';
import {
  calcQtyPricingCad,
  convertCad,
  formatMoney,
  getFirstAvailableVariant,
  PricingBreakdown,
} from '../utils/pricing';

export interface CartItem {
  handle: string;
  title: string;
  finish: string;
  sku: string | null;
  qty: number;
  colorHex: string;
  image?: string;
  missingMedia?: boolean;
}

export interface OrderTrackingStep {
  label: string;
  detail: string;
  completed: boolean;
  current?: boolean;
}

export interface SimulatedOrder {
  id: string;
  createdAt: string;
  customerName: string;
  email: string;
  shippingAddress: string;
  cityCountry: string;
  paymentMethod: string;
  currencyCode: CurrencyCode;
  totalFormatted: string;
  savingsFormatted: string;
  itemCount: number;
  items: CartItem[];
  eta: string;
  trackingNumber: string;
  steps: OrderTrackingStep[];
}

export type OverlayType =
  | 'menu'
  | 'cart'
  | 'search'
  | 'filter'
  | 'choose'
  | 'zoom'
  | 'region'
  | 'garage'
  | 'compare'
  | 'checkout'
  | null;

export type AvailabilityFilter = 'all' | 'in' | 'out';
export type SortOption = 'featured' | 'alpha-asc' | 'alpha-desc' | 'price-asc' | 'price-desc' | 'rating-desc';

interface RouteState {
  raw: string;
  path: string;
  query: URLSearchParams;
}

const STORAGE_KEYS = {
  cart: 'revora_cart_v1',
  currency: 'revora_currency_v1',
  garage: 'revora_garage_v1',
  compare: 'revora_compare_v1',
  orders: 'revora_orders_v1',
  privacy: 'revora_privacy_optout_v1',
  user: 'revora_demo_user_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

function parseHash(): RouteState {
  const rawHash = window.location.hash || '#/';
  const stripped = rawHash.replace(/^#/, '') || '/';
  const [pathOnly, queryStr] = stripped.split('?');
  const normalizedPath = pathOnly.length > 1 ? pathOnly.replace(/\/+$/, '') : '/';
  return {
    raw: stripped,
    path: normalizedPath,
    query: new URLSearchParams(queryStr || ''),
  };
}

function loadInitialCart(): CartItem[] {
  const saved = readStorage<unknown>(STORAGE_KEYS.cart, []);
  if (!Array.isArray(saved)) return [];
  const valid: CartItem[] = [];
  for (const item of saved) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Partial<CartItem>;
    if (typeof rec.handle !== 'string' || typeof rec.finish !== 'string') continue;
    const product = REV_PRODUCTS.find((p) => p.handle === rec.handle);
    if (!product) continue;
    const variant = product.variants.find((v) => v.finish === rec.finish && v.available);
    if (!variant) continue;
    const qty = Math.max(1, Math.min(99, Number(rec.qty) || 1));
    valid.push({
      handle: product.handle,
      title: product.title,
      finish: variant.finish,
      sku: variant.id,
      qty,
      colorHex: variant.colorHex,
      image: variant.image,
      missingMedia: !!variant.missingMedia,
    });
  }
  return valid;
}

interface StoreContextValue {
  products: Product[];
  reviews: ReviewItemData[];
  route: RouteState;
  navigate: (to: string) => void;
  currency: CurrencyConfig;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (cadAmount: number) => string;
  convertPrice: (cadAmount: number) => number;
  cart: CartItem[];
  cartTotals: PricingBreakdown & { totalQty: number };
  addToCart: (handle: string, variantIdx: number, qty?: number, openDrawer?: boolean) => void;
  stepCartQty: (idx: number, delta: number) => void;
  removeCartItem: (idx: number) => void;
  clearCart: () => void;
  garage: string[];
  toggleGarage: (handle: string) => void;
  isInGarage: (handle: string) => boolean;
  compareList: string[];
  toggleCompare: (handle: string) => void;
  clearCompare: () => void;
  isInCompare: (handle: string) => boolean;
  orders: SimulatedOrder[];
  placeSimulatedOrder: (details: {
    customerName: string;
    email: string;
    shippingAddress: string;
    cityCountry: string;
    paymentMethod: string;
  }) => SimulatedOrder;
  demoUserEmail: string | null;
  signInDemo: (email: string, password?: string) => Promise<void> | void;
  signOutDemo: () => void;
  privacyOptOut: boolean;
  togglePrivacyOptOut: () => void;
  // Collection state
  filterAvail: AvailabilityFilter;
  setFilterAvail: (val: AvailabilityFilter) => void;
  filterCategory: VehicleCategory | 'all';
  setFilterCategory: (val: VehicleCategory | 'all') => void;
  filterMinPrice: number | null;
  filterMaxPrice: number | null;
  setPriceRange: (min?: string, max?: string) => void;
  resetFilters: () => void;
  sortBy: SortOption | null;
  setSortBy: (val: SortOption) => void;
  altGrid: boolean;
  toggleAltGrid: () => void;
  // Overlays
  activeOverlay: OverlayType;
  openOverlay: (overlay: OverlayType) => void;
  closeOverlay: () => void;
  chooseHandle: string | null;
  openChooseSheet: (handle: string) => void;
  zoomTarget: { handle: string; variantIdx: number } | null;
  openZoom: (handle: string, variantIdx: number) => void;
  setZoomVariantIdx: (idx: number) => void;
  // Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
  // Helper
  getProductByHandle: (handle: string) => Product | undefined;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteState>(() => parseHash());
  const [currency, setCurrencyState] = useState<CurrencyConfig>(() => {
    const saved = readStorage<CurrencyCode | null>(STORAGE_KEYS.currency, null);
    return REV_CURRENCIES.find((c) => c.code === saved) || REV_CURRENCIES[0];
  });
  const [cart, setCart] = useState<CartItem[]>(() => loadInitialCart());
  const [garage, setGarage] = useState<string[]>(() => {
    const saved = readStorage<unknown>(STORAGE_KEYS.garage, []);
    return Array.isArray(saved) ? saved.filter((h): h is string => typeof h === 'string') : [];
  });
  const [compareList, setCompareList] = useState<string[]>(() => {
    const saved = readStorage<unknown>(STORAGE_KEYS.compare, []);
    return Array.isArray(saved) ? saved.filter((h): h is string => typeof h === 'string').slice(0, 3) : [];
  });
  const [orders, setOrders] = useState<SimulatedOrder[]>(() => {
    const saved = readStorage<unknown>(STORAGE_KEYS.orders, []);
    return Array.isArray(saved) ? (saved as SimulatedOrder[]) : [];
  });
  const [demoUserEmail, setDemoUserEmail] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.user, null),
  );
  const [privacyOptOut, setPrivacyOptOut] = useState<boolean>(() =>
    Boolean(readStorage<boolean>(STORAGE_KEYS.privacy, false)),
  );

  // Filters
  const [filterAvail, setFilterAvail] = useState<AvailabilityFilter>('all');
  const [filterCategory, setFilterCategory] = useState<VehicleCategory | 'all'>('all');
  const [filterMinPrice, setFilterMinPrice] = useState<number | null>(null);
  const [filterMaxPrice, setFilterMaxPrice] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<SortOption | null>(null);
  const [altGrid, setAltGrid] = useState(false);

  // Overlays & toast
  const [activeOverlay, setActiveOverlay] = useState<OverlayType>(null);
  const [chooseHandle, setChooseHandle] = useState<string | null>(null);
  const [zoomTarget, setZoomTarget] = useState<{ handle: string; variantIdx: number } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const cartOpenTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2600);
  }, []);

  // Hash routing sync
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Lock body scroll & close on Escape when overlay open
  useEffect(() => {
    if (!activeOverlay) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveOverlay(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeOverlay]);

  // Persist changes
  useEffect(() => writeStorage(STORAGE_KEYS.cart, cart), [cart]);
  useEffect(() => writeStorage(STORAGE_KEYS.currency, currency.code), [currency.code]);
  useEffect(() => writeStorage(STORAGE_KEYS.garage, garage), [garage]);
  useEffect(() => writeStorage(STORAGE_KEYS.compare, compareList), [compareList]);
  useEffect(() => writeStorage(STORAGE_KEYS.orders, orders), [orders]);
  useEffect(() => writeStorage(STORAGE_KEYS.privacy, privacyOptOut), [privacyOptOut]);
  useEffect(() => writeStorage(STORAGE_KEYS.user, demoUserEmail), [demoUserEmail]);

  const navigate = useCallback((to: string) => {
    const normalized = to.startsWith('#') ? to : `#${to.startsWith('/') ? to : `/${to}`}`;
    setActiveOverlay(null);
    if (window.location.hash === normalized) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = normalized;
    }
  }, []);

  const setCurrency = useCallback(
    (code: CurrencyCode) => {
      const next = REV_CURRENCIES.find((c) => c.code === code) || REV_CURRENCIES[0];
      if (next.code !== currency.code) {
        const prevRate = currency.rate;
        setFilterMinPrice((prev) => {
          if (prev === null) return null;
          const cad = prev / prevRate;
          return next.zeroDecimal ? Math.round(cad * next.rate) : Number((cad * next.rate).toFixed(2));
        });
        setFilterMaxPrice((prev) => {
          if (prev === null) return null;
          const cad = prev / prevRate;
          return next.zeroDecimal ? Math.round(cad * next.rate) : Number((cad * next.rate).toFixed(2));
        });
      }
      setCurrencyState(next);
      setActiveOverlay(null);
      showToast(`Currency updated to ${next.country} (${next.code})`);
    },
    [currency, showToast],
  );

  const formatPrice = useCallback((cadAmount: number) => formatMoney(cadAmount, currency), [currency]);
  const convertPrice = useCallback((cadAmount: number) => convertCad(cadAmount, currency), [currency]);

  const cartTotals = useMemo(() => {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    return { totalQty, ...calcQtyPricingCad(totalQty) };
  }, [cart]);

  const addToCart = useCallback(
    (handle: string, variantIdx: number, qty = 1, openDrawer = true) => {
      const product = REV_PRODUCTS.find((p) => p.handle === handle);
      if (!product) return;
      const variant = product.variants[variantIdx] || getFirstAvailableVariant(product);
      if (!variant || !variant.available) return;

      const addQty = Math.max(1, Math.min(99, qty));
      setCart((prev) => {
        const existingIdx = prev.findIndex((i) => i.handle === handle && i.finish === variant.finish);
        if (existingIdx >= 0) {
          const updated = [...prev];
          updated[existingIdx] = {
            ...updated[existingIdx],
            qty: Math.min(99, updated[existingIdx].qty + addQty),
          };
          return updated;
        }
        return [
          ...prev,
          {
            handle: product.handle,
            title: product.title,
            finish: variant.finish,
            sku: variant.id,
            qty: addQty,
            colorHex: variant.colorHex,
            image: variant.image,
            missingMedia: !!variant.missingMedia,
          },
        ];
      });

      showToast(`Added ${product.title} (${variant.finish})`);
      if (openDrawer) {
        if (cartOpenTimerRef.current) window.clearTimeout(cartOpenTimerRef.current);
        cartOpenTimerRef.current = window.setTimeout(() => setActiveOverlay('cart'), 180);
      }
    },
    [showToast],
  );

  const stepCartQty = useCallback((idx: number, delta: number) => {
    setCart((prev) => {
      if (!prev[idx]) return prev;
      const nextQty = prev[idx].qty + delta;
      if (nextQty <= 0) {
        return prev.filter((_, i) => i !== idx);
      }
      const next = [...prev];
      next[idx] = { ...next[idx], qty: Math.min(99, nextQty) };
      return next;
    });
  }, []);

  const removeCartItem = useCallback((idx: number) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleGarage = useCallback(
    (handle: string) => {
      const product = REV_PRODUCTS.find((p) => p.handle === handle);
      setGarage((prev) => {
        const exists = prev.includes(handle);
        if (exists) {
          showToast(`Removed ${product?.title ?? 'model'} from Garage`);
          return prev.filter((h) => h !== handle);
        }
        showToast(`Saved ${product?.title ?? 'model'} to Garage`);
        return [...prev, handle];
      });
    },
    [showToast],
  );

  const isInGarage = useCallback((handle: string) => garage.includes(handle), [garage]);

  const toggleCompare = useCallback(
    (handle: string) => {
      const product = REV_PRODUCTS.find((p) => p.handle === handle);
      setCompareList((prev) => {
        if (prev.includes(handle)) {
          return prev.filter((h) => h !== handle);
        }
        if (prev.length >= 3) {
          showToast('Compare holds up to 3 models — remove one first');
          return prev;
        }
        showToast(`Added ${product?.title ?? 'model'} to Compare`);
        return [...prev, handle];
      });
    },
    [showToast],
  );

  const clearCompare = useCallback(() => setCompareList([]), []);
  const isInCompare = useCallback((handle: string) => compareList.includes(handle), [compareList]);

  const placeSimulatedOrder = useCallback(
    (details: {
      customerName: string;
      email: string;
      shippingAddress: string;
      cityCountry: string;
      paymentMethod: string;
    }): SimulatedOrder => {
      const orderNum = `REV-${Math.floor(100000 + Math.random() * 899999)}`;
      const trackingNum = `RVX${Math.floor(100000000 + Math.random() * 899999999)}CA`;
      const newOrder: SimulatedOrder = {
        id: orderNum,
        createdAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        customerName: details.customerName,
        email: details.email,
        shippingAddress: details.shippingAddress,
        cityCountry: details.cityCountry,
        paymentMethod: details.paymentMethod,
        currencyCode: currency.code,
        totalFormatted: `${formatMoney(cartTotals.saleTotal, currency)} ${currency.code}`,
        savingsFormatted: formatMoney(cartTotals.savings, currency),
        itemCount: cartTotals.totalQty,
        items: [...cart],
        eta: 'Dec 21 – Jan 5',
        trackingNumber: trackingNum,
        steps: [
          { label: 'Order Confirmed', detail: 'Collector reservation logged', completed: true },
          { label: 'Quality & Mist Check', detail: 'Ultrasonic & LED inspection', completed: true, current: true },
          { label: 'Foam-Box Dispatch', detail: '3–7 business days processing', completed: false },
          { label: 'Tracked Delivery', detail: 'Estimated Dec 21 – Jan 5', completed: false },
        ],
      };
      setOrders((prev) => [newOrder, ...prev]);
      setDemoUserEmail((prev) => prev || details.email);
      setCart([]);
      if (auth.currentUser) {
        setDoc(doc(db, 'orders', orderNum), {
          id: orderNum,
          userId: auth.currentUser.uid,
          email: details.email,
          status: 'paid',
          currency: currency.code,
          subtotal: cartTotals.saleTotal,
          discount: cartTotals.savings,
          total: cartTotals.saleTotal,
          items: cart.map((item) => ({
            handle: item.handle,
            variantId: item.sku,
            title: item.title,
            finish: item.finish,
            quantity: item.qty,
            unitPriceCad: 114.99,
          })),
          shippingAddress: {
            name: details.customerName,
            line1: details.shippingAddress,
            city: details.cityCountry,
            postalCode: '',
            country: '',
          },
          createdAt: serverTimestamp(),
        }).catch(() => {});
      }
      return newOrder;
    },
    [cart, cartTotals, currency],
  );

  const [products, setProducts] = useState<Product[]>(REV_PRODUCTS);
  const [reviews, setReviews] = useState<ReviewItemData[]>(REV_REVIEWS);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [prodSnap, revSnap] = await Promise.all([
          getDocs(collection(db, 'products')),
          getDocs(collection(db, 'reviews')),
        ]);
        if (!active) return;
        if (!prodSnap.empty) {
          const loadedProducts = prodSnap.docs
            .map((d) => d.data() as Product)
            .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));
          setProducts(loadedProducts);
        }
        if (!revSnap.empty) {
          const loadedReviews = revSnap.docs.map((d) => d.data() as ReviewItemData);
          setReviews(loadedReviews);
        }
      } catch {
        // Keep static fallback if Firestore is unavailable
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) return;
      setDemoUserEmail(user.email);
      try {
        const userSnap = await getDoc(doc(db, 'users', user.uid));
        if (userSnap.exists()) {
          const data = userSnap.data();
          if (data.preferredCurrency) {
            const found = REV_CURRENCIES.find((c) => c.code === data.preferredCurrency);
            if (found) setCurrency(found.code);
          }
        }
        const ordersSnap = await getDocs(query(collection(db, 'orders'), where('userId', '==', user.uid)));
        const loadedOrders: SimulatedOrder[] = ordersSnap.docs.map((d) => {
          const o = d.data();
          const items = Array.isArray(o.items) ? o.items : [];
          return {
            id: o.id || d.id,
            createdAt: o.createdAt?.toDate ? o.createdAt.toDate().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recent',
            customerName: o.shippingAddress?.name || user.displayName || user.email || 'Collector',
            email: o.email || user.email || '',
            shippingAddress: o.shippingAddress?.line1 || '',
            cityCountry: [o.shippingAddress?.city, o.shippingAddress?.country].filter(Boolean).join(', '),
            paymentMethod: 'Card',
            currencyCode: (o.currency as CurrencyCode) || 'CAD',
            totalFormatted: `${o.total ?? 0} ${o.currency || 'CAD'}`,
            savingsFormatted: `${o.discount ?? 0}`,
            itemCount: items.reduce((sum: number, it: { quantity?: number }) => sum + (it.quantity || 1), 0),
            items: items.map((it: { handle: string; variantId: string; title: string; finish: string; quantity: number }) => ({
              handle: it.handle,
              sku: it.variantId,
              title: it.title,
              finish: it.finish,
              qty: it.quantity || 1,
              colorHex: '#171717',
            })),
            eta: 'Dec 21 – Jan 5',
            trackingNumber: `RVX${d.id.replace(/\D/g, '').padStart(9, '0')}CA`,
            steps: [
              { label: 'Order Confirmed', detail: 'Collector reservation logged', completed: true },
              { label: 'Quality & Mist Check', detail: 'Ultrasonic & LED inspection', completed: true, current: o.status !== 'shipped' },
              { label: 'Foam-Box Dispatch', detail: '3–7 business days processing', completed: o.status === 'shipped', current: o.status === 'shipped' },
              { label: 'Tracked Delivery', detail: 'Estimated Dec 21 – Jan 5', completed: false },
            ],
          };
        });
        if (loadedOrders.length > 0) {
          setOrders(loadedOrders);
        }
      } catch {
        // Keep local state if Firestore read fails
      }
    });
    return () => unsub();
  }, []);

  const signInDemo = useCallback(
    async (email: string, password?: string) => {
      if (password) {
        try {
          await signInWithEmailAndPassword(auth, email, password);
          setDemoUserEmail(email);
          showToast(`Signed in as ${email}`);
          navigate('/account');
        } catch (err: unknown) {
          const msg = (err as { message?: string }).message || 'Sign-in failed';
          showToast(msg);
        }
        return;
      }
      setDemoUserEmail(email);
      showToast(`Signed in as ${email}`);
      navigate('/account');
    },
    [navigate, showToast],
  );

  const signOutDemo = useCallback(() => {
    signOut(auth).catch(() => {});
    setDemoUserEmail(null);
    setOrders([]);
    showToast('Signed out');
    navigate('/account/login');
  }, [navigate, showToast]);

  const togglePrivacyOptOut = useCallback(() => {
    setPrivacyOptOut((prev) => !prev);
  }, []);

  const setPriceRange = useCallback((min?: string, max?: string) => {
    if (min !== undefined) {
      const trimmed = min.trim();
      setFilterMinPrice(trimmed === '' ? null : Number.isFinite(Number(trimmed)) ? Math.max(0, Number(trimmed)) : null);
    }
    if (max !== undefined) {
      const trimmed = max.trim();
      setFilterMaxPrice(trimmed === '' ? null : Number.isFinite(Number(trimmed)) ? Math.max(0, Number(trimmed)) : null);
    }
  }, []);

  const resetFilters = useCallback(() => {
    setFilterAvail('all');
    setFilterCategory('all');
    setFilterMinPrice(null);
    setFilterMaxPrice(null);
  }, []);

  const openOverlay = useCallback((overlay: OverlayType) => setActiveOverlay(overlay), []);
  const closeOverlay = useCallback(() => setActiveOverlay(null), []);
  const openChooseSheet = useCallback((handle: string) => {
    setChooseHandle(handle);
    setActiveOverlay('choose');
  }, []);
  const openZoom = useCallback((handle: string, variantIdx: number) => {
    setZoomTarget({ handle, variantIdx });
    setActiveOverlay('zoom');
  }, []);
  const setZoomVariantIdx = useCallback((idx: number) => {
    setZoomTarget((prev) => (prev ? { ...prev, variantIdx: idx } : null));
  }, []);

  const getProductByHandle = useCallback(
    (handle: string) => REV_PRODUCTS.find((p) => p.handle === handle),
    [],
  );

  const value: StoreContextValue = {
    products,
    reviews,
    route,
    navigate,
    currency,
    setCurrency,
    formatPrice,
    convertPrice,
    cart,
    cartTotals,
    addToCart,
    stepCartQty,
    removeCartItem,
    clearCart,
    garage,
    toggleGarage,
    isInGarage,
    compareList,
    toggleCompare,
    clearCompare,
    isInCompare,
    orders,
    placeSimulatedOrder,
    demoUserEmail,
    signInDemo,
    signOutDemo,
    privacyOptOut,
    togglePrivacyOptOut,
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
    toggleAltGrid: () => setAltGrid((prev) => !prev),
    activeOverlay,
    openOverlay,
    closeOverlay,
    chooseHandle,
    openChooseSheet,
    zoomTarget,
    openZoom,
    setZoomVariantIdx,
    toastMessage,
    showToast,
    getProductByHandle,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
