import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getProductById } from '../data/products';
import { CartItem, DemoUser, OrderRecord, Product } from '../types/shop';

interface ShopContextValue {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  compareIds: string[];
  user: DemoUser | null;
  orders: OrderRecord[];
  toastMessage: string | null;
  assistantOpen: boolean;
  setAssistantOpen: (open: boolean) => void;
  addToCart: (productId: string, quantity?: number, selectedVariant?: string) => void;
  removeFromCart: (productId: string, selectedVariant?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, selectedVariant?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  recordView: (productId: string) => void;
  toggleCompare: (productId: string) => void;
  setComparePair: (firstId: string, secondId: string) => void;
  isCompared: (productId: string) => boolean;
  loginDemo: (email: string, name?: string) => void;
  signupDemo: (name: string, email: string) => void;
  logoutDemo: () => void;
  placeOrder: (order: Omit<OrderRecord, 'id' | 'createdAt'>) => OrderRecord;
  cartCount: number;
  cartSummary: {
    subtotal: number;
    originalTotal: number;
    discountSaved: number;
    deliveryCharge: number;
    finalTotal: number;
  };
  recentlyViewedProducts: Product[];
}

const ShopContext = createContext<ShopContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  cart: 'shopsphere_cart_v1',
  wishlist: 'shopsphere_wishlist_v1',
  recent: 'shopsphere_recent_v1',
  compare: 'shopsphere_compare_v1',
  user: 'shopsphere_user_v1',
  orders: 'shopsphere_orders_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, ['el-anc-headphones', 'bs-radiance-serum'])
  );
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.recent, ['el-anc-headphones', 'mf-savile-blazer', 'fw-aerorun-sneakers'])
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.compare, ['el-anc-headphones', 'el-chronopulse-watch'])
  );
  const [user, setUser] = useState<DemoUser | null>(() => readStorage<DemoUser | null>(STORAGE_KEYS.user, null));
  const [orders, setOrders] = useState<OrderRecord[]>(() => readStorage<OrderRecord[]>(STORAGE_KEYS.orders, []));
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [assistantOpen, setAssistantOpen] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
  }, [compareIds]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.user);
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  const addToCart = (productId: string, quantity = 1, selectedVariant?: string) => {
    const product = getProductById(productId);
    const variant = selectedVariant ?? product?.variants?.[0];
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.selectedVariant === variant
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { productId, quantity, selectedVariant: variant }];
    });
    if (product) {
      showToast(`Added "${product.name}" to your cart`);
    }
  };

  const removeFromCart = (productId: string, selectedVariant?: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.selectedVariant === selectedVariant)
      )
    );
  };

  const updateCartQuantity = (productId: string, quantity: number, selectedVariant?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedVariant);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.selectedVariant === selectedVariant
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    const product = getProductById(productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`Removed "${product.name}" from wishlist`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved "${product.name}" to wishlist`);
      return [productId, ...prev];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const recordView = (productId: string) => {
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 8));
  };

  const toggleCompare = (productId: string) => {
    const product = getProductById(productId);
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        if (product) showToast(`Removed "${product.name}" from comparison`);
        return prev.filter((id) => id !== productId);
      }
      const next = prev.length >= 2 ? [prev[1], productId] : [...prev, productId];
      if (product) showToast(`Selected "${product.name}" for comparison`);
      return next;
    });
  };

  const setComparePair = (firstId: string, secondId: string) => {
    setCompareIds([firstId, secondId]);
  };

  const isCompared = (productId: string) => compareIds.includes(productId);

  const loginDemo = (email: string, name?: string) => {
    const displayName = name || email.split('@')[0].replace(/[._-]/g, ' ');
    const formatted = displayName
      .split(' ')
      .filter(Boolean)
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(' ');
    setUser({
      name: formatted || 'ShopSphere Member',
      email,
      joinedAt: new Date().toISOString(),
    });
    showToast(`Welcome back, ${formatted || 'ShopSphere Member'}`);
  };

  const signupDemo = (name: string, email: string) => {
    setUser({
      name: name.trim(),
      email: email.trim(),
      joinedAt: new Date().toISOString(),
    });
    showToast(`Account created for ${name.trim()}`);
  };

  const logoutDemo = () => {
    setUser(null);
    showToast('Signed out of ShopSphere');
  };

  const placeOrder = (orderInput: Omit<OrderRecord, 'id' | 'createdAt'>): OrderRecord => {
    const newOrder: OrderRecord = {
      ...orderInput,
      id: `SS-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSummary = useMemo(() => {
    let subtotal = 0;
    let originalTotal = 0;
    for (const item of cart) {
      const product = getProductById(item.productId);
      if (product) {
        subtotal += product.price * item.quantity;
        originalTotal += product.originalPrice * item.quantity;
      }
    }
    const discountSaved = Math.max(0, originalTotal - subtotal);
    const deliveryCharge = subtotal === 0 ? 0 : subtotal >= 99 ? 0 : 9;
    const finalTotal = subtotal + deliveryCharge;
    return { subtotal, originalTotal, discountSaved, deliveryCharge, finalTotal };
  }, [cart]);

  const recentlyViewedProducts = useMemo(
    () =>
      recentlyViewed
        .map((id) => getProductById(id))
        .filter((p): p is Product => Boolean(p)),
    [recentlyViewed]
  );

  const value: ShopContextValue = {
    cart,
    wishlist,
    recentlyViewed,
    compareIds,
    user,
    orders,
    toastMessage,
    assistantOpen,
    setAssistantOpen,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    toggleWishlist,
    isWishlisted,
    recordView,
    toggleCompare,
    setComparePair,
    isCompared,
    loginDemo,
    signupDemo,
    logoutDemo,
    placeOrder,
    cartCount,
    cartSummary,
    recentlyViewedProducts,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
}
